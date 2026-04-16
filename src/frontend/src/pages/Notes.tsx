import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { loadConfig } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Calendar,
  Download,
  File,
  FileText,
  Image,
  Trash2,
  Upload,
  User,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import EmptyState from "../components/EmptyState";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import { useBackend } from "../hooks/useBackend";
import type { Note } from "../types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function shortenPrincipal(
  principal: { toText: () => string } | string,
): string {
  const text = typeof principal === "string" ? principal : principal.toText();
  if (text.length <= 14) return text;
  return `${text.slice(0, 6)}…${text.slice(-4)}`;
}

function formatDate(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getFileIcon(filename: string) {
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  if (["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext))
    return <Image className="w-4 h-4" />;
  if (["pdf", "doc", "docx", "txt", "md"].includes(ext))
    return <FileText className="w-4 h-4" />;
  return <File className="w-4 h-4" />;
}

function getFileExtBadge(filename: string): string {
  return (filename.split(".").pop()?.toUpperCase() ?? "FILE").slice(0, 6);
}

// ─── Upload Hook ──────────────────────────────────────────────────────────────

async function uploadToStorage(
  file: File,
  onProgress: (pct: number) => void,
): Promise<string> {
  const config = await loadConfig();
  const { HttpAgent } = await import("@icp-sdk/core/agent");
  const { StorageClient } = await import("@caffeineai/object-storage");
  const agent = new HttpAgent({ host: config.backend_host });
  if (config.backend_host?.includes("localhost")) {
    await agent.fetchRootKey().catch(() => {});
  }
  const client = new StorageClient(
    config.bucket_name,
    config.storage_gateway_url,
    config.backend_canister_id,
    config.project_id,
    agent,
  );
  const bytes = new Uint8Array(await file.arrayBuffer());
  const { hash } = await client.putFile(bytes, onProgress);
  return hash;
}

async function getDownloadURL(storageId: string): Promise<string> {
  const config = await loadConfig();
  const { HttpAgent } = await import("@icp-sdk/core/agent");
  const { StorageClient } = await import("@caffeineai/object-storage");
  const agent = new HttpAgent({ host: config.backend_host });
  if (config.backend_host?.includes("localhost")) {
    await agent.fetchRootKey().catch(() => {});
  }
  const client = new StorageClient(
    config.bucket_name,
    config.storage_gateway_url,
    config.backend_canister_id,
    config.project_id,
    agent,
  );
  return client.getDirectURL(storageId);
}

// ─── NoteCard ─────────────────────────────────────────────────────────────────

interface NoteCardProps {
  note: Note;
  index: number;
  isOwn: boolean;
  onDelete: (id: bigint) => void;
  isDeleting: boolean;
}

function NoteCard({ note, index, isOwn, onDelete, isDeleting }: NoteCardProps) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const url = await getDownloadURL(note.storageId);
      const res = await fetch(url);
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = note.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(objectUrl);
    } catch {
      toast.error("Download failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3 shadow-card hover:shadow-elevated transition-smooth group animate-slide-up"
      style={{ animationDelay: `${index * 60}ms` }}
      data-ocid={`notes.item.${index + 1}`}
    >
      {/* File icon + name */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0">
          {getFileIcon(note.filename)}
        </div>
        <div className="min-w-0 flex-1">
          <p
            className="font-display font-semibold text-sm text-foreground truncate"
            title={note.filename}
          >
            {note.filename}
          </p>
          <Badge
            variant="secondary"
            className="mt-1 text-xs px-1.5 py-0 font-mono"
          >
            {getFileExtBadge(note.filename)}
          </Badge>
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-col gap-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <User className="w-3 h-3 shrink-0" />
          <span className="font-mono truncate">
            {shortenPrincipal(note.uploader)}
          </span>
        </span>
        <span className="flex items-center gap-1.5">
          <Calendar className="w-3 h-3 shrink-0" />
          {formatDate(note.uploadedAt)}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-auto pt-1">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-1.5 text-xs"
          onClick={handleDownload}
          disabled={downloading}
          data-ocid={`notes.download_button.${index + 1}`}
        >
          {downloading ? (
            <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : (
            <Download className="w-3 h-3" />
          )}
          {downloading ? "Downloading…" : "Download"}
        </Button>
        {isOwn && (
          <Button
            variant="ghost"
            size="sm"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive px-2"
            onClick={() => onDelete(note.id)}
            disabled={isDeleting}
            aria-label={`Delete ${note.filename}`}
            data-ocid={`notes.delete_button.${index + 1}`}
          >
            {isDeleting ? (
              <span className="w-3 h-3 border-2 border-destructive border-t-transparent rounded-full animate-spin" />
            ) : (
              <Trash2 className="w-3 h-3" />
            )}
          </Button>
        )}
      </div>
    </div>
  );
}

// ─── UploadDropzone ───────────────────────────────────────────────────────────

interface UploadDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  uploading: boolean;
  progress: number;
}

function UploadDropzone({
  onFilesSelected,
  uploading,
  progress,
}: UploadDropzoneProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) onFilesSelected(files);
    },
    [onFilesSelected],
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length > 0) onFilesSelected(files);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <label
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      aria-label="Upload area — drag and drop or click to browse"
      data-ocid="notes.dropzone"
      className={`
        relative rounded-2xl border-2 border-dashed p-10 flex flex-col items-center justify-center gap-4 transition-smooth cursor-pointer
        ${
          dragging
            ? "border-accent bg-accent/8 scale-[1.01]"
            : "border-border bg-muted/30 hover:border-accent/60 hover:bg-accent/5"
        }
        ${uploading ? "pointer-events-none" : ""}
      `}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        className="sr-only"
        onChange={handleInputChange}
        data-ocid="notes.upload_button"
        disabled={uploading}
      />

      {uploading ? (
        <div className="flex flex-col items-center gap-4 w-full max-w-xs animate-fade-in">
          <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center">
            <Upload className="w-5 h-5 text-accent animate-pulse" />
          </div>
          <p className="font-display font-semibold text-foreground text-sm">
            Uploading…
          </p>
          <div className="w-full" data-ocid="notes.loading_state">
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-muted-foreground text-center mt-1">
              {progress}%
            </p>
          </div>
        </div>
      ) : (
        <>
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-smooth ${
              dragging ? "bg-accent/20" : "bg-accent/10"
            }`}
          >
            <Upload
              className={`w-6 h-6 transition-smooth ${
                dragging ? "text-accent scale-110" : "text-accent/70"
              }`}
            />
          </div>
          <div className="text-center">
            <p className="font-display font-semibold text-foreground text-base">
              {dragging ? "Drop files here" : "Drag & drop files"}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              or{" "}
              <span className="text-accent font-medium underline underline-offset-2">
                click to browse
              </span>
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            PDF, DOCX, PPT, images and more
          </p>
        </>
      )}
    </label>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Notes() {
  const { isAuthenticated, status, principal } = useAuth();
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [uploadProgress, setUploadProgress] = useState(0);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  useEffect(() => {
    if (status === "anonymous") navigate({ to: "/" });
  }, [status, navigate]);

  // ── Fetch notes ──
  const {
    data: notes,
    isLoading,
    isError,
  } = useQuery<Note[]>({
    queryKey: ["notes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNotes();
    },
    enabled: !!actor && !isFetching,
  });

  // ── Upload mutation ──
  const uploadMutation = useMutation({
    mutationFn: async (files: File[]) => {
      if (!actor) throw new Error("Not connected");
      for (const file of files) {
        setUploadProgress(0);
        const storageId = await uploadToStorage(file, (pct) => {
          setUploadProgress(Math.round(pct));
        });
        await actor.addNote(file.name, storageId);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      toast.success("File uploaded successfully!");
      setUploadProgress(0);
    },
    onError: (err: Error) => {
      toast.error(err.message ?? "Upload failed. Please try again.");
      setUploadProgress(0);
    },
  });

  // ── Delete mutation ──
  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      setDeletingId(id);
      await actor.deleteNote(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      toast.success("Note deleted.");
    },
    onError: () => {
      toast.error("Could not delete the note. Please try again.");
    },
    onSettled: () => {
      setDeletingId(null);
    },
  });

  if (status === "initializing") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const myPrincipal = principal?.toText();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Page header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-accent" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Study Notes
            </h1>
          </div>
          <p className="text-muted-foreground text-sm ml-12">
            Share and access study materials with your campus community.
          </p>
        </div>

        {/* Upload zone */}
        <section className="mb-10" aria-label="Upload files">
          <UploadDropzone
            onFilesSelected={(files) => uploadMutation.mutate(files)}
            uploading={uploadMutation.isPending}
            progress={uploadProgress}
          />
        </section>

        {/* Notes list */}
        <section aria-label="Uploaded notes">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-lg text-foreground">
              All Notes
            </h2>
            {notes && notes.length > 0 && (
              <Badge variant="secondary" className="text-xs">
                {notes.length} file{notes.length !== 1 ? "s" : ""}
              </Badge>
            )}
          </div>

          {/* Loading skeleton */}
          {isLoading && (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              data-ocid="notes.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3"
                >
                  <div className="flex items-start gap-3">
                    <Skeleton className="w-10 h-10 rounded-lg" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-3/4 mb-2" />
                      <Skeleton className="h-3 w-1/4" />
                    </div>
                  </div>
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-3 w-1/3" />
                  <Skeleton className="h-8 w-full mt-2" />
                </div>
              ))}
            </div>
          )}

          {/* Error state */}
          {isError && (
            <div
              className="rounded-xl bg-destructive/8 border border-destructive/20 p-6 text-center"
              data-ocid="notes.error_state"
            >
              <p className="text-sm text-destructive font-medium">
                Failed to load notes. Please refresh the page.
              </p>
            </div>
          )}

          {/* Empty state */}
          {!isLoading && !isError && notes && notes.length === 0 && (
            <EmptyState
              icon={<BookOpen className="w-8 h-8" />}
              title="No notes uploaded yet"
              description="Be the first to share a study resource! Drag and drop or click above to upload."
            />
          )}

          {/* Notes grid */}
          {!isLoading && notes && notes.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {notes.map((note, i) => (
                <NoteCard
                  key={note.id.toString()}
                  note={note}
                  index={i}
                  isOwn={note.uploader.toText() === myPrincipal}
                  onDelete={(id) => deleteMutation.mutate(id)}
                  isDeleting={
                    deletingId === note.id && deleteMutation.isPending
                  }
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
