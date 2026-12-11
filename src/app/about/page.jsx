import About from "@/components/sections/About";
import WhyUs from "@/components/sections/WhyUs";
import Process from "@/components/sections/Process";
import PageIntro from "@/components/ui/PageIntro";

export const metadata = {
  title: "About | All Allurel",
  description: "Learn about All Allurel's apparel, quality, and design process.",
};

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="The story behind the style"
        title="About All Allurel"
        description="Discover the sarees, dresses, and festive collections we create for life's special moments."
      />
      <About />
      <WhyUs />
      <Process />
    </main>
  );
}
