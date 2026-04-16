import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Bot,
  GraduationCap,
  Megaphone,
  MessageCircle,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { UserRole } from "../backend.d";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";

interface NavCard {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  title: string;
  description: string;
  badge: string;
  badgeAccent: boolean;
  href: string;
  ocid: string;
  ctaLabel: string;
  ctaOcid: string;
}

const FEATURE_CARDS: NavCard[] = [
  {
    icon: <Megaphone className="w-5 h-5" />,
    iconBg: "bg-primary/10 text-primary",
    label: "Notices",
    title: "Campus Notices",
    description:
      "Important announcements, deadlines, and events from admin & staff.",
    badge: "Announcements",
    badgeAccent: false,
    href: "/notices",
    ocid: "dashboard.notices.card",
    ctaLabel: "View notices",
    ctaOcid: "dashboard.notices.link",
  },
  {
    icon: <MessageCircle className="w-5 h-5" />,
    iconBg: "bg-accent/15 text-accent",
    label: "Chat",
    title: "Group Chat",
    description:
      "Connect with fellow students in the campus-wide live chat room.",
    badge: "Live",
    badgeAccent: true,
    href: "/chat",
    ocid: "dashboard.chat.card",
    ctaLabel: "Join chat",
    ctaOcid: "dashboard.chat.link",
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    iconBg: "bg-primary/10 text-primary",
    label: "Notes",
    title: "Study Notes",
    description:
      "Upload, share, and download course materials and study resources.",
    badge: "Resources",
    badgeAccent: false,
    href: "/notes",
    ocid: "dashboard.notes.card",
    ctaLabel: "Browse notes",
    ctaOcid: "dashboard.notes.link",
  },
  {
    icon: <Bot className="w-5 h-5" />,
    iconBg: "bg-accent/15 text-accent",
    label: "AI Chat",
    title: "AI Tutor Chat",
    description:
      "Ask your campus AI assistant for instant academic help and explanations.",
    badge: "Beta",
    badgeAccent: false,
    href: "/ai-chat",
    ocid: "dashboard.ai.card",
    ctaLabel: "Ask AI",
    ctaOcid: "dashboard.ai.link",
  },
];

function RoleBadge({ role }: { role: UserRole | null }) {
  if (role === UserRole.admin) {
    return (
      <Badge
        className="flex items-center gap-1.5 px-3 py-1 bg-primary text-primary-foreground font-semibold text-xs"
        data-ocid="dashboard.admin.badge"
      >
        <ShieldCheck className="w-3.5 h-3.5" />
        Administrator
      </Badge>
    );
  }
  if (role === UserRole.user) {
    return (
      <Badge
        variant="secondary"
        className="flex items-center gap-1.5 px-3 py-1 bg-accent/15 text-accent border-0 font-semibold text-xs"
        data-ocid="dashboard.student.badge"
      >
        <GraduationCap className="w-3.5 h-3.5" />
        Student
      </Badge>
    );
  }
  return (
    <Badge
      variant="outline"
      className="flex items-center gap-1.5 px-3 py-1 font-medium text-xs"
      data-ocid="dashboard.guest.badge"
    >
      <UserRound className="w-3.5 h-3.5" />
      Guest
    </Badge>
  );
}

export default function Dashboard() {
  const { isAuthenticated, status, userRole, principal } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (status === "anonymous") navigate({ to: "/" });
  }, [status, navigate]);

  if (status === "initializing" || status === "authenticating") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner size="lg" label="Loading dashboard…" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const principalStr = principal?.toText() ?? "";
  const shortId =
    principalStr.length > 22
      ? `${principalStr.slice(0, 9)}…${principalStr.slice(-6)}`
      : principalStr || "—";

  const isAdmin = userRole === UserRole.admin;

  return (
    <Layout>
      <div
        className="container mx-auto px-4 py-10 max-w-5xl"
        data-ocid="dashboard.page"
      >
        {/* Welcome header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-10"
          data-ocid="dashboard.welcome.section"
        >
          <div className="bg-card border border-border rounded-2xl px-6 py-6 shadow-card">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1.5">
                  Dashboard
                </p>
                <h1 className="font-display text-2xl font-bold text-foreground leading-tight">
                  {isAdmin
                    ? "Welcome back, Administrator"
                    : "Welcome back to Campus Connect"}
                </h1>
                {principalStr && (
                  <p className="text-xs text-muted-foreground font-mono mt-2 truncate max-w-sm">
                    {shortId}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="w-11 h-11 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  {isAdmin ? (
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  ) : (
                    <UserRound className="w-5 h-5 text-primary" />
                  )}
                </div>
                <RoleBadge role={userRole} />
              </div>
            </div>

            {isAdmin && (
              <div className="mt-4 pt-4 border-t border-border/60 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                <p className="text-sm text-muted-foreground font-body">
                  You have{" "}
                  <span className="font-semibold text-primary">
                    admin privileges
                  </span>{" "}
                  — you can post notices and manage user roles.
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.12, duration: 0.3 }}
          className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-5"
        >
          Quick Access
        </motion.p>

        {/* Cards grid: 2-col desktop, 1-col mobile */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          data-ocid="dashboard.cards.list"
        >
          {FEATURE_CARDS.map((card, index) => (
            <motion.div
              key={card.href}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.18 + index * 0.08,
                duration: 0.35,
                ease: "easeOut",
              }}
            >
              <Card
                className="h-full border border-border bg-card shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-0.5 cursor-pointer overflow-hidden group"
                data-ocid={card.ocid}
              >
                <CardContent className="p-6 flex flex-col h-full">
                  {/* Top row: icon label + badge */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}
                      >
                        {card.icon}
                      </div>
                      <span className="text-sm font-semibold text-foreground font-display">
                        {card.label}
                      </span>
                    </div>
                    <Badge
                      variant={card.badgeAccent ? "default" : "secondary"}
                      className={`text-xs shrink-0 font-medium ${card.badgeAccent ? "bg-accent text-accent-foreground border-0" : ""}`}
                    >
                      {card.badge}
                    </Badge>
                  </div>

                  {/* Body */}
                  <h2 className="font-display font-bold text-xl text-foreground mb-2 leading-snug">
                    {card.title}
                  </h2>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6 flex-1">
                    {card.description}
                  </p>

                  {/* CTA button */}
                  <Button
                    asChild
                    className="w-fit bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
                    data-ocid={card.ctaOcid}
                  >
                    <Link to={card.href}>
                      {card.ctaLabel}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-smooth" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
