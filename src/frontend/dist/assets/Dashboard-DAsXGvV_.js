import { u as useAuth, a as useNavigate, r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner, U as UserRole, o as Link } from "./index-CjCoZ4uK.js";
import { c as createLucideIcon, a as Badge, B as Button, G as GraduationCap, M as Megaphone, b as MessageCircle, d as BookOpen, e as Bot } from "./message-circle-B33f9941.js";
import { m as motion, C as Card, a as CardContent } from "./proxy-Cx0PE8d7.js";
import { L as Layout } from "./Layout-Ddo_Bwft.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
  ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
];
const UserRound = createLucideIcon("user-round", __iconNode);
const FEATURE_CARDS = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Megaphone, { className: "w-5 h-5" }),
    iconBg: "bg-primary/10 text-primary",
    label: "Notices",
    title: "Campus Notices",
    description: "Important announcements, deadlines, and events from admin & staff.",
    badge: "Announcements",
    badgeAccent: false,
    href: "/notices",
    ocid: "dashboard.notices.card",
    ctaLabel: "View notices",
    ctaOcid: "dashboard.notices.link"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
    iconBg: "bg-accent/15 text-accent",
    label: "Chat",
    title: "Group Chat",
    description: "Connect with fellow students in the campus-wide live chat room.",
    badge: "Live",
    badgeAccent: true,
    href: "/chat",
    ocid: "dashboard.chat.card",
    ctaLabel: "Join chat",
    ctaOcid: "dashboard.chat.link"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5" }),
    iconBg: "bg-primary/10 text-primary",
    label: "Notes",
    title: "Study Notes",
    description: "Upload, share, and download course materials and study resources.",
    badge: "Resources",
    badgeAccent: false,
    href: "/notes",
    ocid: "dashboard.notes.card",
    ctaLabel: "Browse notes",
    ctaOcid: "dashboard.notes.link"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "w-5 h-5" }),
    iconBg: "bg-accent/15 text-accent",
    label: "AI Chat",
    title: "AI Tutor Chat",
    description: "Ask your campus AI assistant for instant academic help and explanations.",
    badge: "Beta",
    badgeAccent: false,
    href: "/ai-chat",
    ocid: "dashboard.ai.card",
    ctaLabel: "Ask AI",
    ctaOcid: "dashboard.ai.link"
  }
];
function RoleBadge({ role }) {
  if (role === UserRole.admin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Badge,
      {
        className: "flex items-center gap-1.5 px-3 py-1 bg-primary text-primary-foreground font-semibold text-xs",
        "data-ocid": "dashboard.admin.badge",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3.5 h-3.5" }),
          "Administrator"
        ]
      }
    );
  }
  if (role === UserRole.user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Badge,
      {
        variant: "secondary",
        className: "flex items-center gap-1.5 px-3 py-1 bg-accent/15 text-accent border-0 font-semibold text-xs",
        "data-ocid": "dashboard.student.badge",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-3.5 h-3.5" }),
          "Student"
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Badge,
    {
      variant: "outline",
      className: "flex items-center gap-1.5 px-3 py-1 font-medium text-xs",
      "data-ocid": "dashboard.guest.badge",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserRound, { className: "w-3.5 h-3.5" }),
        "Guest"
      ]
    }
  );
}
function Dashboard() {
  const { isAuthenticated, status, userRole, principal } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (status === "anonymous") navigate({ to: "/" });
  }, [status, navigate]);
  if (status === "initializing" || status === "authenticating") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading dashboard…" }) });
  }
  if (!isAuthenticated) return null;
  const principalStr = (principal == null ? void 0 : principal.toText()) ?? "";
  const shortId = principalStr.length > 22 ? `${principalStr.slice(0, 9)}…${principalStr.slice(-6)}` : principalStr || "—";
  const isAdmin = userRole === UserRole.admin;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto px-4 py-10 max-w-5xl",
      "data-ocid": "dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35 },
            className: "mb-10",
            "data-ocid": "dashboard.welcome.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl px-6 py-6 shadow-card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body uppercase tracking-wider mb-1.5", children: "Dashboard" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground leading-tight", children: isAdmin ? "Welcome back, Administrator" : "Welcome back to Campus Connect" }),
                  principalStr && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono mt-2 truncate max-w-sm", children: shortId })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center", children: isAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(UserRound, { className: "w-5 h-5 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RoleBadge, { role: userRole })
                ] })
              ] }),
              isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 pt-4 border-t border-border/60 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-primary shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body", children: [
                  "You have",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: "admin privileges" }),
                  " ",
                  "— you can post notices and manage user roles."
                ] })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.12, duration: 0.3 },
            className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-5",
            children: "Quick Access"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 md:grid-cols-2 gap-5",
            "data-ocid": "dashboard.cards.list",
            children: FEATURE_CARDS.map((card, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 18 },
                animate: { opacity: 1, y: 0 },
                transition: {
                  delay: 0.18 + index * 0.08,
                  duration: 0.35,
                  ease: "easeOut"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: "h-full border border-border bg-card shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-0.5 cursor-pointer overflow-hidden group",
                    "data-ocid": card.ocid,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col h-full", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`,
                              children: card.icon
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground font-display", children: card.label })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: card.badgeAccent ? "default" : "secondary",
                            className: `text-xs shrink-0 font-medium ${card.badgeAccent ? "bg-accent text-accent-foreground border-0" : ""}`,
                            children: card.badge
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-2 leading-snug", children: card.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body leading-relaxed mb-6 flex-1", children: card.description }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          asChild: true,
                          className: "w-fit bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth",
                          "data-ocid": card.ctaOcid,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: card.href, children: [
                            card.ctaLabel,
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-smooth" })
                          ] })
                        }
                      )
                    ] })
                  }
                )
              },
              card.href
            ))
          }
        )
      ]
    }
  ) });
}
export {
  Dashboard as default
};
