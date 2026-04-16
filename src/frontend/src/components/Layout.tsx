import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BookOpen,
  Bot,
  GraduationCap,
  LogOut,
  Megaphone,
  Menu,
  MessageCircle,
  User,
  X,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { UserRole } from "../backend.d";
import { useAuth } from "../hooks/useAuth";

interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <GraduationCap className="w-4 h-4" />,
  },
  {
    href: "/notices",
    label: "Notices",
    icon: <Megaphone className="w-4 h-4" />,
  },
  { href: "/chat", label: "Chat", icon: <MessageCircle className="w-4 h-4" /> },
  { href: "/notes", label: "Notes", icon: <BookOpen className="w-4 h-4" /> },
  { href: "/ai-chat", label: "AI Tutor", icon: <Bot className="w-4 h-4" /> },
];

interface LayoutProps {
  children: ReactNode;
}

function NavLinks({
  currentPath,
  onNavigate,
}: { currentPath: string; onNavigate?: () => void }) {
  return (
    <>
      {NAV_ITEMS.map((item) => {
        const active =
          currentPath === item.href || currentPath.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            to={item.href}
            onClick={onNavigate}
            data-ocid={`nav.${item.label.toLowerCase().replace(" ", "-")}.link`}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
              active
                ? "bg-primary text-primary-foreground"
                : "text-foreground/70 hover:text-foreground hover:bg-muted"
            }`}
          >
            {item.icon}
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

export default function Layout({ children }: LayoutProps) {
  const { principal, isAuthenticated, userRole, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const principalStr = principal?.toText() ?? "";
  const shortId =
    principalStr.length > 12
      ? `${principalStr.slice(0, 5)}…${principalStr.slice(-3)}`
      : principalStr;
  const roleBadge =
    userRole === UserRole.admin
      ? "Admin"
      : userRole === UserRole.user
        ? "Student"
        : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/dashboard"
              className="flex items-center gap-2 group"
              data-ocid="nav.logo.link"
            >
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-xs group-hover:shadow-subtle transition-smooth">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground tracking-tight">
                Campus<span className="text-accent">Connect</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              <NavLinks currentPath={location.pathname} />
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {isAuthenticated && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 px-2 hidden md:flex"
                      data-ocid="nav.user_menu.button"
                    >
                      <Avatar className="w-7 h-7">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                          <User className="w-3 h-3" />
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium max-w-[100px] truncate">
                        {shortId}
                      </span>
                      {roleBadge && (
                        <Badge
                          variant="secondary"
                          className="text-xs px-1.5 py-0"
                        >
                          {roleBadge}
                        </Badge>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-52">
                    <div className="px-2 py-1.5">
                      <p className="text-xs text-muted-foreground">
                        Signed in as
                      </p>
                      <p className="text-sm font-medium font-mono truncate">
                        {shortId}
                      </p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={logout}
                      className="text-destructive focus:text-destructive cursor-pointer"
                      data-ocid="nav.logout.button"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {/* Mobile hamburger */}
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Open menu"
                    data-ocid="nav.mobile_menu.button"
                  >
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-72 bg-card"
                  data-ocid="nav.mobile_menu.sheet"
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-display font-bold text-lg">
                        Campus<span className="text-accent">Connect</span>
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setMobileOpen(false)}
                        aria-label="Close menu"
                        data-ocid="nav.mobile_menu.close_button"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>

                    {isAuthenticated && (
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-muted mb-4">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            <User className="w-4 h-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-sm font-medium font-mono truncate">
                            {shortId}
                          </p>
                          {roleBadge && (
                            <p className="text-xs text-muted-foreground">
                              {roleBadge}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    <nav
                      className="flex flex-col gap-1 flex-1"
                      aria-label="Mobile navigation"
                    >
                      <NavLinks
                        currentPath={location.pathname}
                        onNavigate={() => setMobileOpen(false)}
                      />
                    </nav>

                    <Separator className="my-4" />
                    {isAuthenticated && (
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => {
                          logout();
                          setMobileOpen(false);
                        }}
                        data-ocid="nav.mobile_logout.button"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign out
                      </Button>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 bg-background">{children}</main>

      {/* Footer */}
      <footer className="bg-muted/40 border-t border-border mt-auto">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
