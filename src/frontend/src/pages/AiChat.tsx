import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Bot, SendHorizonal, Sparkles, Trash2, User } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { AiMessage } from "../backend.d";
import { AiRole } from "../backend.d";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import { useBackend } from "../hooks/useBackend";

// ─── Typing indicator ────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <div
      className="flex items-center gap-1 px-4 py-3"
      aria-label="AI is typing"
      data-ocid="ai_chat.loading_state"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce"
          style={{ animationDelay: `${i * 120}ms`, animationDuration: "900ms" }}
        />
      ))}
    </div>
  );
}

// ─── Message bubble ───────────────────────────────────────────────────────────

interface BubbleProps {
  message: AiMessage;
  isStreaming?: boolean;
  streamedText?: string;
}

function MessageBubble({ message, isStreaming, streamedText }: BubbleProps) {
  const isUser = message.role === AiRole.user;
  const displayText = isStreaming ? (streamedText ?? "") : message.content;

  return (
    <div
      className={`flex w-full mb-4 animate-slide-up ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center mr-3 mt-1">
          <Sparkles className="w-4 h-4 text-accent" />
        </div>
      )}
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-card break-words ${
          isUser
            ? "bg-accent text-accent-foreground rounded-br-sm"
            : "bg-muted text-foreground rounded-bl-sm border border-border"
        }`}
      >
        {displayText}
        {isStreaming && (
          <span className="inline-block w-0.5 h-4 bg-foreground/60 ml-0.5 animate-pulse align-middle" />
        )}
      </div>
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center ml-3 mt-1">
          <User className="w-4 h-4 text-primary" />
        </div>
      )}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function AiChat() {
  const { isAuthenticated, status } = useAuth();
  const navigate = useNavigate();
  const { actor, isFetching } = useBackend();
  const queryClient = useQueryClient();

  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedText, setStreamedText] = useState("");
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(
    null,
  );
  const [localMessages, setLocalMessages] = useState<AiMessage[]>([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auth guard
  useEffect(() => {
    if (status === "anonymous") navigate({ to: "/" });
  }, [status, navigate]);

  // Fetch conversation history on load
  const { data: history, isLoading: historyLoading } = useQuery<AiMessage[]>({
    queryKey: ["aiConversation"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAiConversation();
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
  });

  // Sync history into local messages once
  useEffect(() => {
    if (history && !historyLoaded) {
      setLocalMessages(history);
      setHistoryLoaded(true);
    }
  }, [history, historyLoaded]);

  // Simulate word-by-word streaming at 25ms per word
  const simulateStream = useCallback(
    (fullText: string, tempId: string) => {
      const words = fullText.split(" ");
      let wordIndex = 0;
      setIsStreaming(true);
      setStreamedText("");
      setStreamingMessageId(tempId);

      const tick = () => {
        wordIndex++;
        const partial = words.slice(0, wordIndex).join(" ");
        setStreamedText(partial);

        if (wordIndex < words.length) {
          setTimeout(tick, 25);
        } else {
          // Streaming done — commit both messages
          const aiMsg: AiMessage = {
            content: fullText,
            role: AiRole.assistant,
            createdAt: BigInt(Date.now()) * BigInt(1_000_000),
          };
          setLocalMessages((prev) => [...prev, aiMsg]);
          setIsStreaming(false);
          setStreamedText("");
          setStreamingMessageId(null);
          queryClient.invalidateQueries({ queryKey: ["aiConversation"] });
        }
      };

      // Kick off the first tick
      setTimeout(tick, 25);
    },
    [queryClient],
  );

  // Send message mutation
  const sendMutation = useMutation({
    mutationFn: async (content: string) => {
      if (!actor) throw new Error("No actor");
      return actor.sendAiMessage(content);
    },
    onMutate: (content) => {
      // Immediately show user bubble
      const userMsg: AiMessage = {
        content,
        role: AiRole.user,
        createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      };
      setLocalMessages((prev) => [...prev, userMsg]);
      return { userMsg };
    },
    onSuccess: (responseText, _content, _context) => {
      const tempId = `stream-${Date.now()}`;
      simulateStream(responseText, tempId);
    },
    onError: () => {
      setIsStreaming(false);
    },
  });

  // Clear conversation mutation
  const clearMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.clearAiConversation();
    },
    onSuccess: () => {
      setLocalMessages([]);
      setHistoryLoaded(false);
      queryClient.invalidateQueries({ queryKey: ["aiConversation"] });
    },
  });

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isStreaming || sendMutation.isPending) return;
    setInput("");
    sendMutation.mutate(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isBusy = isStreaming || sendMutation.isPending;

  if (status === "initializing") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  // ─── Render ───────────────────────────────────────────────────────────────

  // Build the streaming placeholder message
  const streamingPlaceholder: AiMessage | null =
    isStreaming && streamingMessageId
      ? {
          content: streamedText,
          role: AiRole.assistant,
          createdAt: BigInt(Date.now()) * BigInt(1_000_000),
        }
      : null;

  return (
    <Layout>
      {/* Full-height flex column within the main area */}
      <div
        className="flex flex-col"
        style={{ height: "calc(100vh - 4rem - 57px)" }}
        data-ocid="ai_chat.page"
      >
        {/* ── Chat Header ── */}
        <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-border shadow-subtle flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center shadow-subtle">
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <div>
              <h1 className="font-display font-semibold text-base text-foreground leading-tight">
                AI Tutor
              </h1>
              <p className="text-xs text-muted-foreground">
                {isBusy ? (
                  <span className="text-accent animate-pulse">Thinking…</span>
                ) : (
                  "Ask anything academic"
                )}
              </p>
            </div>
          </div>

          {localMessages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => clearMutation.mutate()}
              disabled={clearMutation.isPending || isBusy}
              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 gap-1.5 text-xs"
              data-ocid="ai_chat.clear_button"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </Button>
          )}
        </div>

        {/* ── Messages area ── */}
        <ScrollArea
          className="flex-1 bg-background"
          data-ocid="ai_chat.messages.list"
        >
          <div className="max-w-3xl mx-auto px-4 py-6">
            {historyLoading && !historyLoaded ? (
              <div
                className="flex justify-center py-20"
                data-ocid="ai_chat.history.loading_state"
              >
                <LoadingSpinner size="md" />
              </div>
            ) : localMessages.length === 0 && !isStreaming ? (
              /* Empty state */
              <div
                className="flex flex-col items-center justify-center py-24 text-center animate-fade-in"
                data-ocid="ai_chat.empty_state"
              >
                <div className="w-16 h-16 rounded-2xl bg-accent/15 border border-accent/25 flex items-center justify-center mb-5 shadow-subtle">
                  <Sparkles className="w-7 h-7 text-accent" />
                </div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                  Your AI Tutor is ready
                </h2>
                <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                  Ask about any subject — math, science, history, coding,
                  essays. I'll guide you step by step.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 justify-center">
                  {[
                    "Explain Newton's laws",
                    "Help me with calculus",
                    "Review my essay introduction",
                    "What is machine learning?",
                  ].map((suggestion) => (
                    <button
                      type="button"
                      key={suggestion}
                      onClick={() => {
                        setInput(suggestion);
                        textareaRef.current?.focus();
                      }}
                      className="text-xs px-3 py-1.5 rounded-full bg-muted border border-border text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-smooth cursor-pointer"
                      data-ocid="ai_chat.suggestion.button"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {localMessages.map((msg, i) => (
                  <MessageBubble
                    key={`${msg.role}-${i}-${msg.createdAt.toString()}`}
                    message={msg}
                  />
                ))}

                {/* Streaming AI bubble */}
                {streamingPlaceholder && (
                  <MessageBubble
                    message={streamingPlaceholder}
                    isStreaming
                    streamedText={streamedText}
                  />
                )}

                {/* Awaiting first chunk */}
                {sendMutation.isPending && !isStreaming && (
                  <div className="flex justify-start mb-4 animate-fade-in">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center mr-3 mt-1">
                      <Sparkles className="w-4 h-4 text-accent" />
                    </div>
                    <div className="bg-muted border border-border rounded-2xl rounded-bl-sm shadow-card">
                      <TypingDots />
                    </div>
                  </div>
                )}

                {sendMutation.isError && (
                  <div
                    className="text-xs text-destructive text-center py-2 animate-fade-in"
                    data-ocid="ai_chat.error_state"
                  >
                    Something went wrong. Please try again.
                  </div>
                )}
              </>
            )}
            <div ref={scrollEndRef} />
          </div>
        </ScrollArea>

        {/* ── Input bar ── */}
        <div
          className="flex-shrink-0 bg-card border-t border-border px-4 py-3 shadow-elevated"
          data-ocid="ai_chat.input_area"
        >
          <div className="max-w-3xl mx-auto flex items-end gap-3">
            <Textarea
              ref={textareaRef}
              placeholder="Ask your AI Tutor anything…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isBusy}
              rows={1}
              className="resize-none min-h-[44px] max-h-[160px] flex-1 rounded-xl border-input bg-background text-sm focus-visible:ring-accent/50 transition-smooth placeholder:text-muted-foreground disabled:opacity-50"
              style={{ height: "auto", overflowY: "auto" }}
              onInput={(e) => {
                const el = e.currentTarget;
                el.style.height = "auto";
                el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
              }}
              aria-label="Message input"
              data-ocid="ai_chat.message.input"
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isBusy}
              size="icon"
              className="w-10 h-10 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 flex-shrink-0 shadow-subtle transition-smooth disabled:opacity-40"
              aria-label="Send message"
              data-ocid="ai_chat.send.primary_button"
            >
              {isBusy ? (
                <span className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
              ) : (
                <SendHorizonal className="w-4 h-4" />
              )}
            </Button>
          </div>
          <p className="text-center text-[10px] text-muted-foreground/50 mt-2">
            Press Enter to send · Shift+Enter for new line
          </p>
        </div>
      </div>
    </Layout>
  );
}
