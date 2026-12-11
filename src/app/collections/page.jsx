import Collections from "@/components/sections/Collections";
import PageIntro from "@/components/ui/PageIntro";

export const metadata = {
  title: "Collections | All Allurel",
  description: "Explore sarees, dresses, and festive wear from All Allurel.",
};

export default function CollectionsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Find your style"
        title="Explore the collections"
        description="Browse our complete range of sarees, dresses, and festive wear."
      />
      <Collections />
    </main>
  );
}
