import { Metadata } from "next";
import { ContinentPage } from "@/components/continent-page";
import { getDestinationsByContinent } from "@/lib/destinations";

export const metadata: Metadata = {
  title: "Brasil | O Mundo Que Vi",
  description: "Descubra os melhores destinos do Brasil. Roteiros, dicas e experiências pelos quatro cantos do nosso país tropical.",
};

export default function BrasilPage() {
  const destinations = getDestinationsByContinent("brasil");

  return (
    <ContinentPage
      name="Brasil"
      description="Descubra as maravilhas do nosso país tropical, de praias paradisíacas a cidades históricas."
      heroImage="https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1920&auto=format&fit=crop"
      destinations={destinations}
    />
  );
}
