import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const AuthContext = createContext<User | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const queryClient = useQueryClient();
  useEffect(() => {
    let active = true;
    let changed = false;
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      changed = true;
      setUser(session?.user ?? null);
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      void router.invalidate();
      if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
    });
    void supabase.auth.getUser().then(({ data }) => {
      if (active && !changed) setUser(data.user);
    });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, [router, queryClient]);
  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>;
}
export function AuthButton() {
  const user = useContext(AuthContext);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);
  async function signOut() {
    setBusy(true);
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    await navigate({ to: "/auth", replace: true });
  }
  if (!user) return <Button asChild variant="outline"><Link to="/auth">Sign in</Link></Button>;
  return <Button variant="outline" disabled={busy} onClick={signOut} title={user.email}>{busy ? "Signing out…" : "Sign out"}</Button>;
}
