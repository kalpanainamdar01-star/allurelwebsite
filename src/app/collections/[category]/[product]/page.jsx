import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionHeading from "@/components/ui/SectionHeading";
import { collections, slugify } from "@/data/collections";

export function generateStaticParams() {
  return collections.flatMap((collection) =>
    collection.images.map((image) => ({
      category: slugify(collection.title),
      product: slugify(image.title),
    })),
  );
}

export default function ProductPage({ params }) {
  const collection = collections.find((item) => slugify(item.title) === params.category);
  const product = collection?.images.find((item) => slugify(item.title) === params.product);

  if (!collection || !product) notFound();

  const relatedProducts = collection.images.filter((item) => item.img !== product.img);

  return (
    <main className="product-page">
      <div className="product-breadcrumbs" role="navigation" aria-label="Breadcrumb">
        <Link href="/#collections">Our collections</Link>
        <span aria-hidden="true">/</span>
        <Link href="/#collections">{collection.title}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.title}</span>
      </div>
      <section className="product-page-main">
        <div className="product-page-image">
          <Image
            src={product.img}
            alt={product.alt}
            fill
            sizes="(max-width: 760px) 90vw, 48vw"
            priority
          />
        </div>
        <div className="product-information">
          <p className="product-category">{collection.title}</p>
          <h1>{product.title}</h1>
          <p className="product-description">{product.description}</p>
          <div className="product-price-block">
            <span>Price</span>
            <strong>{product.price}</strong>
          </div>
          <p className="product-enquiry-note">Ask us about available colours, sizes and wholesale pricing.</p>
          <Link className="btn f product-enquiry-link" href="/#enquiry">
            Enquire about this piece
          </Link>
          <Link className="product-back-link" href="/#collections">
            Back to all collections
          </Link>
        </div>
      </section>
      {relatedProducts.length > 0 && (
        <section className="product-related-section">
          <SectionHeading title={`More ${collection.title}`} lead="Explore more styles from this collection." />
          <div className="collection-grid">
            {relatedProducts.map((relatedProduct) => (
              <article className="c collection-card" key={relatedProduct.img}>
                <Link
                  className="collection-image-trigger"
                  href={`/collections/${slugify(collection.title)}/${slugify(relatedProduct.title)}`}
                  aria-label={`View details for ${relatedProduct.title}`}
                >
                  <span className="sw">
                    <Image
                      className="il"
                      src={relatedProduct.img}
                      alt={relatedProduct.alt}
                      width={600}
                      height={800}
                      sizes="(max-width: 560px) 90vw, (max-width: 900px) 44vw, 280px"
                    />
                  </span>
                </Link>
                <h3>{relatedProduct.title}</h3>
                <p className="collection-card-price">{relatedProduct.price}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
