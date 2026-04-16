import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, Bell, Plus, RefreshCw, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { UserRole } from "../backend.d";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import { useBackend } from "../hooks/useBackend";
import type { Notice } from "../types";

// ── helpers ────────────────────────────────────────────────────────────────

function shortPrincipal(
  p: { toText?: () => string } | string | null | undefined,
): string {
  if (!p) return "Unknown";
  const text =
    typeof p === "string"
      ? p
      : ((p as { toText: () => string }).toText?.() ?? String(p));
  if (text.length <= 12) return text;
  return `${text.slice(0, 5)}…${text.slice(-4)}`;
}

function formatDate(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ── skeleton ────────────────────────────────────────────────────────────────

function NoticeCardSkeleton() {
  return (
    <Card className="shadow-card border-border">
      <CardHeader className="pb-2">
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-3 w-1/3 mt-1" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-4/5" />
      </CardContent>
    </Card>
  );
}

// ── notice card ─────────────────────────────────────────────────────────────

interface NoticeCardProps {
  notice: Notice;
  index: number;
  isAdmin: boolean;
  onDelete: (id: bigint) => void;
  isDeleting: boolean;
}

function NoticeCard({
  notice,
  index,
  isAdmin,
  onDelete,
  isDeleting,
}: NoticeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
      data-ocid={`notices.item.${index + 1}`}
    >
      <Card className="shadow-card border-border hover:shadow-elevated transition-smooth group">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="font-display font-semibold text-primary text-base leading-snug break-words">
                {notice.title}
              </h3>
              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                <span className="text-xs text-muted-foreground font-body">
                  {shortPrincipal(notice.author)}
                </span>
                <span className="text-muted-foreground/40 text-xs">·</span>
                <span className="text-xs text-muted-foreground font-body">
                  {formatDate(notice.createdAt)}
                </span>
              </div>
            </div>

            {isAdmin && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="opacity-0 group-hover:opacity-100 transition-smooth shrink-0 text-destructive hover:text-destructive hover:bg-destructive/10 h-7 w-7"
                    aria-label="Delete notice"
                    data-ocid={`notices.delete_button.${index + 1}`}
                    disabled={isDeleting}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent data-ocid="notices.dialog">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete notice?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently remove &ldquo;{notice.title}&rdquo;
                      from all users' feeds.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel data-ocid="notices.cancel_button">
                      Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => onDelete(notice.id)}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      data-ocid="notices.confirm_button"
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <p className="text-sm text-foreground/80 font-body leading-relaxed whitespace-pre-wrap break-words">
            {notice.content}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ── post form ────────────────────────────────────────────────────────────────

interface PostFormProps {
  onPost: (title: string, content: string) => void;
  isPending: boolean;
}

function PostNoticeForm({ onPost, isPending }: PostFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onPost(title.trim(), content.trim());
    setTitle("");
    setContent("");
  }

  return (
    <Card
      className="border-primary/20 bg-card shadow-elevated mb-8"
      data-ocid="notices.post_form"
    >
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-primary/10 p-1.5">
            <Plus className="h-4 w-4 text-primary" />
          </div>
          <h2 className="font-display font-semibold text-foreground text-sm">
            Post a Notice
          </h2>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="notice-title"
              className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
            >
              Title
            </Label>
            <Input
              id="notice-title"
              placeholder="e.g. Library hours extended this weekend"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
              required
              data-ocid="notices.title_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="notice-content"
              className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
            >
              Content
            </Label>
            <Textarea
              id="notice-content"
              placeholder="Share important information with the campus community…"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              maxLength={2000}
              required
              data-ocid="notices.content_textarea"
              className="resize-none"
            />
          </div>
          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={isPending || !title.trim() || !content.trim()}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold transition-smooth"
              data-ocid="notices.submit_button"
            >
              {isPending ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 mr-2 animate-spin" />
                  Posting…
                </>
              ) : (
                <>
                  <Bell className="h-3.5 w-3.5 mr-2" />
                  Post Notice
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

// ── main page ────────────────────────────────────────────────────────────────

export default function Notices() {
  const { actor, isFetching: actorLoading } = useBackend();
  const { userRole, isAuthenticated, status } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const isAdmin = userRole === UserRole.admin;

  // redirect unauthenticated users
  useEffect(() => {
    if (status === "anonymous") navigate({ to: "/" });
  }, [status, navigate]);

  // ── fetch notices ──────────────────────────────────────────────────────
  const {
    data: notices,
    isLoading,
    isError,
    error,
  } = useQuery<Notice[]>({
    queryKey: ["notices"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getAllNotices();
      return [...result].sort((a, b) =>
        b.createdAt > a.createdAt ? 1 : b.createdAt < a.createdAt ? -1 : 0,
      );
    },
    enabled: !!actor && !actorLoading,
    refetchInterval: 5_000,
  });

  // ── post notice ────────────────────────────────────────────────────────
  const postMutation = useMutation({
    mutationFn: async ({
      title,
      content,
    }: { title: string; content: string }) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.postNotice(title, content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notices"] });
      toast.success("Notice posted successfully");
    },
    onError: () => {
      toast.error("Failed to post notice. Please try again.");
    },
  });

  // ── delete notice ──────────────────────────────────────────────────────
  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.deleteNotice(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notices"] });
      toast.success("Notice deleted");
    },
    onError: () => {
      toast.error("Failed to delete notice. Please try again.");
    },
  });

  // ── auth guard ─────────────────────────────────────────────────────────
  if (status === "initializing") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  // ── render ─────────────────────────────────────────────────────────────
  return (
    <Layout>
      {/* Page header band */}
      <div className="bg-card border-b border-border shadow-subtle">
        <div className="max-w-2xl mx-auto px-4 py-6" data-ocid="notices.page">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-2.5">
              <Bell className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-xl text-foreground">
                Campus Notices
              </h1>
              <p className="text-sm text-muted-foreground font-body mt-0.5">
                Important announcements from campus administration
              </p>
            </div>
            {notices && notices.length > 0 && (
              <Badge
                variant="secondary"
                className="ml-auto shrink-0 bg-accent/15 text-accent border-accent/20 font-semibold text-xs"
                data-ocid="notices.count_badge"
              >
                {notices.length} {notices.length === 1 ? "notice" : "notices"}
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="bg-background min-h-[calc(100vh-10rem)]">
        <div className="max-w-2xl mx-auto px-4 py-8">
          {/* Admin post form */}
          {isAdmin && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <PostNoticeForm
                onPost={(title, content) =>
                  postMutation.mutate({ title, content })
                }
                isPending={postMutation.isPending}
              />
            </motion.div>
          )}

          {/* Loading skeletons */}
          {isLoading && (
            <div className="space-y-4" data-ocid="notices.loading_state">
              {[1, 2, 3].map((i) => (
                <NoticeCardSkeleton key={i} />
              ))}
            </div>
          )}

          {/* Error state */}
          {isError && !isLoading && (
            <div
              className="flex flex-col items-center gap-3 py-16 text-center"
              data-ocid="notices.error_state"
            >
              <AlertCircle className="h-10 w-10 text-destructive/60" />
              <p className="font-display font-semibold text-foreground">
                Couldn't load notices
              </p>
              <p className="text-sm text-muted-foreground max-w-xs">
                {error instanceof Error
                  ? error.message
                  : "An unexpected error occurred."}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  queryClient.invalidateQueries({ queryKey: ["notices"] })
                }
                className="mt-1"
                data-ocid="notices.retry_button"
              >
                <RefreshCw className="h-3.5 w-3.5 mr-2" />
                Try again
              </Button>
            </div>
          )}

          {/* Empty state */}
          {!isLoading && !isError && notices?.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center gap-4 py-20 text-center"
              data-ocid="notices.empty_state"
            >
              <div className="rounded-full bg-muted p-5">
                <Bell className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <p className="font-display font-semibold text-foreground text-lg">
                  No notices yet
                </p>
                <p className="text-sm text-muted-foreground mt-1 max-w-xs">
                  {isAdmin
                    ? "Post the first notice using the form above."
                    : "Check back later for important campus announcements."}
                </p>
              </div>
            </motion.div>
          )}

          {/* Notice list */}
          {!isLoading && !isError && notices && notices.length > 0 && (
            <AnimatePresence initial={false} mode="popLayout">
              <div className="space-y-4" data-ocid="notices.list">
                {notices.map((notice, index) => (
                  <NoticeCard
                    key={String(notice.id)}
                    notice={notice}
                    index={index}
                    isAdmin={isAdmin}
                    onDelete={(id) => deleteMutation.mutate(id)}
                    isDeleting={deleteMutation.isPending}
                  />
                ))}
              </div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </Layout>
  );
}
