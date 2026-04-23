import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookMarked,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  PlusCircle,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

const NAV_LINKS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/add", label: "Add Data", icon: PlusCircle },
  { to: "/view", label: "View Publications", icon: Search },
];

function NavLink({
  to,
  label,
  icon: Icon,
  active,
  onClick,
}: {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      data-ocid={`nav.${label.toLowerCase().replace(/\s/g, "_")}.link`}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth",
        active
          ? "bg-primary/10 text-primary font-semibold"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {label}
    </Link>
  );
}

export function Navbar() {
  const { isLoggedIn, isAdmin, principal, login, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  return (
    <header
      className="sticky top-0 z-50 w-full bg-card border-b border-border shadow-sm"
      data-ocid="navbar"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            data-ocid="nav.brand.link"
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary shadow-md group-hover:scale-105 transition-smooth">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold font-display text-foreground leading-tight">
                Research Publisher
              </p>
              <p className="text-xs text-muted-foreground leading-tight">
                Details
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 flex-1 max-w-sm">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} {...link} active={pathname === link.to} />
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2 ml-auto">
            {isAdmin && (
              <span className="hidden sm:flex items-center gap-1 text-xs text-primary font-semibold bg-primary/10 px-2 py-1 rounded-full">
                <ShieldCheck className="h-3 w-3" />
                Admin
              </span>
            )}
            {isLoggedIn ? (
              <div className="hidden md:flex items-center gap-2">
                {principal && (
                  <span className="text-xs text-muted-foreground font-mono truncate max-w-[120px]">
                    {principal.slice(0, 10)}…
                  </span>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  data-ocid="nav.logout_button"
                  className="gap-1.5"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={login}
                data-ocid="nav.login_button"
                className="hidden md:flex gap-1.5"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Button>
            )}

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  data-ocid="nav.mobile_menu.toggle"
                  aria-label="Open menu"
                >
                  {mobileOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 pt-10">
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <BookMarked className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="font-bold font-display text-sm">
                    Research Publisher Details
                  </span>
                </div>
                <nav className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      {...link}
                      active={pathname === link.to}
                      onClick={() => setMobileOpen(false)}
                    />
                  ))}
                </nav>
                <div className="mt-6 pt-4 border-t border-border">
                  {isLoggedIn ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        logout();
                        setMobileOpen(false);
                      }}
                      data-ocid="nav.mobile.logout_button"
                      className="w-full gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => {
                        login();
                        setMobileOpen(false);
                      }}
                      data-ocid="nav.mobile.login_button"
                      className="w-full gap-2"
                    >
                      <LogIn className="h-4 w-4" />
                      Login with Internet Identity
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
