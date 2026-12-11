"use client";
import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { collections } from "@/data/collections";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Enquiry({ showContactDetails = false, simple = false }) {
  const [error, setError] = useState("");
  const phoneLink = `tel:${site.phone.replace(/[^\d+]/g, "")}`;

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    if (!name || phone.replace(/\D/g, "").length < 8) {
      setError("Please enter your name and a valid phone number.");
      return;
    }
    setError("");
    const msg = `Hello ${site.name}, I am ${name} (${phone}). I am interested in: ${f.get("category")}. ${String(f.get("message") || "").trim()}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  }

  return (
    <section className={`en${showContactDetails ? " en-contact" : ""}${simple ? " en-simple" : ""}`} id="enquiry">
      {showContactDetails ? (
        <Reveal className="contact-details">
          <SectionHeading title="Contact details" lead="Reach out to us about sarees, dresses, or festive collections." />
          <dl className="contact-details-list">
            <div>
              <dt>Address</dt>
              <dd>{site.address}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd><a href={phoneLink}>{site.phone}</a></dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{site.hours}</dd>
            </div>
          </dl>
          <a className="contact-directions" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions →</a>
        </Reveal>
      ) : simple ? null : (
        <Reveal className="fm">
          <div className="ep">
            <Image className="il" src="/images/img5.jpg" alt="Festive floral styling" width={720} height={664} />
          </div>
        </Reveal>
      )}
      <Reveal delay={0.15}>
        <SectionHeading title="Send an enquiry" lead="Tell us what you are looking for. Your message opens in WhatsApp so we can reply quickly." />
        <form onSubmit={onSubmit} noValidate>
          <label>Your name<input name="name" placeholder="Enter your name" required autoComplete="name" /></label>
          <label>Phone number<input name="phone" type="tel" placeholder="Enter your phone number" required autoComplete="tel" /></label>
          <label>Interested in
            <select name="category">
              {collections.map((c) => <option key={c.title}>{c.title}</option>)}
            </select>
          </label>
          <label>Message<textarea name="message" rows={3} placeholder="Quantity, colours, delivery city" /></label>
          <button className="btn f" type="submit">Send on WhatsApp</button>
          <p className="er" role="alert">{error}</p>
        </form>
      </Reveal>
    </section>
  );
}
