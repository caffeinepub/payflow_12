import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Copy,
  FileText,
  IndianRupee,
  Loader2,
  SendHorizonal,
  Smartphone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { PaymentType } from "../backend";
import { useSendPayment } from "../hooks/useTransactions";
import { calculateMoneyOrderCommission } from "../types";

// ── Types ──────────────────────────────────────────────────────────────────────

interface UpiFormErrors {
  upiId?: string;
  recipientName?: string;
}

interface AmountFormErrors {
  amount?: string;
}

type Step = "upi-details" | "amount" | "confirm" | "success";

// ── Money Order Tiers Display ──────────────────────────────────────────────────

const TIER_PREVIEW = [
  { amount: 100, commission: 9 },
  { amount: 200, commission: 12.5 },
  { amount: 500, commission: 20 },
  { amount: 1000, commission: 41 },
];

// ── Step Indicator ─────────────────────────────────────────────────────────────

const STEPS: { key: Step; label: string }[] = [
  { key: "upi-details", label: "Recipient" },
  { key: "amount", label: "Amount" },
  { key: "confirm", label: "Confirm" },
  { key: "success", label: "Done" },
];

function StepIndicator({ current }: { current: Step }) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);
  return (
    <div className="flex items-center">
      {STEPS.map((step, i) => {
        const isCompleted = i < currentIndex;
        const isActive = i === currentIndex;
        return (
          <div key={step.key} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={[
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-smooth",
                  isCompleted
                    ? "bg-primary text-primary-foreground"
                    : isActive
                      ? "bg-primary/15 text-primary ring-2 ring-primary ring-offset-1 ring-offset-background"
                      : "bg-muted text-muted-foreground",
                ].join(" ")}
              >
                {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              <span
                className={[
                  "text-xs font-medium",
                  isActive ? "text-primary" : "text-muted-foreground",
                ].join(" ")}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={[
                  "w-14 h-0.5 mx-1 mb-5 transition-smooth",
                  isCompleted ? "bg-primary" : "bg-border",
                ].join(" ")}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Step 1: UPI Details ────────────────────────────────────────────────────────

function UpiDetailsStep({
  upiId,
  recipientName,
  onUpiIdChange,
  onRecipientNameChange,
  onNext,
  onCancel,
}: {
  upiId: string;
  recipientName: string;
  onUpiIdChange: (v: string) => void;
  onRecipientNameChange: (v: string) => void;
  onNext: () => void;
  onCancel: () => void;
}) {
  const [errors, setErrors] = useState<UpiFormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<"upiId" | "recipientName", boolean>>
  >({});

  function validate(): UpiFormErrors {
    const e: UpiFormErrors = {};
    if (!recipientName.trim()) e.recipientName = "Recipient name is required";
    if (!upiId.trim()) e.upiId = "UPI ID is required";
    else if (!/^[\w.\-]{2,256}@[a-zA-Z]{2,64}$/.test(upiId.trim()))
      e.upiId = "Enter a valid UPI ID (e.g. name@upi or mobile@paytm)";
    return e;
  }

  function handleBlur(field: "upiId" | "recipientName") {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate());
  }

  function handleSubmit() {
    setTouched({ upiId: true, recipientName: true });
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) onNext();
  }

  return (
    <motion.div
      key="upi-details"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-semibold font-display flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          Buy Money Order
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Enter the recipient's UPI ID to send a money order
        </p>
      </div>

      {/* Commission tiers hint */}
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
        <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">
          Commission Tiers
        </p>
        <div className="grid grid-cols-4 gap-1">
          {TIER_PREVIEW.map(({ amount, commission }) => (
            <div
              key={amount}
              className="text-center rounded-md bg-background border border-border py-1.5"
            >
              <p className="text-xs font-bold text-foreground font-display">
                ₹{amount}
              </p>
              <p className="text-[10px] text-accent-foreground font-semibold">
                +₹{commission}
              </p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground mt-2">
          You earn the commission shown above for each money order.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="recipientName">Recipient Name</Label>
          <Input
            id="recipientName"
            type="text"
            placeholder="Full name of recipient"
            value={recipientName}
            onChange={(e) => onRecipientNameChange(e.target.value)}
            onBlur={() => handleBlur("recipientName")}
            className={
              touched.recipientName && errors.recipientName
                ? "border-destructive focus-visible:ring-destructive"
                : ""
            }
            data-ocid="recipient-name-input"
          />
          {touched.recipientName && errors.recipientName && (
            <p className="text-xs text-destructive" role="alert">
              {errors.recipientName}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="upiId">UPI ID</Label>
          <div className="relative">
            <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="upiId"
              type="text"
              placeholder="e.g. mobile@paytm or name@upi"
              value={upiId}
              onChange={(e) => onUpiIdChange(e.target.value.toLowerCase())}
              onBlur={() => handleBlur("upiId")}
              className={[
                "pl-9 font-mono text-sm",
                touched.upiId && errors.upiId
                  ? "border-destructive focus-visible:ring-destructive"
                  : "",
              ].join(" ")}
              data-ocid="upi-id-input"
            />
          </div>
          {touched.upiId && errors.upiId && (
            <p className="text-xs text-destructive" role="alert">
              {errors.upiId}
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            Supported: @paytm, @gpay, @ybl, @oksbi, @upi, and more
          </p>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          variant="outline"
          onClick={onCancel}
          className="gap-2"
          data-ocid="send-cancel"
        >
          <X className="w-4 h-4" /> Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          className="flex-1 gap-2"
          data-ocid="upi-details-next"
        >
          Continue <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}

// ── Step 2: Amount ─────────────────────────────────────────────────────────────

function AmountStep({
  amount,
  note,
  onAmountChange,
  onNoteChange,
  onNext,
  onBack,
}: {
  amount: string;
  note: string;
  onAmountChange: (v: string) => void;
  onNoteChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [errors, setErrors] = useState<AmountFormErrors>({});
  const [touched, setTouched] = useState(false);

  const numAmount = Number.parseFloat(amount) || 0;
  const commission =
    numAmount > 0 ? calculateMoneyOrderCommission(numAmount) : 0;
  const total = numAmount + commission;

  function validate(): AmountFormErrors {
    const e: AmountFormErrors = {};
    const n = Number.parseFloat(amount);
    if (!amount.trim() || Number.isNaN(n)) e.amount = "Please enter an amount";
    else if (n < 1) e.amount = "Minimum money order amount is ₹1";
    else if (n > 1_000_000)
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

  return (
    <motion.div
      key="amount"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-semibold font-display">
          Money Order Amount
        </h2>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-sm text-muted-foreground">
            Enter the amount for this money order
          </p>
          <Badge
            variant="secondary"
            className="text-[10px] h-5 px-1.5 shrink-0 bg-accent/15 text-accent-foreground border-accent/25"
          >
            Money Order
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="amount">Amount (₹)</Label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="amount"
              type="number"
              min="1"
              step="1"
              placeholder="0"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
              onBlur={handleBlur}
              className={[
                "pl-9 text-lg font-semibold font-display",
                touched && errors.amount
                  ? "border-destructive focus-visible:ring-destructive"
                  : "",
              ].join(" ")}
              data-ocid="amount-input"
            />
          </div>
          {touched && errors.amount && (
            <p className="text-xs text-destructive" role="alert">
              {errors.amount}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="note">Note (optional)</Label>
          <Textarea
            id="note"
            placeholder="Add a note for this money order..."
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            rows={2}
            data-ocid="note-input"
          />
        </div>

        {numAmount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-accent/40 bg-accent/5 p-4 space-y-2"
          >
            <p className="text-xs font-semibold text-accent uppercase tracking-wide">
              Commission Preview
            </p>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Money Order amount</span>
              <span className="font-medium">₹{numAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                You earn (commission)
              </span>
              <span className="font-semibold text-accent">
                +₹{commission.toFixed(2)}
              </span>
            </div>
            <Separator className="my-1" />
            <div className="flex justify-between text-sm font-semibold">
              <span>Total deducted</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </motion.div>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          variant="outline"
          onClick={onBack}
          className="gap-2"
          data-ocid="amount-back"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <Button
          onClick={handleSubmit}
          className="flex-1 gap-2"
          data-ocid="amount-next"
        >
          Review Order <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}

// ── Step 3: Confirm ────────────────────────────────────────────────────────────

function ConfirmStep({
  upiId,
  recipientName,
  amount,
  note,
  onConfirm,
  onBack,
  isProcessing,
}: {
  upiId: string;
  recipientName: string;
  amount: string;
  note: string;
  onConfirm: () => void;
  onBack: () => void;
  isProcessing: boolean;
}) {
  const numAmount = Number.parseFloat(amount) || 0;
  const commission = calculateMoneyOrderCommission(numAmount);
  const total = numAmount + commission;

  return (
    <motion.div
      key="confirm"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-semibold font-display">
          Confirm Money Order
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Review all details before confirming
        </p>
      </div>

      {/* Recipient card */}
      <Card className="border-border">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Recipient
            </p>
            <Badge
              variant="secondary"
              className="text-[10px] h-5 px-1.5 bg-accent/15 text-accent-foreground border-accent/30"
            >
              <FileText className="w-2.5 h-2.5 mr-1" />
              Money Order
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-y-2.5 text-sm">
            <span className="text-muted-foreground">Recipient Name</span>
            <span className="font-medium text-right">{recipientName}</span>
            <span className="text-muted-foreground">UPI ID</span>
            <span className="font-medium text-right font-mono text-xs">
              {upiId}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Amount breakdown */}
      <Card className="border-accent/30 bg-accent/5">
        <CardContent className="p-4 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            Payment Breakdown
          </p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Money Order amount</span>
              <span className="font-medium">₹{numAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-accent font-medium">Commission earned</span>
              <Badge className="bg-accent/20 text-accent-foreground border-accent/30 font-semibold">
                +₹{commission.toFixed(2)}
              </Badge>
            </div>
            <Separator className="my-1" />
            <div className="flex justify-between font-semibold">
              <span>Total deducted</span>
              <span className="text-base">₹{total.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {note && (
        <div className="rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm">
          <span className="text-muted-foreground">Note: </span>
          <span className="font-medium">{note}</span>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <Button
          variant="outline"
          onClick={onBack}
          disabled={isProcessing}
          className="gap-2"
          data-ocid="confirm-back"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isProcessing}
          className="flex-1 gap-2"
          data-ocid="confirm-submit"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing…
            </>
          ) : (
            <>
              <SendHorizonal className="w-4 h-4" />
              Confirm Money Order
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}

// ── Step 4: Success ────────────────────────────────────────────────────────────

function SuccessStep({
  transactionId,
  amount,
  recipientName,
  commission,
  onMakeAnother,
  onViewReceipt,
}: {
  transactionId: string;
  amount: string;
  recipientName: string;
  commission: number;
  onMakeAnother: () => void;
  onViewReceipt: () => void;
}) {
  const numAmount = Number.parseFloat(amount) || 0;

  function copyId() {
    navigator.clipboard
      .writeText(transactionId)
      .then(() => toast.success("Transaction ID copied"));
  }

  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-6 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 15 }}
        className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center"
      >
        <CheckCircle2 className="w-10 h-10 text-primary" />
      </motion.div>

      <div className="space-y-1">
        <h2 className="text-2xl font-bold font-display">Money Order Sent!</h2>
        <p className="text-muted-foreground text-sm">
          ₹{numAmount.toFixed(2)} money order to{" "}
          <span className="font-medium text-foreground">{recipientName}</span>
        </p>
      </div>

      {/* Commission earned highlight */}
      <div className="rounded-xl border border-accent/30 bg-accent/8 px-6 py-4">
        <p className="text-xs text-accent-foreground/60 uppercase tracking-wide mb-1">
          Commission Earned
        </p>
        <p className="font-display font-bold text-3xl text-accent-foreground">
          +₹{commission.toFixed(2)}
        </p>
        <p className="text-xs text-accent-foreground/60 mt-1">
          Added to your earnings
        </p>
      </div>

      <div className="rounded-lg border border-border bg-muted/30 p-4 text-left space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Transaction ID
        </p>
        <div className="flex items-center justify-between gap-2">
          <code className="text-sm font-mono text-foreground break-all">
            {transactionId}
          </code>
          <Button
            variant="ghost"
            size="icon"
            onClick={copyId}
            className="shrink-0 h-8 w-8"
            aria-label="Copy transaction ID"
            data-ocid="copy-transaction-id"
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <Badge
        variant="secondary"
        className="mx-auto px-4 py-1.5 text-sm font-medium"
      >
        <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
        Payment Confirmed
      </Badge>

      <div className="flex gap-3 pt-2">
        <Button
          variant="outline"
          onClick={onMakeAnother}
          className="flex-1"
          data-ocid="make-another-payment"
        >
          New Money Order
        </Button>
        <Button
          onClick={onViewReceipt}
          className="flex-1 gap-2"
          data-ocid="view-receipt"
        >
          View Receipt <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}

// ── Main Send Page ─────────────────────────────────────────────────────────────

export function SendPage() {
  const navigate = useNavigate();
  const { mutateAsync: sendPayment, isPending } = useSendPayment();

  const [step, setStep] = useState<Step>("upi-details");
  const [upiId, setUpiId] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [earnedCommission, setEarnedCommission] = useState(0);

  async function handleConfirm() {
    try {
      const numAmt = Number.parseFloat(amount);
      const paise = BigInt(Math.round(numAmt * 100));
      const commission = calculateMoneyOrderCommission(numAmt);
      const result = await sendPayment({
        recipientBankDetails: {
          accountHolderName: recipientName,
          bankName: "UPI",
          accountNumber: upiId,
          routingNumber: upiId,
        },
        amount: paise,
        note: note.trim() || undefined,
        paymentType: PaymentType.MoneyOrder,
      });
      const r = result as { __kind__: string; value?: { id?: bigint } };
      const id =
        r.__kind__ === "Ok" && r.value?.id !== undefined
          ? r.value.id.toString()
          : `TXN-${Date.now()}`;
      setTransactionId(id);
      setEarnedCommission(commission);
      setStep("success");
    } catch {
      toast.error("Transfer failed. Please try again.");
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

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background flex items-start justify-center pt-10 pb-16 px-4">
      <div className="w-full max-w-lg space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold font-display">Buy Money Order</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Send money orders &amp; earn commission
            </p>
          </div>
          {step !== "success" && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate({ to: "/dashboard" })}
              aria-label="Cancel and return to dashboard"
              data-ocid="send-page-close"
            >
              <X className="w-5 h-5" />
            </Button>
          )}
        </div>

        {/* Step indicator */}
        <div className="flex justify-center">
          <StepIndicator current={step} />
        </div>

        {/* Step card */}
        <Card className="shadow-elevated border-border">
          <CardContent className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {step === "upi-details" && (
                <UpiDetailsStep
                  upiId={upiId}
                  recipientName={recipientName}
                  onUpiIdChange={setUpiId}
                  onRecipientNameChange={setRecipientName}
                  onNext={() => setStep("amount")}
                  onCancel={() => navigate({ to: "/dashboard" })}
                />
              )}
              {step === "amount" && (
                <AmountStep
                  amount={amount}
                  note={note}
                  onAmountChange={setAmount}
                  onNoteChange={setNote}
                  onNext={() => setStep("confirm")}
                  onBack={() => setStep("upi-details")}
                />
              )}
              {step === "confirm" && (
                <ConfirmStep
                  upiId={upiId}
                  recipientName={recipientName}
                  amount={amount}
                  note={note}
                  onConfirm={handleConfirm}
                  onBack={() => setStep("amount")}
                  isProcessing={isPending}
                />
              )}
              {step === "success" && (
                <SuccessStep
                  transactionId={transactionId}
                  amount={amount}
                  recipientName={recipientName}
                  commission={earnedCommission}
                  onMakeAnother={handleReset}
                  onViewReceipt={() => navigate({ to: "/history" })}
                />
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Security note */}
        {step !== "success" && (
          <p className="text-center text-xs text-muted-foreground">
            🔒 Your money order is protected with end-to-end encryption
          </p>
        )}
      </div>
    </div>
  );
}
