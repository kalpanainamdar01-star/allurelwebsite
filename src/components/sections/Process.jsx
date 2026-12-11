import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/collections";

export default function Process() {
  return (
    <section className="proc">
      <SectionHeading title="From sketch to shelf" lead="Four steps, each checked by hand." />
      <div className="pr">
        {processSteps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12}>
            <span>{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
