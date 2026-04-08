import { c as createLucideIcon, u as useProfile, v as useUpsertProfile, r as reactExports, j as jsxRuntimeExports, n as LoadingState, C as Card, U as User, B as Button, X, T as TrendingUp, e as CardContent, w as useReferralCode, x as useReferralStats, y as Share2 } from "./index-D2k6_Fq_.js";
import { f as formatRupees, B as Badge, a as formatDate } from "./types-CtUzKDXX.js";
import { S as Separator } from "./separator-BdHl7vIV.js";
import { u as ue } from "./index-BbW-G-lR.js";
import { a as useCommissionStats } from "./useTransactions-CL70kFp4.js";
import { C as CircleAlert } from "./circle-alert-R3qq8pPs.js";
import { M as Mail } from "./mail-DLhJYnQZ.js";
import { U as Users, C as Check } from "./users-BqYgSaxf.js";
import { C as Copy } from "./copy-uBcXaLAi.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$7 = [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "M9 9h.01", key: "1q5me6" }],
  ["path", { d: "M15 15h.01", key: "lqbp3k" }]
];
const BadgePercent = createLucideIcon("badge-percent", __iconNode$7);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
];
const Link2 = createLucideIcon("link-2", __iconNode$2);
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
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode$1);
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
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
const SUPPORT_EMAIL = "charangoud271@gmail.com";
const TRANSACTIONS_PREVIEW = 5;
function useCopyToClipboard(timeout = 2e3) {
  const [copied, setCopied] = reactExports.useState(false);
  function copy(text) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), timeout);
    }).catch(() => ue.error("Failed to copy to clipboard."));
  }
  return { copied, copy };
}
function CommissionInfoCard() {
  const tiers = [
    { amount: 100, commission: 9 },
    { amount: 200, commission: 12.5 },
    { amount: 299, commission: 15 },
    { amount: 349, commission: 17 },
    { amount: 400, commission: 19 },
    { amount: 500, commission: 20 },
    { amount: 601, commission: 23 },
    { amount: 702, commission: 25 },
    { amount: 800, commission: 28 },
    { amount: 901, commission: 29 },
    { amount: 967, commission: 30 },
    { amount: 1e3, commission: 41 }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-subtle border-primary/20 bg-primary/5 flex flex-col gap-0 py-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-primary/15 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BadgePercent, { className: "w-4 h-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Money Order Commission Tiers" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          variant: "secondary",
          className: "ml-auto text-xs bg-primary/10 text-primary border-primary/20",
          children: "Custom rates"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-5 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: "You earn a fixed commission based on the money order amount. The higher the order, the more you earn." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-4 gap-2", children: tiers.map(({ amount, commission }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-background rounded-lg px-2 py-2.5 border border-border space-y-0.5 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "₹",
              amount
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm text-primary", children: [
              "+₹",
              commission
            ] })
          ]
        },
        amount
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 bg-accent/10 rounded-md px-3 py-2.5 border border-accent/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-3.5 h-3.5 text-accent-foreground mt-0.5 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-accent-foreground/80", children: [
          "Example: ₹1,000 money order →",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "₹41 commission" }),
          " earned instantly"
        ] })
      ] })
    ] })
  ] });
}
function EarningsBreakdown({
  transactions
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const visible = expanded ? transactions : transactions.slice(0, TRANSACTIONS_PREVIEW);
  const hasMore = transactions.length > TRANSACTIONS_PREVIEW;
  if (transactions.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-8 text-center space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-8 h-8 text-muted-foreground/40 mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No transactions yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70", children: "Your commission breakdown will appear here after your first payment." })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: visible.map((tx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-4 px-5 py-3.5 hover:bg-muted/30 transition-colors",
        "data-ocid": "earnings-row",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground font-mono", children: [
              "#",
              tx.transactionId.toString().slice(-6).padStart(6, "0")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(tx.timestamp) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium", children: formatRupees(tx.amount) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-accent-foreground font-semibold", children: [
              "+",
              formatRupees(tx.commissionAmount),
              " earned"
            ] })
          ] })
        ]
      },
      tx.transactionId.toString()
    )) }),
    hasMore && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setExpanded((p) => !p),
          className: "w-full flex items-center justify-center gap-1.5 py-3 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors",
          "data-ocid": "toggle-earnings-list",
          children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3.5 h-3.5" }),
            " Show less"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3.5 h-3.5" }),
            " Show all",
            " ",
            transactions.length,
            " transactions"
          ] })
        }
      )
    ] })
  ] });
}
function ReferralCard() {
  const { data: referralCode, isLoading: codeLoading } = useReferralCode();
  const { data: referralStats } = useReferralStats();
  const { copied: codeCopied, copy: copyCode } = useCopyToClipboard();
  const { copied: linkCopied, copy: copyLink } = useCopyToClipboard();
  const shareLink = referralCode ? `${window.location.origin}/register?ref=${referralCode}` : "";
  function handleShareNative() {
    if (navigator.share && referralCode) {
      navigator.share({
        title: "Join PayFlow",
        text: `Use my referral code ${referralCode} to sign up on PayFlow and start sending payments!`,
        url: shareLink
      }).catch(() => {
      });
    } else {
      copyLink(shareLink);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "shadow-subtle border-secondary/30 bg-secondary/5 flex flex-col gap-0 py-0",
      "data-ocid": "referral-section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-secondary/20 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4 text-secondary-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Referral Programme" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "secondary",
              className: "ml-auto text-xs bg-secondary/15 text-secondary-foreground border-secondary/25",
              children: "0.5% per friend payment"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-5 space-y-4", children: [
          referralStats && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-lg px-4 py-3 border border-border space-y-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Friends Referred" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground", children: Number(referralStats.totalReferredFriends) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "total invites" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-lg px-4 py-3 border border-border space-y-0.5 bg-accent/8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent-foreground/60 uppercase tracking-wide", children: "Referral Earned" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-accent-foreground", children: formatRupees(referralStats.totalReferralEarnings) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent-foreground/60", children: "combined earnings" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BadgePercent, { className: "w-3 h-3" }),
              "Your Referral Code"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-1 min-w-0 h-10 px-3 flex items-center bg-background border border-input rounded-md font-mono text-sm font-semibold text-foreground tracking-wider select-all",
                  "data-ocid": "referral-code-display",
                  children: codeLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Loading…" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: referralCode ?? "—" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: () => referralCode && copyCode(referralCode),
                  disabled: !referralCode || codeLoading,
                  "aria-label": "Copy referral code",
                  "data-ocid": "copy-code-btn",
                  className: "gap-1.5 shrink-0 transition-smooth",
                  children: codeCopied ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-accent-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-foreground", children: "Copied!" })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
                    "Copy"
                  ] })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-3 h-3" }),
              "Share Link"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-1 min-w-0 h-10 px-3 flex items-center bg-background border border-input rounded-md text-xs text-muted-foreground truncate select-all",
                  "data-ocid": "referral-link-display",
                  children: shareLink || "—"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: () => copyLink(shareLink),
                  disabled: !shareLink,
                  "aria-label": "Copy share link",
                  "data-ocid": "copy-link-btn",
                  className: "gap-1.5 shrink-0 transition-smooth",
                  children: linkCopied ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-accent-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-foreground", children: "Copied!" })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
                    "Copy"
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: handleShareNative,
                  disabled: !shareLink,
                  "aria-label": "Share invite link",
                  "data-ocid": "share-link-btn",
                  className: "shrink-0 transition-smooth",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-3.5 h-3.5" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 bg-accent/10 rounded-md px-3 py-2.5 border border-accent/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-3.5 h-3.5 text-accent-foreground mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-accent-foreground/80 leading-relaxed", children: [
              "Share your code with friends. Every time they make a payment, you earn",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "0.5% of their transaction" }),
              " ",
              "added to your total earnings."
            ] })
          ] })
        ] })
      ]
    }
  );
}
function ProfilePage() {
  var _a;
  const { data: profile, isLoading } = useProfile();
  const { data: stats } = useCommissionStats();
  const upsert = useUpsertProfile();
  const [editing, setEditing] = reactExports.useState(false);
  const [displayName, setDisplayName] = reactExports.useState("");
  function startEdit() {
    setDisplayName((profile == null ? void 0 : profile.displayName) ?? "");
    setEditing(true);
  }
  async function handleSave(e) {
    e.preventDefault();
    try {
      await upsert.mutateAsync(displayName);
      ue.success("Profile updated successfully!");
      setEditing(false);
    } catch {
      ue.error("Failed to update profile.");
    }
  }
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, { message: "Loading profile..." });
  const avatarLetter = (_a = profile == null ? void 0 : profile.displayName) == null ? void 0 : _a.charAt(0).toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Your Profile" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage your account and view your earnings" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-elevated flex flex-col gap-0 py-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/8 px-6 py-5 flex items-center gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-elevated", children: avatarLetter ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-2xl text-primary-foreground", children: avatarLetter }) : /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-8 h-8 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsx("form", { onSubmit: handleSave, className: "space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "displayName",
              type: "text",
              value: displayName,
              onChange: (e) => setDisplayName(e.target.value),
              placeholder: "Your display name",
              required: true,
              minLength: 2,
              ref: (el) => el == null ? void 0 : el.focus(),
              className: "h-9 px-3 bg-background border border-input rounded-md text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-smooth flex-1 min-w-0",
              "data-ocid": "display-name-input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "submit",
              size: "sm",
              disabled: upsert.isPending,
              "data-ocid": "save-profile-btn",
              className: "gap-1.5 shrink-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5" }),
                upsert.isPending ? "Saving…" : "Save"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              onClick: () => setEditing(false),
              "aria-label": "Cancel editing",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground truncate", children: (profile == null ? void 0 : profile.displayName) ?? "Set your name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "PayFlow Member" })
        ] }) }),
        !editing && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: startEdit,
            "data-ocid": "edit-profile-btn",
            className: "gap-1.5 shrink-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" }),
              "Edit"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 divide-x divide-border border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Account Balance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground", children: profile ? formatRupees(profile.balance) : "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Available funds" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 space-y-1 bg-accent/8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent-foreground/60 uppercase tracking-wide", children: "Total Earned" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-accent-foreground", children: profile ? formatRupees(profile.totalCommissionEarned) : "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent-foreground/60", children: "Commission + referrals" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReferralCard, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-subtle flex flex-col gap-0 py-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-accent-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Earnings Summary" }),
        stats && stats.transactionCount > 0n && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "secondary",
            className: "ml-auto text-xs bg-accent/15 text-accent-foreground border-accent/25",
            children: [
              Number(stats.transactionCount),
              " transactions"
            ]
          }
        )
      ] }),
      stats && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 divide-x divide-border border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 space-y-0.5 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-accent-foreground", children: formatRupees(stats.totalCommission) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 space-y-0.5 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Count" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: Number(stats.transactionCount) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 space-y-0.5 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Avg." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: stats.transactionCount > 0n ? formatRupees(stats.totalCommission / stats.transactionCount) : "—" })
        ] })
      ] }),
      stats ? /* @__PURE__ */ jsxRuntimeExports.jsx(EarningsBreakdown, { transactions: stats.transactions }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading earnings…" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CommissionInfoCard, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "shadow-subtle border-destructive/20 bg-destructive/5 flex flex-col gap-0 py-0",
        "data-ocid": "support-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-destructive/15 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Made a wrong transaction?" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: "If you've accidentally sent money to the wrong account or entered incorrect bank details, contact our support team immediately. We'll do our best to help resolve the issue." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `mailto:${SUPPORT_EMAIL}?subject=Wrong Transaction - PayFlow&body=Hi PayFlow Support,%0A%0AI need assistance with a wrong transaction.%0A%0ADetails:%0A`,
                className: "inline-flex items-center gap-2 bg-destructive/10 hover:bg-destructive/20 text-destructive border border-destructive/25 rounded-md px-4 py-2.5 text-sm font-medium transition-smooth",
                "data-ocid": "contact-support-link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 shrink-0" }),
                  SUPPORT_EMAIL,
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3 ml-auto opacity-60" })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Please include your transaction ID and the date of the transaction in your message for faster resolution." })
          ] })
        ]
      }
    )
  ] });
}
export {
  ProfilePage
};
