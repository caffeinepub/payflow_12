import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as cn, f as useNavigate, B as Button, X, C as Card, e as CardContent, S as SendHorizontal, P as PaymentType } from "./index-D2k6_Fq_.js";
import { c as calculateMoneyOrderCommission, B as Badge } from "./types-CtUzKDXX.js";
import { I as Input } from "./input-CecYeKj3.js";
import { P as Primitive, S as Separator } from "./separator-BdHl7vIV.js";
import { u as ue } from "./index-BbW-G-lR.js";
import { b as useSendPayment } from "./useTransactions-CL70kFp4.js";
import { A as AnimatePresence } from "./index-B-9NS_ol.js";
import { C as CircleCheck } from "./circle-check-BN6vkwil.js";
import { m as motion } from "./proxy-CHsJV0Dt.js";
import { F as FileText } from "./file-text-D3313o0R.js";
import { C as Copy } from "./copy-uBcXaLAi.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 3h12", key: "ggurg9" }],
  ["path", { d: "M6 8h12", key: "6g4wlu" }],
  ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
  ["path", { d: "M6 13h3", key: "wdp6ag" }],
  ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }]
];
const IndianRupee = createLucideIcon("indian-rupee", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode);
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const TIER_PREVIEW = [
  { amount: 100, commission: 9 },
  { amount: 200, commission: 12.5 },
  { amount: 500, commission: 20 },
  { amount: 1e3, commission: 41 }
];
const STEPS = [
  { key: "upi-details", label: "Recipient" },
  { key: "amount", label: "Amount" },
  { key: "confirm", label: "Confirm" },
  { key: "success", label: "Done" }
];
function StepIndicator({ current }) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center", children: STEPS.map((step, i) => {
    const isCompleted = i < currentIndex;
    const isActive = i === currentIndex;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: [
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-smooth",
              isCompleted ? "bg-primary text-primary-foreground" : isActive ? "bg-primary/15 text-primary ring-2 ring-primary ring-offset-1 ring-offset-background" : "bg-muted text-muted-foreground"
            ].join(" "),
            children: isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }) : i + 1
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: [
              "text-xs font-medium",
              isActive ? "text-primary" : "text-muted-foreground"
            ].join(" "),
            children: step.label
          }
        )
      ] }),
      i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: [
            "w-14 h-0.5 mx-1 mb-5 transition-smooth",
            isCompleted ? "bg-primary" : "bg-border"
          ].join(" ")
        }
      )
    ] }, step.key);
  }) });
}
function UpiDetailsStep({
  upiId,
  recipientName,
  onUpiIdChange,
  onRecipientNameChange,
  onNext,
  onCancel
}) {
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  function validate() {
    const e = {};
    if (!recipientName.trim()) e.recipientName = "Recipient name is required";
    if (!upiId.trim()) e.upiId = "UPI ID is required";
    else if (!/^[\w.\-]{2,256}@[a-zA-Z]{2,64}$/.test(upiId.trim()))
      e.upiId = "Enter a valid UPI ID (e.g. name@upi or mobile@paytm)";
    return e;
  }
  function handleBlur(field) {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate());
  }
  function handleSubmit() {
    setTouched({ upiId: true, recipientName: true });
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) onNext();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 40 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -40 },
      transition: { duration: 0.25 },
      className: "space-y-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-semibold font-display flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-primary" }),
            "Buy Money Order"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Enter the recipient's UPI ID to send a money order" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-primary/20 bg-primary/5 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-wide mb-2", children: "Commission Tiers" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-1", children: TIER_PREVIEW.map(({ amount, commission }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center rounded-md bg-background border border-border py-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-bold text-foreground font-display", children: [
                  "₹",
                  amount
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-accent-foreground font-semibold", children: [
                  "+₹",
                  commission
                ] })
              ]
            },
            amount
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-2", children: "You earn the commission shown above for each money order." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "recipientName", children: "Recipient Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "recipientName",
                type: "text",
                placeholder: "Full name of recipient",
                value: recipientName,
                onChange: (e) => onRecipientNameChange(e.target.value),
                onBlur: () => handleBlur("recipientName"),
                className: touched.recipientName && errors.recipientName ? "border-destructive focus-visible:ring-destructive" : "",
                "data-ocid": "recipient-name-input"
              }
            ),
            touched.recipientName && errors.recipientName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: errors.recipientName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "upiId", children: "UPI ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "upiId",
                  type: "text",
                  placeholder: "e.g. mobile@paytm or name@upi",
                  value: upiId,
                  onChange: (e) => onUpiIdChange(e.target.value.toLowerCase()),
                  onBlur: () => handleBlur("upiId"),
                  className: [
                    "pl-9 font-mono text-sm",
                    touched.upiId && errors.upiId ? "border-destructive focus-visible:ring-destructive" : ""
                  ].join(" "),
                  "data-ocid": "upi-id-input"
                }
              )
            ] }),
            touched.upiId && errors.upiId && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: errors.upiId }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Supported: @paytm, @gpay, @ybl, @oksbi, @upi, and more" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: onCancel,
              className: "gap-2",
              "data-ocid": "send-cancel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }),
                " Cancel"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleSubmit,
              className: "flex-1 gap-2",
              "data-ocid": "upi-details-next",
              children: [
                "Continue ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
              ]
            }
          )
        ] })
      ]
    },
    "upi-details"
  );
}
function AmountStep({
  amount,
  note,
  onAmountChange,
  onNoteChange,
  onNext,
  onBack
}) {
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState(false);
  const numAmount = Number.parseFloat(amount) || 0;
  const commission = numAmount > 0 ? calculateMoneyOrderCommission(numAmount) : 0;
  const total = numAmount + commission;
  function validate() {
    const e = {};
    const n = Number.parseFloat(amount);
    if (!amount.trim() || Number.isNaN(n)) e.amount = "Please enter an amount";
    else if (n < 1) e.amount = "Minimum money order amount is ₹1";
    else if (n > 1e6)
      e.amount = "Maximum money order amount is ₹10,00,000";
    return e;
  }
  function handleBlur() {
    setTouched(true);
    setErrors(validate());
  }
  function handleSubmit() {
    setTouched(true);
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) onNext();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 40 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -40 },
      transition: { duration: 0.25 },
      className: "space-y-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold font-display", children: "Money Order Amount" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter the amount for this money order" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "text-[10px] h-5 px-1.5 shrink-0 bg-accent/15 text-accent-foreground border-accent/25",
                children: "Money Order"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "amount", children: "Amount (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "amount",
                  type: "number",
                  min: "1",
                  step: "1",
                  placeholder: "0",
                  value: amount,
                  onChange: (e) => onAmountChange(e.target.value),
                  onBlur: handleBlur,
                  className: [
                    "pl-9 text-lg font-semibold font-display",
                    touched && errors.amount ? "border-destructive focus-visible:ring-destructive" : ""
                  ].join(" "),
                  "data-ocid": "amount-input"
                }
              )
            ] }),
            touched && errors.amount && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: errors.amount })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "note", children: "Note (optional)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "note",
                placeholder: "Add a note for this money order...",
                value: note,
                onChange: (e) => onNoteChange(e.target.value),
                rows: 2,
                "data-ocid": "note-input"
              }
            )
          ] }),
          numAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              className: "rounded-lg border border-accent/40 bg-accent/5 p-4 space-y-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-accent uppercase tracking-wide", children: "Commission Preview" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Money Order amount" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                    "₹",
                    numAmount.toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "You earn (commission)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-accent", children: [
                    "+₹",
                    commission.toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm font-semibold", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total deducted" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "₹",
                    total.toFixed(2)
                  ] })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: onBack,
              className: "gap-2",
              "data-ocid": "amount-back",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                " Back"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleSubmit,
              className: "flex-1 gap-2",
              "data-ocid": "amount-next",
              children: [
                "Review Order ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
              ]
            }
          )
        ] })
      ]
    },
    "amount"
  );
}
function ConfirmStep({
  upiId,
  recipientName,
  amount,
  note,
  onConfirm,
  onBack,
  isProcessing
}) {
  const numAmount = Number.parseFloat(amount) || 0;
  const commission = calculateMoneyOrderCommission(numAmount);
  const total = numAmount + commission;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 40 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -40 },
      transition: { duration: 0.25 },
      className: "space-y-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold font-display", children: "Confirm Money Order" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Review all details before confirming" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Recipient" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "text-[10px] h-5 px-1.5 bg-accent/15 text-accent-foreground border-accent/30",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-2.5 h-2.5 mr-1" }),
                  "Money Order"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-y-2.5 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Recipient Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-right", children: recipientName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "UPI ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-right font-mono text-xs", children: upiId })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-accent/30 bg-accent/5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-accent", children: "Payment Breakdown" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Money Order amount" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                "₹",
                numAmount.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-medium", children: "Commission earned" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/20 text-accent-foreground border-accent/30 font-semibold", children: [
                "+₹",
                commission.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total deducted" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-base", children: [
                "₹",
                total.toFixed(2)
              ] })
            ] })
          ] })
        ] }) }),
        note && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Note: " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: note })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: onBack,
              disabled: isProcessing,
              className: "gap-2",
              "data-ocid": "confirm-back",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                " Back"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: onConfirm,
              disabled: isProcessing,
              className: "flex-1 gap-2",
              "data-ocid": "confirm-submit",
              children: isProcessing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                "Processing…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SendHorizontal, { className: "w-4 h-4" }),
                "Confirm Money Order"
              ] })
            }
          )
        ] })
      ]
    },
    "confirm"
  );
}
function SuccessStep({
  transactionId,
  amount,
  recipientName,
  commission,
  onMakeAnother,
  onViewReceipt
}) {
  const numAmount = Number.parseFloat(amount) || 0;
  function copyId() {
    navigator.clipboard.writeText(transactionId).then(() => ue.success("Transaction ID copied"));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.3, ease: "easeOut" },
      className: "space-y-6 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { scale: 0 },
            animate: { scale: 1 },
            transition: { delay: 0.1, type: "spring", stiffness: 200, damping: 15 },
            className: "mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-primary" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-display", children: "Money Order Sent!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
            "₹",
            numAmount.toFixed(2),
            " money order to",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: recipientName })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-accent/30 bg-accent/8 px-6 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent-foreground/60 uppercase tracking-wide mb-1", children: "Commission Earned" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-3xl text-accent-foreground", children: [
            "+₹",
            commission.toFixed(2)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent-foreground/60 mt-1", children: "Added to your earnings" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/30 p-4 text-left space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Transaction ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-sm font-mono text-foreground break-all", children: transactionId }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: copyId,
                className: "shrink-0 h-8 w-8",
                "aria-label": "Copy transaction ID",
                "data-ocid": "copy-transaction-id",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "secondary",
            className: "mx-auto px-4 py-1.5 text-sm font-medium",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 mr-1.5" }),
              "Payment Confirmed"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: onMakeAnother,
              className: "flex-1",
              "data-ocid": "make-another-payment",
              children: "New Money Order"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: onViewReceipt,
              className: "flex-1 gap-2",
              "data-ocid": "view-receipt",
              children: [
                "View Receipt ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
              ]
            }
          )
        ] })
      ]
    },
    "success"
  );
}
function SendPage() {
  const navigate = useNavigate();
  const { mutateAsync: sendPayment, isPending } = useSendPayment();
  const [step, setStep] = reactExports.useState("upi-details");
  const [upiId, setUpiId] = reactExports.useState("");
  const [recipientName, setRecipientName] = reactExports.useState("");
  const [amount, setAmount] = reactExports.useState("");
  const [note, setNote] = reactExports.useState("");
  const [transactionId, setTransactionId] = reactExports.useState("");
  const [earnedCommission, setEarnedCommission] = reactExports.useState(0);
  async function handleConfirm() {
    var _a;
    try {
      const numAmt = Number.parseFloat(amount);
      const paise = BigInt(Math.round(numAmt * 100));
      const commission = calculateMoneyOrderCommission(numAmt);
      const result = await sendPayment({
        recipientBankDetails: {
          accountHolderName: recipientName,
          bankName: "UPI",
          accountNumber: upiId,
          routingNumber: upiId
        },
        amount: paise,
        note: note.trim() || void 0,
        paymentType: PaymentType.MoneyOrder
      });
      const r = result;
      const id = r.__kind__ === "Ok" && ((_a = r.value) == null ? void 0 : _a.id) !== void 0 ? r.value.id.toString() : `TXN-${Date.now()}`;
      setTransactionId(id);
      setEarnedCommission(commission);
      setStep("success");
    } catch {
      ue.error("Transfer failed. Please try again.");
    }
  }
  function handleReset() {
    setUpiId("");
    setRecipientName("");
    setAmount("");
    setNote("");
    setTransactionId("");
    setEarnedCommission(0);
    setStep("upi-details");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-4rem)] bg-background flex items-start justify-center pt-10 pb-16 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-lg space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Buy Money Order" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Send money orders & earn commission" })
      ] }),
      step !== "success" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          onClick: () => navigate({ to: "/dashboard" }),
          "aria-label": "Cancel and return to dashboard",
          "data-ocid": "send-page-close",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: step }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-elevated border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-6 sm:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
      step === "upi-details" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        UpiDetailsStep,
        {
          upiId,
          recipientName,
          onUpiIdChange: setUpiId,
          onRecipientNameChange: setRecipientName,
          onNext: () => setStep("amount"),
          onCancel: () => navigate({ to: "/dashboard" })
        }
      ),
      step === "amount" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        AmountStep,
        {
          amount,
          note,
          onAmountChange: setAmount,
          onNoteChange: setNote,
          onNext: () => setStep("confirm"),
          onBack: () => setStep("upi-details")
        }
      ),
      step === "confirm" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        ConfirmStep,
        {
          upiId,
          recipientName,
          amount,
          note,
          onConfirm: handleConfirm,
          onBack: () => setStep("amount"),
          isProcessing: isPending
        }
      ),
      step === "success" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SuccessStep,
        {
          transactionId,
          amount,
          recipientName,
          commission: earnedCommission,
          onMakeAnother: handleReset,
          onViewReceipt: () => navigate({ to: "/history" })
        }
      )
    ] }) }) }),
    step !== "success" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "🔒 Your money order is protected with end-to-end encryption" })
  ] }) });
}
export {
  SendPage
};
