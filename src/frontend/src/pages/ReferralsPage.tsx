import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Check,
  Copy,
  Link as LinkIcon,
  Share2,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useReferralCode,
  useReferralStats,
  useReferrals,
} from "../hooks/useReferrals";
import { formatRupees } from "../types";

function truncatePrincipal(id: { toString: () => string }): string {
  const str = id.toString();
  if (str.length <= 16) return str;
  return `${str.slice(0, 8)}…${str.slice(-6)}`;
}

function StatCard({
  title,
  value,
  icon: Icon,
  accent,
  delay,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  accent: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="border-border">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-body">{title}</p>
              <p className="text-2xl font-display font-bold text-foreground mt-1">
                {value}
              </p>
            </div>
            <div className={`p-2.5 rounded-lg ${accent}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function ReferralsPage() {
  const { data: code, isLoading: codeLoading } = useReferralCode();
  const { data: stats, isLoading: statsLoading } = useReferralStats();
  const { data: referrals, isLoading: referralsLoading } = useReferrals();

  const [codeCopied, setCodeCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const referralLink = code ? `${window.location.origin}?ref=${code}` : "";

  const copyCode = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCodeCopied(true);
    toast.success("Referral code copied!");
    setTimeout(() => setCodeCopied(false), 2000);
  };

  const copyLink = async () => {
    if (!referralLink) return;
    await navigator.clipboard.writeText(referralLink);
    setLinkCopied(true);
    toast.success("Referral link copied!");
    setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <Share2 className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Referrals
          </h1>
        </div>
        <p className="text-muted-foreground font-body text-sm ml-12">
          Invite friends and earn{" "}
          <span className="font-semibold text-primary">0.5% commission</span> on
          every payment they make.
        </p>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatCard
          title="Friends Referred"
          value={statsLoading ? "—" : String(stats?.totalReferredFriends ?? 0)}
          icon={Users}
          accent="bg-primary/10 text-primary"
          delay={0.1}
        />
        <StatCard
          title="Referral Earnings"
          value={
            statsLoading
              ? "—"
              : formatRupees(stats?.totalReferralEarnings ?? 0n)
          }
          icon={Wallet}
          accent="bg-accent/10 text-accent-foreground"
          delay={0.2}
        />
      </div>

      {/* Referral Code Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.25 }}
      >
        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-base flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-primary" />
              Your Referral Code
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Code Copy */}
            <div className="space-y-1.5">
              <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
                Code
              </p>
              <div className="flex gap-2">
                {codeLoading ? (
                  <Skeleton className="h-10 flex-1 rounded-md" />
                ) : (
                  <Input
                    readOnly
                    value={code ?? ""}
                    className="font-mono text-sm bg-muted/50 border-input"
                    data-ocid="referral-code-input"
                  />
                )}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={copyCode}
                  disabled={codeLoading || !code}
                  aria-label="Copy referral code"
                  data-ocid="copy-code-btn"
                  className="shrink-0"
                >
                  {codeCopied ? (
                    <Check className="w-4 h-4 text-primary" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Link Copy */}
            <div className="space-y-1.5">
              <p className="text-xs text-muted-foreground font-body uppercase tracking-wide">
                Share Link
              </p>
              <div className="flex gap-2">
                {codeLoading ? (
                  <Skeleton className="h-10 flex-1 rounded-md" />
                ) : (
                  <Input
                    readOnly
                    value={referralLink}
                    className="font-mono text-xs bg-muted/50 border-input"
                    data-ocid="referral-link-input"
                  />
                )}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={copyLink}
                  disabled={codeLoading || !referralLink}
                  aria-label="Copy referral link"
                  data-ocid="copy-link-btn"
                  className="shrink-0"
                >
                  {linkCopied ? (
                    <Check className="w-4 h-4 text-primary" />
                  ) : (
                    <LinkIcon className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Info banner */}
            <div className="rounded-md bg-primary/5 border border-primary/15 px-4 py-3">
              <p className="text-xs text-muted-foreground font-body leading-relaxed">
                Share your code or link. When a friend signs up and makes a
                payment, you earn{" "}
                <span className="font-semibold text-foreground">
                  0.5% of every transaction
                </span>{" "}
                they complete — tracked separately from your own commission.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Referred Friends Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
      >
        <Card className="border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="font-display text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Referred Friends
              </CardTitle>
              {!referralsLoading && referrals && (
                <Badge variant="secondary" className="font-mono text-xs">
                  {referrals.length} friend{referrals.length !== 1 ? "s" : ""}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {referralsLoading ? (
              <div className="px-6 pb-5 space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-10 w-full rounded-md" />
                ))}
              </div>
            ) : !referrals || referrals.length === 0 ? (
              <div
                className="flex flex-col items-center gap-3 py-12 px-6 text-center"
                data-ocid="referrals-empty-state"
              >
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <Users className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-display font-medium text-foreground">
                    No referrals yet
                  </p>
                  <p className="text-sm text-muted-foreground font-body mt-1">
                    Share your code above to start earning referral commissions.
                  </p>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="text-left px-5 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Friend
                      </th>
                      <th className="text-right px-5 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Payments
                      </th>
                      <th className="text-right px-5 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Earned
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {referrals.map((friend, idx) => (
                      <motion.tr
                        key={friend.friendId.toString()}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.06 }}
                        className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                        data-ocid={`referral-row-${idx}`}
                      >
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                              <span className="text-xs font-display font-semibold text-primary">
                                F
                              </span>
                            </div>
                            <span className="font-mono text-xs text-foreground truncate max-w-[120px]">
                              {truncatePrincipal(friend.friendId)}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-right font-mono text-foreground">
                          {String(friend.totalPaymentsCount)}
                        </td>
                        <td className="px-5 py-3 text-right">
                          <span className="font-mono font-semibold text-primary">
                            {formatRupees(friend.referralEarningsGenerated)}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Earnings Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="rounded-lg bg-muted/40 border border-border px-4 py-3 text-xs text-muted-foreground font-body"
      >
        <span className="font-semibold text-foreground">Note: </span>
        Referral earnings shown here are tracked separately from your
        transaction commissions. Visit your{" "}
        <span className="text-primary font-medium">Dashboard</span> to view your
        total combined earnings.
      </motion.div>
    </div>
  );
}
