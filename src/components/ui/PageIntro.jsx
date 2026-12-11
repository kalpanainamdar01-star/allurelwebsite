import Reveal from "@/components/ui/Reveal";

export default function PageIntro({ eyebrow, title, description }) {
  return (
    <header className="subpage-title">
      <Reveal as="p" className="subpage-title-eyebrow" y={16}>{eyebrow}</Reveal>
      <Reveal as="h1" delay={0.12} y={20}>{title}</Reveal>
      <Reveal as="p" className="subpage-title-description" delay={0.24} y={16}>{description}</Reveal>
    </header>
  );
}
