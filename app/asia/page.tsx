import { Metadata } from "next";
import { ContinentPage } from "@/components/continent-page";
import { getDestinationsByContinent } from "@/lib/destinations";

export const metadata: Metadata = {
  title: "Ásia | O Mundo Que Vi",
  description: "Mergulhe nas tradições milenares da Ásia. Japão, Tailândia, China, Indonésia e muito mais.",
};

export default function AsiaPage() {
  const destinations = getDestinationsByContinent("asia");

  return (
    <ContinentPage
      name="Ásia"
      description="Mergulhe nas tradições milenares do Oriente, de templos ancestrais a metrópoles futuristas."
      heroImage="https://images.unsplash.com/photo-1480796927426-f609979314bd?w=1920&auto=format&fit=crop"
      destinations={destinations}
    />
  );
}
