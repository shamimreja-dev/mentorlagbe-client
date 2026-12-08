"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";
import PageLoader from "@/components/PageLoader";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { dashboardPath } from "@/lib/utils";

function Success() {
  const sid = useSearchParams().get("session_id");
  const { user, loading, refetch } = useAuth();
  const [state, setState] = useState("loading");
  const [payment, setPayment] = useState(null);
  const ran = useRef(false);

  useEffect(() => {
    if (loading || ran.current) return;
    if (!user || !sid) return setState("error");
    ran.current = true;

    api(`/api/payments/verify?session_id=${sid}`, { auth: true })
      .then((r) => {
        setPayment(r.payment);
        setState("ok");
        refetch(); // refresh plan in navbar/dashboard
        toast.success("Payment successful! You are now Pro 🎉");
      })
      .catch((e) => {
        setState("error");
        toast.error(e.message);
      });
  }, [loading, user, sid, refetch]);

  if (state === "loading") return <PageLoader />;

  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-16">
      <div className="w-full max-w-md rounded-3xl border border-base-300 bg-base-100 p-8 text-center shadow-xl">
        {state === "ok" ? (
          <>
            <FiCheckCircle className="mx-auto text-6xl text-success" />
            <h1 className="mt-4 text-2xl font-extrabold">Payment Successful</h1>
            <p className="mt-2 text-sm opacity-70">Your account has been upgraded to the Pro plan.</p>
            <div className="mt-6 space-y-2 rounded-2xl bg-base-200 p-4 text-left text-sm">
              <p className="flex justify-between"><span className="opacity-60">Plan</span><b>{payment?.planName}</b></p>
              <p className="flex justify-between"><span className="opacity-60">Amount</span><b>${payment?.amount} {payment?.currency?.toUpperCase()}</b></p>
              <p className="flex justify-between gap-4"><span className="opacity-60">Transaction</span><b className="truncate">{payment?.transactionId}</b></p>
            </div>
            <Link href={dashboardPath(user?.role)} className="btn btn-primary mt-6 w-full rounded-full">Go to Dashboard</Link>
          </>
        ) : (
          <>
            <FiAlertCircle className="mx-auto text-6xl text-error" />
            <h1 className="mt-4 text-2xl font-extrabold">Could not verify payment</h1>
            <p className="mt-2 text-sm opacity-70">If money was deducted, your plan will update shortly via webhook.</p>
            <Link href="/pricing" className="btn btn-primary mt-6 w-full rounded-full">Back to Pricing</Link>
          </>
        )}
      </div>
    </section>
  );
}

export default function PaymentSuccessPage() {
  return <Suspense fallback={<PageLoader />}><Success /></Suspense>;
}