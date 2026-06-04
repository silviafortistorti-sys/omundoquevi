import { Metadata } from "next";
import { ContinentPage } from "@/components/continent-page";
import { getDestinationsByContinent } from "@/lib/destinations";

export const metadata: Metadata = {
  title: "América do Sul | O Mundo Que Vi",
  description: "Explore os destinos mais incríveis da América do Sul. Argentina, Chile, Peru, Uruguai e muito mais.",
};

export default function AmericaDoSulPage() {
  const destinations = getDestinationsByContinent("america-do-sul");

  return (
    <ContinentPage
      name="América do Sul"
      description="Explore a diversidade do continente sul-americano, de montanhas nevadas a selvas tropicais."
      heroImage="https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1920&auto=format&fit=crop"
      destinations={destinations}
    />
  );
}
