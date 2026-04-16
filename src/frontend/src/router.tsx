import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import LoadingSpinner from "./components/LoadingSpinner";

// Lazy-load pages
const LandingPage = lazy(() => import("./pages/Landing"));
const DashboardPage = lazy(() => import("./pages/Dashboard"));
const NoticesPage = lazy(() => import("./pages/Notices"));
const ChatPage = lazy(() => import("./pages/Chat"));
const NotesPage = lazy(() => import("./pages/Notes"));
const AiChatPage = lazy(() => import("./pages/AiChat"));

// Root route wraps everything
export const rootRoute = createRootRoute({
  component: () => (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <LoadingSpinner size="lg" />
        </div>
      }
    >
      <Outlet />
    </Suspense>
  ),
});

// Helper: auth guard redirects to / if not authenticated
function requireAuth(isAuthenticated: boolean) {
  if (!isAuthenticated) throw redirect({ to: "/" });
}

// Public routes
export const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

// Protected routes
export const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardPage,
});

export const noticesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notices",
  component: NoticesPage,
});

export const chatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chat",
  component: ChatPage,
});

export const notesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notes",
  component: NotesPage,
});

export const aiChatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ai-chat",
  component: AiChatPage,
});

// Route tree
const routeTree = rootRoute.addChildren([
  landingRoute,
  dashboardRoute,
  noticesRoute,
  chatRoute,
  notesRoute,
  aiChatRoute,
]);

export const router = createRouter({ routeTree });

// Auth guard hook used in protected page components
export { requireAuth };

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
