import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyUs } from "@/data/collections";

export default function WhyUs() {
  return (
    <section className="why">
      <SectionHeading title="Why retailers choose us" />
      <div className="grid">
        {whyUs.map((w, i) => (
          <Reveal key={w.title} delay={i * 0.1}>
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
