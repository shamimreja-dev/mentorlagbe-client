import Link from "next/link";
import { FiXCircle } from "react-icons/fi";

export const metadata = { title: "Payment Cancelled" };

export default function PaymentCancelPage() {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-16">
      <div className="w-full max-w-md rounded-3xl border border-base-300 bg-base-100 p-8 text-center shadow-xl">
        <FiXCircle className="mx-auto text-6xl text-warning" />
        <h1 className="mt-4 text-2xl font-extrabold">Payment Cancelled</h1>
        <p className="mt-2 text-sm opacity-70">No money was charged. You can upgrade anytime.</p>
        <div className="mt-6 flex flex-col gap-3">
          <Link href="/pricing" className="btn btn-primary rounded-full">Try Again</Link>
          <Link href="/" className="btn btn-ghost rounded-full">Back to Home</Link>
        </div>
      </div>
    </section>
  );
}