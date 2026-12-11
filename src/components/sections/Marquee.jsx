import { marquee } from "@/data/collections";

export default function Marquee() {
  const row = [...marquee, ...marquee, ...marquee, ...marquee];
  return (
    <div className="mq" aria-hidden="true">
      <div>
        {row.map((t, i) => (
          <span key={i}>{t} &nbsp;✦&nbsp; </span>
        ))}
      </div>
    </div>
  );
}
