import { Metadata } from "next";
import { ContinentPage } from "@/components/continent-page";
import { getDestinationsByContinent } from "@/lib/destinations";

export const metadata: Metadata = {
  title: "África | O Mundo Que Vi",
  description: "Explore os destinos africanos. Marrocos, Egito, África do Sul e aventuras pelo continente mais selvagem.",
};

export default function AfricaPage() {
  const destinations = getDestinationsByContinent("africa");

  return (
    <ContinentPage
      name="África"
      description="Aventure-se pelo continente mais selvagem, de desertos majestosos a savanas infinitas."
      heroImage="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920&auto=format&fit=crop"
      destinations={destinations}
    />
  );
}
