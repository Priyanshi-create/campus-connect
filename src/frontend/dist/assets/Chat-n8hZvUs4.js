import { u as useAuth, a as useNavigate, b as useActor, d as useQueryClient, r as reactExports, f as useQuery, j as jsxRuntimeExports, L as LoadingSpinner, g as createActor } from "./index-CjCoZ4uK.js";
import { u as useMutation } from "./useMutation-DQcEwg3L.js";
import { L as Layout } from "./Layout-Ddo_Bwft.js";
import { c as createLucideIcon } from "./message-circle-B33f9941.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
function shortPrincipal(p) {
  const str = p.toText();
  return str.length > 12 ? `${str.slice(0, 6)}…${str.slice(-4)}` : str;
}
function relativeTime(ts) {
  const ms = Number(ts / 1000000n);
  const diff = Math.floor((Date.now() - ms) / 1e3);
  if (diff < 5) return "just now";
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
function MessageBubble({ message, isOwn, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `chat.item.${index}`,
      className: `flex flex-col gap-0.5 max-w-[78%] animate-slide-up ${isOwn ? "items-end self-end" : "items-start self-start"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground px-1 font-body", children: isOwn ? "You" : shortPrincipal(message.author) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `px-4 py-2.5 rounded-2xl text-sm leading-relaxed break-words shadow-card font-body ${isOwn ? "bg-accent text-accent-foreground rounded-br-sm" : "bg-card text-card-foreground border border-border rounded-bl-sm"}`,
            children: message.content
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground px-1 font-body", children: relativeTime(message.createdAt) })
      ]
    }
  );
}
const SKELETON_ROWS = [
  { align: "start", width: 140 },
  { align: "end", width: 180 },
  { align: "start", width: 120 },
  { align: "end", width: 160 },
  { align: "start", width: 200 },
  { align: "end", width: 130 }
];
function Chat() {
  const { isAuthenticated, status, principal } = useAuth();
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const [inputValue, setInputValue] = reactExports.useState("");
  const [optimisticMessages, setOptimisticMessages] = reactExports.useState([]);
  const inputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (status === "anonymous") navigate({ to: "/" });
  }, [status, navigate]);
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ["chatMessages"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getChatMessages(100n, null);
      return [...result].sort(
        (a, b) => a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0
      );
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3e3,
    notifyOnChangeProps: ["data", "isLoading"]
  });
  reactExports.useEffect(() => {
    if (messages.length === 0) return;
    const latestContent = new Set(messages.map((m) => m.content));
    setOptimisticMessages(
      (prev) => prev.filter((om) => !latestContent.has(om.content))
    );
  }, [messages]);
  const sendMutation = useMutation({
    mutationFn: async (content) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.sendChatMessage(content);
    },
    onMutate: (content) => {
      if (!principal) return;
      const optimistic = {
        id: BigInt(Date.now()),
        content,
        createdAt: BigInt(Date.now()) * 1000000n,
        author: principal
      };
      setOptimisticMessages((prev) => [...prev, optimistic]);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chatMessages"] });
    },
    onError: (_err, content) => {
      setOptimisticMessages(
        (prev) => prev.filter((m) => m.content !== content)
      );
    }
  });
  const handleSend = () => {
    var _a;
    const trimmed = inputValue.trim();
    if (!trimmed || sendMutation.isPending) return;
    setInputValue("");
    sendMutation.mutate(trimmed);
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  if (status === "initializing") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg" }) });
  }
  if (!isAuthenticated) return null;
  const allMessages = [
    ...messages,
    ...optimisticMessages
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", style: { height: "calc(100vh - 4rem)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "chat.section",
        className: "bg-primary text-primary-foreground px-6 py-4 flex items-center gap-3 shadow-elevated flex-shrink-0",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 bg-accent rounded-full animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-lg font-bold leading-tight", children: "Campus Chat" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary-foreground/70 font-body", children: "Campus-wide · everyone can see messages" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto bg-background px-4 py-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "chat.loading_state", className: "flex flex-col gap-3", children: SKELETON_ROWS.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `flex flex-col gap-1 max-w-[60%] ${row.align === "end" ? "self-end items-end" : "self-start items-start"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-16 bg-muted rounded animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-10 bg-muted rounded-2xl animate-pulse",
              style: { width: `${row.width}px` }
            }
          )
        ]
      },
      `skeleton-${row.width}-${row.align}`
    )) }) : allMessages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "chat.empty_state",
        className: "flex flex-col items-center justify-center h-full gap-3 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-7 h-7 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-semibold text-foreground", children: "No messages yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body max-w-xs", children: "Be the first to say hello to the campus!" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
      allMessages.map((msg, index) => {
        const isOwn = principal !== null && msg.author.toText() === principal.toText();
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          MessageBubble,
          {
            message: msg,
            isOwn,
            index: index + 1
          },
          String(msg.id)
        );
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          ref: (el) => {
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "chat.panel",
        className: "flex-shrink-0 border-t border-border bg-card px-4 py-3 flex items-end gap-3 shadow-elevated",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              ref: inputRef,
              "data-ocid": "chat.input",
              value: inputValue,
              onChange: (e) => setInputValue(e.target.value),
              onKeyDown: handleKeyDown,
              placeholder: "Type a message… (Enter to send)",
              rows: 1,
              className: "flex-1 resize-none rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground px-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth min-h-[2.5rem] max-h-32 overflow-y-auto",
              style: { lineHeight: "1.5" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "chat.submit_button",
              onClick: handleSend,
              disabled: !inputValue.trim() || sendMutation.isPending,
              "aria-label": "Send message",
              className: "w-10 h-10 rounded-xl bg-accent text-accent-foreground flex items-center justify-center flex-shrink-0 transition-smooth hover:opacity-90 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" })
            }
          )
        ]
      }
    )
  ] }) });
}
export {
  Chat as default
};
