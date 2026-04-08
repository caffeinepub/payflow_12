import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Gift,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  SendHorizontal,
  Share2,
  User,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useProfile } from "../hooks/useProfile";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/send", label: "Send Money", icon: SendHorizontal },
  { to: "/history", label: "History", icon: History },
  { to: "/rewards", label: "Rewards", icon: Gift },
  { to: "/referrals", label: "Referrals", icon: Share2 },
  { to: "/profile", label: "Profile", icon: User },
] as const;

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { logout } = useAuth();
  const { data: profile } = useProfile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border shadow-subtle shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Zap className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-foreground tracking-tight">
            PayFlow
          </span>
        </div>

        {/* Commission Badge */}
        <div className="mx-4 mt-4 px-3 py-2 rounded-md bg-accent/10 border border-accent/20">
          <p className="text-xs text-muted-foreground font-body">
            Money Order Commissions
          </p>
          <p className="text-sm font-display font-semibold text-accent-foreground">
            ₹9 – ₹41 per order
          </p>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 py-4 space-y-1" data-ocid="sidebar-nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const isActive =
              currentPath === to || currentPath.startsWith(`${to}/`);
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-body transition-smooth ${isActive ? "bg-primary text-primary-foreground font-medium" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                data-ocid={`nav-${label.toLowerCase().replace(" ", "-")}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-border">
          {profile && (
            <div className="flex items-center gap-3 px-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <span className="text-xs font-display font-semibold text-primary">
                  {profile.displayName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {profile.displayName}
                </p>
                <p className="text-xs text-muted-foreground">Account</p>
              </div>
            </div>
          )}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={logout}
            className="w-full justify-start text-muted-foreground"
            data-ocid="logout-btn"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-card border-b border-border shadow-subtle shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold text-base text-foreground">
              PayFlow
            </span>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            data-ocid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </header>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute inset-x-0 top-[52px] z-50 bg-card border-b border-border shadow-elevated">
            <nav className="px-3 py-2 space-y-1">
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
                const isActive = currentPath === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-body transition-smooth ${isActive ? "bg-primary text-primary-foreground font-medium" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </Link>
                );
              })}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={logout}
                className="w-full justify-start text-muted-foreground"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </Button>
            </nav>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-background">{children}</main>

        {/* Mobile Bottom Nav */}
        <nav
          className="md:hidden flex border-t border-border bg-card shrink-0"
          data-ocid="mobile-bottom-nav"
        >
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const isActive = currentPath === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex-1 flex flex-col items-center gap-1 py-2.5 text-xs transition-smooth ${isActive ? "text-primary font-medium" : "text-muted-foreground"}`}
                data-ocid={`mobile-nav-${label.toLowerCase().replace(" ", "-")}`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                <span className="truncate max-w-[60px] text-center">
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
