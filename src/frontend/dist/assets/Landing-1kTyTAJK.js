import { u as useAuth, a as useNavigate, r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner } from "./index-CjCoZ4uK.js";
import { c as createLucideIcon, G as GraduationCap, B as Button, a as Badge, M as Megaphone, b as MessageCircle, d as BookOpen, e as Bot } from "./message-circle-B33f9941.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode);
const FEATURES = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Megaphone, { className: "w-5 h-5" }),
    title: "Campus Notices",
    description: "Important announcements & deadlines",
    badge: "Notices",
    href: "/notices"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
    title: "Group Chat",
    description: "Discuss projects & connect with peers",
    badge: "Chat",
    href: "/chat"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5" }),
    title: "Study Notes",
    description: "Share & collaborate on resources",
    badge: "Notes",
    href: "/notes"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "w-5 h-5" }),
    title: "AI Tutor Chat",
    description: "Get instant academic assistance",
    badge: "Beta",
    href: "/ai-chat"
  }
];
function Landing() {
  const { isAuthenticated, status, login } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);
  if (status === "initializing") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center gradient-hero", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading Campus Connect…" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col gradient-hero", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-card/80 backdrop-blur border-b border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 h-16 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-5 h-5 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-lg tracking-tight", children: [
          "Campus",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "Connect" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: login,
          className: "bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth",
          "data-ocid": "landing.login.primary_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4 mr-2" }),
            "Sign in"
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "flex-1 flex flex-col items-center justify-center text-center px-4 py-20 animate-slide-up", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-6 bg-accent/10 text-accent border-accent/20 px-3 py-1", children: "Your campus, connected" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl md:text-6xl font-bold text-foreground mb-6 max-w-2xl leading-tight", children: [
        "Everything you need,",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-primary", children: "one place" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground max-w-xl mb-10 font-body leading-relaxed", children: "Notices, group chat, study notes, and an AI tutor — all in one modern campus platform built for students and staff." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "lg",
          onClick: login,
          className: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated px-8 py-3 text-base transition-smooth",
          "data-ocid": "landing.hero.primary_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-5 h-5 mr-2" }),
            "Get started with Internet Identity"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background/60 backdrop-blur border-t border-border py-16 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-center mb-10 text-foreground", children: "What's inside" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: FEATURES.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl p-6 border border-border shadow-card hover:shadow-elevated transition-smooth",
          "data-ocid": `landing.feature.${f.badge.toLowerCase()}.card`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary", children: f.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent text-accent-foreground text-xs px-2", children: f.badge })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: f.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: f.description })
          ]
        },
        f.href
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-muted/40 border-t border-border py-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ". Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-accent hover:underline",
          children: "caffeine.ai"
        }
      )
    ] }) })
  ] });
}
export {
  Landing as default
};
