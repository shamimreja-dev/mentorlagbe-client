import PricingCards from "@/components/PricingCards";

export const metadata = { title: "Pricing & Pro Plans" };

const faq = [
  ["Is the Pro plan a subscription?", "No. It is a one-time Stripe payment that upgrades your account to Pro instantly."],
  ["Which payment methods are supported?", "All major cards through secure Stripe Checkout. We never store your card details."],
  ["How fast does my account upgrade?", "Immediately after payment. Your plan updates automatically on the success page."],
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-linear-to-br from-primary/10 via-base-100 to-secondary/10 py-14 text-center">
        <div className="container-x">
          <span className="eyebrow">Pricing</span>
          <h1 className="section-title">Choose Your Plan</h1>
          <p className="section-sub mx-auto">Pro Tutor $15 for unlimited posts. Pro Student $10 for priority booking.</p>
        </div>
      </section>

      <section className="container-x py-14"><PricingCards /></section>

      <section className="container-x pb-20">
        <h2 className="section-title mb-8 text-center">Frequently Asked Questions</h2>
        <div className="mx-auto max-w-3xl space-y-3">
          {faq.map(([q, a], i) => (
            <div key={q} className="collapse collapse-arrow border border-base-300 bg-base-100">
              <input type="radio" name="faq" defaultChecked={i === 0} />
              <div className="collapse-title font-semibold">{q}</div>
              <div className="collapse-content text-sm opacity-75">{a}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}