import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  AlertCircle,
  BadgePercent,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Info,
  Link2,
  Mail,
  Pencil,
  Save,
  Share2,
  TrendingUp,
  User,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { LoadingState } from "../components/ui/LoadingSpinner";
import { useProfile, useUpsertProfile } from "../hooks/useProfile";
import { useReferralCode, useReferralStats } from "../hooks/useReferrals";
import { useCommissionStats } from "../hooks/useTransactions";
import { type TransactionBreakdown, formatDate, formatRupees } from "../types";

const SUPPORT_EMAIL = "charangoud271@gmail.com";
const TRANSACTIONS_PREVIEW = 5;

function useCopyToClipboard(timeout = 2000) {
  const [copied, setCopied] = useState(false);

  function copy(text: string) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), timeout);
      })
      .catch(() => toast.error("Failed to copy to clipboard."));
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
    { amount: 1000, commission: 41 },
  ];
  return (
    <Card className="shadow-subtle border-primary/20 bg-primary/5 flex flex-col gap-0 py-0">
      <div className="px-5 py-4 border-b border-primary/15 flex items-center gap-2">
        <BadgePercent className="w-4 h-4 text-primary" />
        <h2 className="font-display font-semibold text-sm text-foreground">
          Money Order Commission Tiers
        </h2>
        <Badge
          variant="secondary"
          className="ml-auto text-xs bg-primary/10 text-primary border-primary/20"
        >
          Custom rates
        </Badge>
      </div>
      <CardContent className="pt-4 pb-5 space-y-3">
        <p className="text-sm text-muted-foreground leading-relaxed">
          You earn a fixed commission based on the money order amount. The
          higher the order, the more you earn.
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {tiers.map(({ amount, commission }) => (
            <div
              key={amount}
              className="bg-background rounded-lg px-2 py-2.5 border border-border space-y-0.5 text-center"
            >
              <p className="text-xs text-muted-foreground">₹{amount}</p>
              <p className="font-display font-bold text-sm text-primary">
                +₹{commission}
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-start gap-2 bg-accent/10 rounded-md px-3 py-2.5 border border-accent/20">
          <Info className="w-3.5 h-3.5 text-accent-foreground mt-0.5 shrink-0" />
          <p className="text-xs text-accent-foreground/80">
            Example: ₹1,000 money order →{" "}
            <span className="font-semibold">₹41 commission</span> earned
            instantly
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function EarningsBreakdown({
  transactions,
}: {
  transactions: TransactionBreakdown[];
}) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded
    ? transactions
    : transactions.slice(0, TRANSACTIONS_PREVIEW);
  const hasMore = transactions.length > TRANSACTIONS_PREVIEW;

  if (transactions.length === 0) {
    return (
      <div className="px-5 py-8 text-center space-y-1">
        <TrendingUp className="w-8 h-8 text-muted-foreground/40 mx-auto" />
        <p className="text-sm text-muted-foreground">No transactions yet</p>
        <p className="text-xs text-muted-foreground/70">
          Your commission breakdown will appear here after your first payment.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="divide-y divide-border">
        {visible.map((tx) => (
          <div
            key={tx.transactionId.toString()}
            className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/30 transition-colors"
            data-ocid="earnings-row"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground font-mono">
                #{tx.transactionId.toString().slice(-6).padStart(6, "0")}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {formatDate(tx.timestamp)}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm text-foreground font-medium">
                {formatRupees(tx.amount)}
              </p>
              <p className="text-xs text-accent-foreground font-semibold">
                +{formatRupees(tx.commissionAmount)} earned
              </p>
            </div>
          </div>
        ))}
      </div>
      {hasMore && (
        <>
          <Separator />
          <button
            type="button"
            onClick={() => setExpanded((p) => !p)}
            className="w-full flex items-center justify-center gap-1.5 py-3 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="toggle-earnings-list"
          >
            {expanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" /> Show less
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" /> Show all{" "}
                {transactions.length} transactions
              </>
            )}
          </button>
        </>
      )}
    </div>
  );
}

function ReferralCard() {
  const { data: referralCode, isLoading: codeLoading } = useReferralCode();
  const { data: referralStats } = useReferralStats();

  const { copied: codeCopied, copy: copyCode } = useCopyToClipboard();
  const { copied: linkCopied, copy: copyLink } = useCopyToClipboard();

  const shareLink = referralCode
    ? `${window.location.origin}/register?ref=${referralCode}`
    : "";

  function handleShareNative() {
    if (navigator.share && referralCode) {
      navigator
        .share({
          title: "Join PayFlow",
          text: `Use my referral code ${referralCode} to sign up on PayFlow and start sending payments!`,
          url: shareLink,
        })
        .catch(() => {
          /* user dismissed */
        });
    } else {
      copyLink(shareLink);
    }
  }

  return (
    <Card
      className="shadow-subtle border-secondary/30 bg-secondary/5 flex flex-col gap-0 py-0"
      data-ocid="referral-section"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-secondary/20 flex items-center gap-2">
        <Users className="w-4 h-4 text-secondary-foreground" />
        <h2 className="font-display font-semibold text-sm text-foreground">
          Referral Programme
        </h2>
        <Badge
          variant="secondary"
          className="ml-auto text-xs bg-secondary/15 text-secondary-foreground border-secondary/25"
        >
          0.5% per friend payment
        </Badge>
      </div>

      <CardContent className="pt-4 pb-5 space-y-4">
        {/* Referral stats row */}
        {referralStats && (
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-background rounded-lg px-4 py-3 border border-border space-y-0.5">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">
                Friends Referred
              </p>
              <p className="font-display font-bold text-2xl text-foreground">
                {Number(referralStats.totalReferredFriends)}
              </p>
              <p className="text-xs text-muted-foreground">total invites</p>
            </div>
            <div className="bg-background rounded-lg px-4 py-3 border border-border space-y-0.5 bg-accent/8">
              <p className="text-xs text-accent-foreground/60 uppercase tracking-wide">
                Referral Earned
              </p>
              <p className="font-display font-bold text-2xl text-accent-foreground">
                {formatRupees(referralStats.totalReferralEarnings)}
              </p>
              <p className="text-xs text-accent-foreground/60">
                combined earnings
              </p>
            </div>
          </div>
        )}

        {/* Referral code */}
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
            <BadgePercent className="w-3 h-3" />
            Your Referral Code
          </p>
          <div className="flex items-center gap-2">
            <div
              className="flex-1 min-w-0 h-10 px-3 flex items-center bg-background border border-input rounded-md font-mono text-sm font-semibold text-foreground tracking-wider select-all"
              data-ocid="referral-code-display"
            >
              {codeLoading ? (
                <span className="text-muted-foreground text-xs">Loading…</span>
              ) : (
                <span>{referralCode ?? "—"}</span>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => referralCode && copyCode(referralCode)}
              disabled={!referralCode || codeLoading}
              aria-label="Copy referral code"
              data-ocid="copy-code-btn"
              className="gap-1.5 shrink-0 transition-smooth"
            >
              {codeCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent-foreground" />
                  <span className="text-accent-foreground">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Share link */}
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
            <Link2 className="w-3 h-3" />
            Share Link
          </p>
          <div className="flex items-center gap-2">
            <div
              className="flex-1 min-w-0 h-10 px-3 flex items-center bg-background border border-input rounded-md text-xs text-muted-foreground truncate select-all"
              data-ocid="referral-link-display"
            >
              {shareLink || "—"}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyLink(shareLink)}
              disabled={!shareLink}
              aria-label="Copy share link"
              data-ocid="copy-link-btn"
              className="gap-1.5 shrink-0 transition-smooth"
            >
              {linkCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent-foreground" />
                  <span className="text-accent-foreground">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShareNative}
              disabled={!shareLink}
              aria-label="Share invite link"
              data-ocid="share-link-btn"
              className="shrink-0 transition-smooth"
            >
              <Share2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* How it works hint */}
        <div className="flex items-start gap-2 bg-accent/10 rounded-md px-3 py-2.5 border border-accent/20">
          <Info className="w-3.5 h-3.5 text-accent-foreground mt-0.5 shrink-0" />
          <p className="text-xs text-accent-foreground/80 leading-relaxed">
            Share your code with friends. Every time they make a payment, you
            earn{" "}
            <span className="font-semibold">0.5% of their transaction</span>{" "}
            added to your total earnings.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export function ProfilePage() {
  const { data: profile, isLoading } = useProfile();
  const { data: stats } = useCommissionStats();
  const upsert = useUpsertProfile();

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState("");

  function startEdit() {
    setDisplayName(profile?.displayName ?? "");
    setEditing(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    try {
      await upsert.mutateAsync(displayName);
      toast.success("Profile updated successfully!");
      setEditing(false);
    } catch {
      toast.error("Failed to update profile.");
    }
  }

  if (isLoading) return <LoadingState message="Loading profile..." />;

  const avatarLetter = profile?.displayName?.charAt(0).toUpperCase();

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          Your Profile
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your account and view your earnings
        </p>
      </div>

      {/* Identity Card */}
      <Card className="shadow-elevated flex flex-col gap-0 py-0 overflow-hidden">
        <div className="bg-primary/8 px-6 py-5 flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-elevated">
            {avatarLetter ? (
              <span className="font-display font-bold text-2xl text-primary-foreground">
                {avatarLetter}
              </span>
            ) : (
              <User className="w-8 h-8 text-primary-foreground" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            {editing ? (
              <form onSubmit={handleSave} className="space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    id="displayName"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your display name"
                    required
                    minLength={2}
                    ref={(el) => el?.focus()}
                    className="h-9 px-3 bg-background border border-input rounded-md text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-smooth flex-1 min-w-0"
                    data-ocid="display-name-input"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={upsert.isPending}
                    data-ocid="save-profile-btn"
                    className="gap-1.5 shrink-0"
                  >
                    <Save className="w-3.5 h-3.5" />
                    {upsert.isPending ? "Saving…" : "Save"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditing(false)}
                    aria-label="Cancel editing"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            ) : (
              <>
                <h2 className="font-display font-bold text-xl text-foreground truncate">
                  {profile?.displayName ?? "Set your name"}
                </h2>
                <p className="text-sm text-muted-foreground">PayFlow Member</p>
              </>
            )}
          </div>
          {!editing && (
            <Button
              variant="outline"
              size="sm"
              onClick={startEdit}
              data-ocid="edit-profile-btn"
              className="gap-1.5 shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit
            </Button>
          )}
        </div>

        {/* Balance + Earnings Stats */}
        <div className="grid grid-cols-2 divide-x divide-border border-t border-border">
          <div className="px-6 py-4 space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Account Balance
            </p>
            <p className="font-display font-bold text-2xl text-foreground">
              {profile ? formatRupees(profile.balance) : "—"}
            </p>
            <p className="text-xs text-muted-foreground">Available funds</p>
          </div>
          <div className="px-6 py-4 space-y-1 bg-accent/8">
            <p className="text-xs text-accent-foreground/60 uppercase tracking-wide">
              Total Earned
            </p>
            <p className="font-display font-bold text-2xl text-accent-foreground">
              {profile ? formatRupees(profile.totalCommissionEarned) : "—"}
            </p>
            <p className="text-xs text-accent-foreground/60">
              Commission + referrals
            </p>
          </div>
        </div>
      </Card>

      {/* Referral Programme */}
      <ReferralCard />

      {/* Earnings Summary */}
      <Card className="shadow-subtle flex flex-col gap-0 py-0">
        <div className="px-5 py-4 border-b border-border flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-accent-foreground" />
          <h2 className="font-display font-semibold text-sm text-foreground">
            Earnings Summary
          </h2>
          {stats && stats.transactionCount > 0n && (
            <Badge
              variant="secondary"
              className="ml-auto text-xs bg-accent/15 text-accent-foreground border-accent/25"
            >
              {Number(stats.transactionCount)} transactions
            </Badge>
          )}
        </div>

        {/* Summary stats row */}
        {stats && (
          <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
            <div className="px-4 py-3 space-y-0.5 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">
                Total
              </p>
              <p className="font-display font-bold text-base text-accent-foreground">
                {formatRupees(stats.totalCommission)}
              </p>
            </div>
            <div className="px-4 py-3 space-y-0.5 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">
                Count
              </p>
              <p className="font-display font-bold text-base text-foreground">
                {Number(stats.transactionCount)}
              </p>
            </div>
            <div className="px-4 py-3 space-y-0.5 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">
                Avg.
              </p>
              <p className="font-display font-bold text-base text-foreground">
                {stats.transactionCount > 0n
                  ? formatRupees(stats.totalCommission / stats.transactionCount)
                  : "—"}
              </p>
            </div>
          </div>
        )}

        {/* Per-transaction list */}
        {stats ? (
          <EarningsBreakdown transactions={stats.transactions} />
        ) : (
          <div className="px-5 py-6 text-center">
            <p className="text-sm text-muted-foreground">Loading earnings…</p>
          </div>
        )}
      </Card>

      {/* Commission Info Card */}
      <CommissionInfoCard />

      {/* Contact Support */}
      <Card
        className="shadow-subtle border-destructive/20 bg-destructive/5 flex flex-col gap-0 py-0"
        data-ocid="support-section"
      >
        <div className="px-5 py-4 border-b border-destructive/15 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-destructive" />
          <h2 className="font-display font-semibold text-sm text-foreground">
            Made a wrong transaction?
          </h2>
        </div>
        <CardContent className="pt-4 pb-5 space-y-3">
          <p className="text-sm text-muted-foreground leading-relaxed">
            If you've accidentally sent money to the wrong account or entered
            incorrect bank details, contact our support team immediately. We'll
            do our best to help resolve the issue.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=Wrong Transaction - PayFlow&body=Hi PayFlow Support,%0A%0AI need assistance with a wrong transaction.%0A%0ADetails:%0A`}
              className="inline-flex items-center gap-2 bg-destructive/10 hover:bg-destructive/20 text-destructive border border-destructive/25 rounded-md px-4 py-2.5 text-sm font-medium transition-smooth"
              data-ocid="contact-support-link"
            >
              <Mail className="w-4 h-4 shrink-0" />
              {SUPPORT_EMAIL}
              <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            Please include your transaction ID and the date of the transaction
            in your message for faster resolution.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
