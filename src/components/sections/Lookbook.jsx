import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { lookbook } from "@/data/collections";

export default function Lookbook({ preview = false }) {
  const images = preview ? lookbook.slice(0, 3) : lookbook;

  return (
    <section className={`lb${preview ? " lookbook-preview" : ""}`} id="lookbook">
      <SectionHeading
        title={preview ? "A closer look" : "The latest edit"}
        lead={preview
          ? "Details, drape, and colour from our current collection."
          : "Fine zari, rich colour, and graceful silhouettes—together in one visual edit."}
      />
      <div className={`mos${preview ? " mos-preview" : ""}`}>
        {images.map((t, i) => (
          <Reveal key={t.cls} className={t.cls} delay={i * 0.08}>
            <Image className="il" src={`/images/${t.img}`} alt={t.alt} width={t.w} height={t.h} sizes="(max-width: 700px) 100vw, 600px" />
          </Reveal>
        ))}
      </div>
      {preview && <Link className="btn f section-action" href="/lookbook">View the full lookbook</Link>}
    </section>
  );
}
