"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { collections, slugify } from "@/data/collections";

export default function Collections({ preview = false }) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const activeCollection = activeIndex === -1 ? null : collections[activeIndex];
  const allProducts = activeCollection
    ? activeCollection.images.map((image) => ({ collection: activeCollection, image }))
    : collections.flatMap((collection) =>
        collection.images.map((image) => ({ collection, image })),
      );
  const visibleProducts = activeCollection
    ? allProducts
    : preview
      ? collections.map((collection) => ({ collection, image: collection.images[0] }))
      : allProducts;
  const expandedSarees = activeCollection?.title === "Sarees";

  return (
    <section id="collections">
      <div className="collection-heading">
        <SectionHeading
          title={preview ? "Discover our collections" : "Browse every style"}
          lead={preview
            ? "A first look at sarees, contemporary dresses, and festive wear."
            : "Explore the complete range and filter by the style you are looking for."}
        />
      </div>
      {!preview && (
        <Reveal className="collection-tabs" delay={0.15} y={20} aria-label="Choose a collection">
          <button
            className="collection-tab"
            type="button"
            aria-pressed={activeIndex === -1}
            onClick={() => setActiveIndex(-1)}
          >
            All styles
          </button>
          {collections.map((collection, index) => (
            <button
              key={collection.title}
              className="collection-tab"
              type="button"
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            >
              {collection.title}
            </button>
          ))}
        </Reveal>
      )}
      <div className={`collection-grid${preview ? " collection-grid-preview" : ""}${expandedSarees ? " collection-grid-sarees-expanded" : ""}`}>
        {visibleProducts.map(({ collection, image }, index) => (
          <Reveal as="article" className="c collection-card" key={image.img} delay={index * 0.08} y={24}>
            <Link
              className="collection-image-trigger"
              href={`/collections/${slugify(collection.title)}/${slugify(image.title)}`}
              aria-label={`View details for ${image.title}`}
            >
              <span className="sw">
                <Image className="il" src={image.img} alt={image.alt} width={600} height={800} sizes="(max-width: 560px) 90vw, (max-width: 900px) 44vw, 280px" />
              </span>
            </Link>
            <p className="collection-card-category">{collection.title}</p>
            <h3>{image.title}</h3>
            <p className="collection-card-price">{image.price}</p>
          </Reveal>
        ))}
      </div>
      {preview && <Link className="btn f section-action" href="/collections">Explore all styles</Link>}
    </section>
  );
}
