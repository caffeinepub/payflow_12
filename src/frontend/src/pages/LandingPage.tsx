import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Gift,
  Phone,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useApplyReferralCode } from "../hooks/useReferrals";

interface LandingPageProps {
  onLogin: () => void;
  isLoading?: boolean;
}

const FEATURES = [
  {
    icon: TrendingUp,
    title: "Earn on Every Order",
    description:
      "Every money order you send earns you a fixed commission — from ₹9 on a ₹100 order to ₹41 on a ₹1000 order.",
  },
  {
    icon: Gift,
    title: "Newbie Rewards",
    description:
      "Complete onboarding tasks and unlock bonus points, commission boosts, and balance credits.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Transfers",
    description:
      "Bank-grade encryption on every transaction. Your money and data are always protected.",
  },
  {
    icon: Phone,
    title: "Mobile First",
    description:
      "Access your payments, history, and earnings from any device, anywhere.",
  },
];

export function LandingPage({ onLogin, isLoading }: LandingPageProps) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const applyReferralCode = useApplyReferralCode();

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    if (referralCode.trim()) {
      applyReferralCode.mutate(referralCode.trim());
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-subtle px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-subtle">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground tracking-tight">
              PayFlow
            </span>
          </div>
          <Button
            onClick={onLogin}
            disabled={isLoading}
            data-ocid="header-login-btn"
          >
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-6 py-20 bg-background">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent-foreground text-sm font-medium px-3 py-1.5 rounded-full">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Earn ₹9–₹41 commission per money order</span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground leading-tight tracking-tight">
              Money orders that{" "}
              <span className="text-primary">pay you back</span>
            </h1>
            <p className="text-lg text-muted-foreground font-body leading-relaxed">
              Buy money orders via UPI and earn commission on every transaction.
              Complete onboarding tasks to unlock exclusive rewards.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                onClick={onLogin}
                disabled={isLoading}
                className="gap-2 shadow-elevated"
                data-ocid="hero-cta-btn"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  document
                    .getElementById("features")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="learn-more-btn"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Login Card */}
          <Card className="shadow-elevated">
            <CardContent className="pt-6 space-y-5">
              <div>
                <h2 className="font-display font-semibold text-xl text-foreground">
                  Create your account
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Enter your mobile number to get started
                </p>
              </div>
              <form onSubmit={handlePhoneSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-foreground font-body"
                  >
                    Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <div className="flex items-center px-3 bg-muted border border-border rounded-md text-sm text-muted-foreground font-mono shrink-0">
                      +91
                    </div>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      value={phoneNumber}
                      onChange={(e) =>
                        setPhoneNumber(e.target.value.replace(/\D/g, ""))
                      }
                      placeholder="98765 43210"
                      className="flex-1 h-9 px-3 bg-background border border-input rounded-md text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                      data-ocid="phone-input"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="referral"
                    className="text-sm font-medium text-foreground font-body"
                  >
                    Referral Code{" "}
                    <span className="text-muted-foreground font-normal">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="referral"
                    type="text"
                    value={referralCode}
                    onChange={(e) =>
                      setReferralCode(e.target.value.toUpperCase())
                    }
                    placeholder="e.g. PAY-ABC123"
                    className="w-full h-9 px-3 bg-background border border-input rounded-md text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                    data-ocid="referral-code-input"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full gap-2 shadow-elevated"
                  disabled={isLoading}
                  data-ocid="phone-submit-btn"
                >
                  Continue with Internet Identity
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
              <div className="flex items-center gap-2 pt-1">
                <ShieldCheck className="w-4 h-4 text-muted-foreground shrink-0" />
                <p className="text-xs text-muted-foreground">
                  Secured by Internet Identity — no passwords needed
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Commission Highlight */}
      <section className="bg-primary px-6 py-12">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <h2 className="font-display font-bold text-2xl text-primary-foreground">
            Commission on every money order
          </h2>
          <p className="text-primary-foreground/80 text-lg font-body">
            Buy a ₹1,000 money order → earn{" "}
            <span className="font-bold text-accent">₹41</span> instantly
          </p>
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/20 px-4 py-2 rounded-full">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="font-display font-semibold text-primary-foreground">
              Custom tiers: ₹9 to ₹41 per order
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-muted/30 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl text-foreground">
              Everything you need
            </h2>
            <p className="text-muted-foreground mt-2">
              Built for individuals who want their money to work for them
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f) => (
              <Card key={f.title} className="shadow-subtle">
                <CardContent className="pt-6 space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <f.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-foreground">
                    {f.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-background px-6 py-14">
        <div className="max-w-xl mx-auto text-center space-y-5">
          <h2 className="font-display font-bold text-2xl text-foreground">
            Ready to start earning?
          </h2>
          <p className="text-muted-foreground">
            Join thousands of users already earning commissions on their
            payments.
          </p>
          <Button
            size="lg"
            onClick={onLogin}
            disabled={isLoading}
            className="gap-2 shadow-elevated"
            data-ocid="footer-cta-btn"
          >
            Start for Free <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            © {new Date().getFullYear()} PayFlow. All rights reserved.
          </span>
          <span>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
