"use client";
import { useState } from "react";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";

export default function GoogleButton({ label = "Continue with Google" }) {
  const [busy, setBusy] = useState(false);

  const signIn = async () => {
    try {
      setBusy(true);
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/dashboard`,
      });
    } catch (e) {
      toast.error("Google sign in failed");
      setBusy(false);
    }
  };

  return (
    <>
      <button type="button" onClick={signIn} disabled={busy} className="btn btn-outline w-full rounded-full">
        {busy ? <span className="loading loading-spinner loading-sm" /> : <><FcGoogle size={20} /> {label}</>}
      </button>
      <div className="divider my-4 text-xs opacity-60">OR</div>
    </>
  );
}