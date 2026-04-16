import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Bot,
  GraduationCap,
  LogIn,
  Megaphone,
  MessageCircle,
} from "lucide-react";
import { useEffect } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";

const FEATURES = [
  {
    icon: <Megaphone className="w-5 h-5" />,
    title: "Campus Notices",
    description: "Important announcements & deadlines",
    badge: "Notices",
    href: "/notices",
  },
  {
    icon: <MessageCircle className="w-5 h-5" />,
    title: "Group Chat",
    description: "Discuss projects & connect with peers",
    badge: "Chat",
    href: "/chat",
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: "Study Notes",
    description: "Share & collaborate on resources",
    badge: "Notes",
    href: "/notes",
  },
  {
    icon: <Bot className="w-5 h-5" />,
    title: "AI Tutor Chat",
    description: "Get instant academic assistance",
    badge: "Beta",
    href: "/ai-chat",
  },
];

export default function Landing() {
  const { isAuthenticated, status, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);

  if (status === "initializing") {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-hero">
        <LoadingSpinner size="lg" label="Loading Campus Connect…" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col gradient-hero">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur border-b border-border shadow-subtle">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Campus<span className="text-accent">Connect</span>
            </span>
          </div>
          <Button
            onClick={login}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
            data-ocid="landing.login.primary_button"
          >
            <LogIn className="w-4 h-4 mr-2" />
            Sign in
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 animate-slide-up">
        <Badge className="mb-6 bg-accent/10 text-accent border-accent/20 px-3 py-1">
          Your campus, connected
        </Badge>
        <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6 max-w-2xl leading-tight">
          Everything you need,{" "}
          <span className="text-gradient-primary">one place</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl mb-10 font-body leading-relaxed">
          Notices, group chat, study notes, and an AI tutor — all in one modern
          campus platform built for students and staff.
        </p>
        <Button
          size="lg"
          onClick={login}
          className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated px-8 py-3 text-base transition-smooth"
          data-ocid="landing.hero.primary_button"
        >
          <LogIn className="w-5 h-5 mr-2" />
          Get started with Internet Identity
        </Button>
      </section>

      {/* Feature cards */}
      <section className="bg-background/60 backdrop-blur border-t border-border py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-display text-2xl font-semibold text-center mb-10 text-foreground">
            What's inside
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f) => (
              <div
                key={f.href}
                className="bg-card rounded-xl p-6 border border-border shadow-card hover:shadow-elevated transition-smooth"
                data-ocid={`landing.feature.${f.badge.toLowerCase()}.card`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {f.icon}
                  </div>
                  <Badge className="bg-accent text-accent-foreground text-xs px-2">
                    {f.badge}
                  </Badge>
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/40 border-t border-border py-4 text-center">
        <p className="text-xs text-muted-foreground">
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
      </footer>
    </div>
  );
}
