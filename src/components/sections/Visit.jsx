import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Enquiry from "@/components/sections/Enquiry";
import { site } from "@/data/site";

export default function Visit({ showEnquiry = false, showMap = true }) {
  const details = [
    ["ADDRESS", site.address],
    ["PHONE", site.phone],
    ["EMAIL", site.email],
    ["HOURS", site.hours],
  ];
  return (
    <section className={`band${showEnquiry ? " visit-with-enquiry" : ""}`} id="visit">
      <div className="in">
        <Reveal className="visit-information">
          <SectionHeading title="Visit us" lead="Drop in to see fabrics in person, or call to arrange a catalogue visit." />
          <dl>
            {details.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <br />
          <Button href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions</Button>
        </Reveal>
        {showEnquiry && <Enquiry simple />}
        {showMap && (
          <Reveal className="visit-map" delay={0.15}>
            <iframe
              className="map"
              title="Map of Bhandup, Mumbai"
              src={site.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        )}
      </div>
    </section>
  );
}
