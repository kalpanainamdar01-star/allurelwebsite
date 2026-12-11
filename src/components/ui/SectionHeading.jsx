import Reveal from "./Reveal";

export default function SectionHeading({ title, lead }) {
  return (
    <div className="section-heading">
      <Reveal as="h2">{title}</Reveal>
      {lead && <Reveal as="p" className="lead" delay={0.1}>{lead}</Reveal>}
    </div>
  );
}
