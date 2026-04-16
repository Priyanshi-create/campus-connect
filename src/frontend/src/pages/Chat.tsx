import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createActor } from "../backend";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import type { ChatMessage } from "../types";

// ─── helpers ────────────────────────────────────────────────────────────────

function shortPrincipal(p: Principal): string {
  const str = p.toText();
  return str.length > 12 ? `${str.slice(0, 6)}…${str.slice(-4)}` : str;
}

function relativeTime(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const diff = Math.floor((Date.now() - ms) / 1000);
  if (diff < 5) return "just now";
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

// ─── bubble component ────────────────────────────────────────────────────────

interface BubbleProps {
  message: ChatMessage;
  isOwn: boolean;
  index: number;
}

function MessageBubble({ message, isOwn, index }: BubbleProps) {
  return (
    <div
      data-ocid={`chat.item.${index}`}
      className={`flex flex-col gap-0.5 max-w-[78%] animate-slide-up ${isOwn ? "items-end self-end" : "items-start self-start"}`}
    >
      <span className="text-xs text-muted-foreground px-1 font-body">
        {isOwn ? "You" : shortPrincipal(message.author)}
      </span>
      <div
        className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed break-words shadow-card font-body ${
          isOwn
            ? "bg-accent text-accent-foreground rounded-br-sm"
            : "bg-card text-card-foreground border border-border rounded-bl-sm"
        }`}
      >
        {message.content}
      </div>
      <span className="text-xs text-muted-foreground px-1 font-body">
        {relativeTime(message.createdAt)}
      </span>
    </div>
  );
}

// ─── skeleton row ────────────────────────────────────────────────────────────

const SKELETON_ROWS = [
  { align: "start", width: 140 },
  { align: "end", width: 180 },
  { align: "start", width: 120 },
  { align: "end", width: 160 },
  { align: "start", width: 200 },
  { align: "end", width: 130 },
] as const;

// ─── optimistic message type ─────────────────────────────────────────────────

interface OptimisticMessage {
  id: bigint;
  content: string;
  createdAt: bigint;
  author: Principal;
}

// ─── main page ───────────────────────────────────────────────────────────────

export default function Chat() {
  const { isAuthenticated, status, principal } = useAuth();
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const [inputValue, setInputValue] = useState("");
  const [optimisticMessages, setOptimisticMessages] = useState<
    OptimisticMessage[]
  >([]);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (status === "anonymous") navigate({ to: "/" });
  }, [status, navigate]);

  // Fetch messages with polling every 3s
  const { data: messages = [], isLoading } = useQuery<ChatMessage[]>({
    queryKey: ["chatMessages"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getChatMessages(100n, null);
      return [...result].sort((a, b) =>
        a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0,
      );
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3000,
    notifyOnChangeProps: ["data", "isLoading"],
  });

  // Prune optimistic messages confirmed by backend
  useEffect(() => {
    if (messages.length === 0) return;
    const latestContent = new Set(messages.map((m) => m.content));
    setOptimisticMessages((prev) =>
      prev.filter((om) => !latestContent.has(om.content)),
    );
  }, [messages]);

  // Send mutation with optimistic update
  const sendMutation = useMutation({
    mutationFn: async (content: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.sendChatMessage(content);
    },
    onMutate: (content: string) => {
      if (!principal) return;
      const optimistic: OptimisticMessage = {
        id: BigInt(Date.now()),
        content,
        createdAt: BigInt(Date.now()) * 1_000_000n,
        author: principal as Principal,
      };
      setOptimisticMessages((prev) => [...prev, optimistic]);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chatMessages"] });
    },
    onError: (_err: unknown, content: string) => {
      setOptimisticMessages((prev) =>
        prev.filter((m) => m.content !== content),
      );
    },
  });

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed || sendMutation.isPending) return;
    setInputValue("");
    sendMutation.mutate(trimmed);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ─── guards ─────────────────────────────────────────────────────────────────

  if (status === "initializing") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const allMessages: (ChatMessage | OptimisticMessage)[] = [
    ...messages,
    ...optimisticMessages,
  ];

  return (
    <Layout>
      <div className="flex flex-col" style={{ height: "calc(100vh - 4rem)" }}>
        {/* Chat header */}
        <div
          data-ocid="chat.section"
          className="bg-primary text-primary-foreground px-6 py-4 flex items-center gap-3 shadow-elevated flex-shrink-0"
        >
          <div className="w-2.5 h-2.5 bg-accent rounded-full animate-pulse" />
          <div>
            <h1 className="font-display text-lg font-bold leading-tight">
              Campus Chat
            </h1>
            <p className="text-xs text-primary-foreground/70 font-body">
              Campus-wide · everyone can see messages
            </p>
          </div>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto bg-background px-4 py-4">
          {isLoading ? (
            <div data-ocid="chat.loading_state" className="flex flex-col gap-3">
              {SKELETON_ROWS.map((row) => (
                <div
                  key={`skeleton-${row.width}-${row.align}`}
                  className={`flex flex-col gap-1 max-w-[60%] ${
                    row.align === "end"
                      ? "self-end items-end"
                      : "self-start items-start"
                  }`}
                >
                  <div className="h-3 w-16 bg-muted rounded animate-pulse" />
                  <div
                    className="h-10 bg-muted rounded-2xl animate-pulse"
                    style={{ width: `${row.width}px` }}
                  />
                </div>
              ))}
            </div>
          ) : allMessages.length === 0 ? (
            <div
              data-ocid="chat.empty_state"
              className="flex flex-col items-center justify-center h-full gap-3 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                <Send className="w-7 h-7 text-accent" />
              </div>
              <p className="font-display text-lg font-semibold text-foreground">
                No messages yet
              </p>
              <p className="text-sm text-muted-foreground font-body max-w-xs">
                Be the first to say hello to the campus!
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {allMessages.map((msg, index) => {
                const isOwn =
                  principal !== null &&
                  msg.author.toText() === (principal as Principal).toText();
                return (
                  <MessageBubble
                    key={String(msg.id)}
                    message={msg as ChatMessage}
                    isOwn={isOwn}
                    index={index + 1}
                  />
                );
              })}
              <div
                ref={(el) => {
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              />
            </div>
          )}
        </div>

        {/* Input bar */}
        <div
          data-ocid="chat.panel"
          className="flex-shrink-0 border-t border-border bg-card px-4 py-3 flex items-end gap-3 shadow-elevated"
        >
          <textarea
            ref={inputRef}
            data-ocid="chat.input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message… (Enter to send)"
            rows={1}
            className="flex-1 resize-none rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground px-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth min-h-[2.5rem] max-h-32 overflow-y-auto"
            style={{ lineHeight: "1.5" }}
          />
          <button
            type="button"
            data-ocid="chat.submit_button"
            onClick={handleSend}
            disabled={!inputValue.trim() || sendMutation.isPending}
            aria-label="Send message"
            className="w-10 h-10 rounded-xl bg-accent text-accent-foreground flex items-center justify-center flex-shrink-0 transition-smooth hover:opacity-90 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Layout>
  );
}
