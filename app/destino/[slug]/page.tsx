import { Metadata } from "next";
import { notFound } from "next/navigation";
import { destinations, getDestinationBySlug } from "@/lib/destinations";
import { DestinationDetail } from "@/components/destination-detail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return destinations.map((destination) => ({
    slug: destination.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return {
      title: "Destino não encontrado | O Mundo Que Vi",
    };
  }

  return {
    title: `${destination.name}, ${destination.country} | O Mundo Que Vi`,
    description: destination.description,
    openGraph: {
      title: `${destination.name}, ${destination.country} | O Mundo Que Vi`,
      description: destination.shortDescription,
      images: [destination.image],
    },
  };
}

export default async function DestinationPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  return <DestinationDetail destination={destination} />;
}
