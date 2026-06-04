import { Metadata } from "next";
import { ContinentPage } from "@/components/continent-page";
import { getDestinationsByContinent } from "@/lib/destinations";

export const metadata: Metadata = {
  title: "Europa | O Mundo Que Vi",
  description: "Descubra os tesouros da Europa. Portugal, Espanha, Itália, França e muito mais roteiros pelo velho continente.",
};

export default function EuropaPage() {
  const destinations = getDestinationsByContinent("europa");

  return (
    <ContinentPage
      name="Europa"
      description="Conheça a história e cultura do velho continente, de castelos medievais a metrópoles modernas."
      heroImage="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1920&auto=format&fit=crop"
      destinations={destinations}
    />
  );
}
