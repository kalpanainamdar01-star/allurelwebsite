import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import SectionHeading from "@/components/ui/SectionHeading";
import Image from "next/image";
import { collections, stats } from "@/data/collections";
import { site } from "@/data/site";

const featuredStyles = [
  collections[0].images[0],
  collections[1].images[0],
  collections[2].images[0],
];

export default function About() {
  return (
    <section id="about" className="about">
      <Reveal className="about-copy">
        <SectionHeading
          title="Designed for every way you celebrate"
          lead="Sarees, dresses, and festive styles with a balance of traditional detail and modern wearability."
        />
        <Reveal as="p" className="about-intro" delay={0.2} y={18}>
          {site.legalName} brings together classic saree drapes, contemporary dresses, and richly detailed festive wear.
          From an understated cream saree to embroidered occasion sets, our collections give boutiques a considered
          choice for celebrations and everyday occasions.
        </Reveal>
        <div className="about-categories">
          {collections.map((collection, index) => (
            <Reveal as="article" key={collection.title} delay={0.3 + index * 0.12} y={18}>
              <h3>{collection.title}</h3>
              <p>{collection.text}</p>
            </Reveal>
          ))}
        </div>
      </Reveal>
      <Reveal className="about-gallery" delay={0.1} role="group" aria-label="Saree, dress, and festive collection photos">
        <figure className="about-gallery-main">
          <Image className="about-photo" src={featuredStyles[0].img} alt={featuredStyles[0].alt} width={600} height={800} sizes="(max-width: 800px) 90vw, 35vw" />
        </figure>
        <div className="about-gallery-side">
          {featuredStyles.slice(1).map((style) => (
            <figure key={style.img}>
              <Image className="about-photo" src={style.img} alt={style.alt} width={600} height={800} sizes="(max-width: 800px) 44vw, 18vw" />
            </figure>
          ))}
        </div>
        <p className="about-gallery-caption">Tradition, styled for today</p>
      </Reveal>
      <Reveal className="st" delay={0.2}>
        {stats.map((s) => (
          <div key={s.label}>
            <Counter to={s.to} />
            {s.label}
          </div>
        ))}
      </Reveal>
    </section>
  );
}
