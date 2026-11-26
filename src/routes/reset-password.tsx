import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "Reset password — Faria Aziz Rifa" },
    { name: "description", content: "Securely reset your Faria Aziz Rifa portfolio account password." },
    { property: "og:title", content: "Reset password — Faria Aziz Rifa" },
    { property: "og:description", content: "Recover access to your portfolio account." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ResetPassword,
});
function ResetPassword() {
  const [valid, setValid] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const recovery = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
    if (!recovery) return;
    void supabase.auth.getUser().then(({ data }) => setValid(Boolean(data.user)));
  }, []);
  async function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = z.string().min(8).max(72).safeParse(password);
    if (!parsed.success) { toast.error("Use a password between 8 and 72 characters"); return; }
    if (password !== confirm) { toast.error("Passwords do not match"); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: parsed.data });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    setDone(true);
  }
  return <main className="flex min-h-screen items-center justify-center bg-background px-5 py-12">
    <div className="w-full max-w-sm rounded-lg border border-border bg-card p-8">
      <Link to="/" className="font-display text-xl text-primary">Faria.</Link>
      <h1 className="mt-6 font-display text-3xl text-foreground">Reset password</h1>
      {done ? <><p className="my-6 text-muted-foreground">Your password has been updated.</p><Button asChild><Link to="/">Return to portfolio</Link></Button></> : valid ?
        <form onSubmit={submit} className="mt-6 space-y-4">
          <Label htmlFor="new-password">New password</Label><Input id="new-password" type="password" autoComplete="new-password" required maxLength={72} value={password} onChange={e => setPassword(e.target.value)} />
          <Label htmlFor="confirm-password">Confirm password</Label><Input id="confirm-password" type="password" autoComplete="new-password" required maxLength={72} value={confirm} onChange={e => setConfirm(e.target.value)} />
          <Button className="w-full" disabled={busy}>{busy ? "Updating…" : "Update password"}</Button>
        </form> : <><p className="my-6 text-muted-foreground">Open the reset link from your email. If it has expired, request a new one.</p><Button asChild variant="outline"><Link to="/auth">Return to sign in</Link></Button></>}
    </div>
  </main>;
}
