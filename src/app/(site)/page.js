import Hero from "@/components/home/Hero";
import FeaturedTuitions from "@/components/home/FeaturedTuitions";
import PricingSection from "@/components/home/PricingSection";
import SubjectsStats from "@/components/home/SubjectsStats";
import HowItWorks from "@/components/HowItWorks";
import { generalSteps } from "@/lib/steps";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedTuitions />
      <section className="section bg-base-200">
        <div className="container-x">
          <HowItWorks steps={generalSteps} sub="From search to enrollment in four easy steps." />
        </div>
      </section>
      <SubjectsStats />
      <PricingSection />
    </>
  );
}