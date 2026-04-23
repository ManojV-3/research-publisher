import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { GraduationCap, LogIn, ShieldCheck } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const {
    isLoggedIn,
    isAdmin,
    principal,
    login,
    logout,
    setAsAdmin,
    isLoading,
  } = useAuth();
  const navigate = useNavigate();

  return (
    <div
      className="min-h-[80vh] flex items-center justify-center px-4 animate-fade-in"
      data-ocid="login.page"
    >
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-lg mb-4">
            <GraduationCap className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Research Publisher Details
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Sign in to manage publications
          </p>
        </div>

        <Card className="card-elevated">
          <CardHeader className="pb-4">
            <CardTitle className="font-display text-lg">
              {isLoggedIn ? "Account" : "Sign In"}
            </CardTitle>
            <CardDescription>
              {isLoggedIn
                ? "You are signed in via Internet Identity."
                : "Use Internet Identity to securely access the system."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoggedIn ? (
              <>
                <div className="rounded-lg bg-muted/50 p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">II</span>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Internet Identity
                      </p>
                      <p className="text-xs font-mono text-foreground truncate max-w-[200px]">
                        {principal?.slice(0, 20)}…
                      </p>
                    </div>
                  </div>
                  {isAdmin && (
                    <div className="flex items-center gap-1.5 text-xs text-primary font-semibold">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Admin access enabled
                    </div>
                  )}
                </div>

                {!isAdmin && (
                  <Button
                    variant="outline"
                    className="w-full gap-2"
                    onClick={setAsAdmin}
                    disabled={isLoading}
                    data-ocid="login.set_admin.button"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Set Myself as Admin
                  </Button>
                )}

                <div className="flex gap-2">
                  <Button
                    className="flex-1 gap-2"
                    onClick={() => navigate({ to: "/" })}
                    data-ocid="login.dashboard.button"
                  >
                    Go to Dashboard
                  </Button>
                  <Button
                    variant="outline"
                    onClick={logout}
                    disabled={isLoading}
                    data-ocid="login.logout_button"
                  >
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="rounded-lg border border-border bg-muted/20 p-4 text-sm text-muted-foreground">
                  Internet Identity provides secure, anonymous authentication
                  without passwords or personal data.
                </div>
                <Button
                  className="w-full gap-2 btn-primary"
                  size="lg"
                  onClick={login}
                  disabled={isLoading}
                  data-ocid="login.submit_button"
                >
                  <LogIn className="h-5 w-5" />
                  Login with Internet Identity
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground">
          Admin access is required to add, edit, or delete publications.
        </p>
      </div>
    </div>
  );
}
