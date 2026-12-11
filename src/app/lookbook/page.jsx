import Lookbook from "@/components/sections/Lookbook";
import PageIntro from "@/components/ui/PageIntro";

export const metadata = {
  title: "Lookbook | All Allurel",
  description: "Browse the All Allurel lookbook for saree and occasion-wear inspiration.",
};

export default function LookbookPage() {
  return (
    <main className="lookbook-page">
      <PageIntro
        eyebrow="A study in detail"
        title="The All Allurel lookbook"
        description="See the colours, craftsmanship, and silhouettes behind our latest styles."
      />
      <Lookbook />
    </main>
  );
}
