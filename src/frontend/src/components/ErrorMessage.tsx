import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export default function ErrorMessage({
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  onRetry,
  className,
}: ErrorMessageProps) {
  return (
    <Alert
      variant="destructive"
      className={cn("max-w-lg", className)}
      data-ocid="error_state"
    >
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="mt-1 flex items-center gap-3 flex-wrap">
        <span>{message}</span>
        {onRetry && (
          <Button
            variant="outline"
            size="sm"
            onClick={onRetry}
            className="shrink-0 border-destructive/40 text-destructive hover:bg-destructive/10"
            data-ocid="error_state.retry_button"
          >
            <RefreshCw className="w-3 h-3 mr-1.5" />
            Try again
          </Button>
        )}
      </AlertDescription>
    </Alert>
  );
}
