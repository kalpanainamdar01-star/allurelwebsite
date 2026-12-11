import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

const questions = [
  {
    question: "What styles are available?",
    answer: (
      <>
        Our collections include sarees, dresses, and festive wear.{" "}
        <Link href="/collections">Explore the collections</Link>.
      </>
    ),
  },
  {
    question: "Do you welcome wholesale enquiries?",
    answer: (
      <>
        Yes, we welcome retail and wholesale enquiries. Share the styles and
        quantities you are interested in through our <Link href="/#enquiry">enquiry form</Link>.
      </>
    ),
  },
  {
    question: "How do I find out the price of an item?",
    answer: (
      <>
        Prices are available on request. Send us the item name and quantity you
        are interested in, and we will follow up with you.
      </>
    ),
  },
  {
    question: "Can I visit in person?",
    answer: (
      <>
        Yes. Visit our <Link href="/visit">Visit us page</Link> for location
        details, hours, and directions.
      </>
    ),
  },
];

export default function FAQ() {
  return (
    <section className="faq" id="faq">
      <SectionHeading
        title="Frequently asked questions"
        lead="Quick answers about our collections, orders, and visiting us."
      />
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary>
              <span>{question}</span>
              <span className="faq-toggle" aria-hidden="true">+</span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
