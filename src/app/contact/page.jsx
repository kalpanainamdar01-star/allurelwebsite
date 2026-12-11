import Enquiry from "@/components/sections/Enquiry";
import PageIntro from "@/components/ui/PageIntro";

export const metadata = {
  title: "Contact | All Allurel",
  description: "Contact All Allurel about sarees, dresses, and festive wear.",
};

export default function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="We'd love to hear from you"
        title="Contact us"
        description="Questions about our sarees, dresses, or festive wear? Get in touch or send us an enquiry."
      />
      <Enquiry showContactDetails />
    </main>
  );
}
