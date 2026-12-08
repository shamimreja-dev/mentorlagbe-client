import Reveal from "../Reveal";
import PricingCards from "../PricingCards";

export default function PricingSection() {
  return (
    <section className="section bg-base-200">
      <div className="container-x">
        <div className="section-head">
          <span className="eyebrow">Pricing</span>
          <h2 className="section-title">Simple Free vs Pro Plans</h2>
          <p className="section-sub">Start free. Upgrade once with Stripe whenever you need more power.</p>
        </div>
        <Reveal><PricingCards /></Reveal>
      </div>
    </section>
  );
}