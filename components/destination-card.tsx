import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/lib/destinations";
import { MapPin, ArrowRight } from "lucide-react";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link
      href={`/destino/${destination.slug}`}
      className="group block bg-[hsl(var(--card))] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-1.5 text-white/80 text-sm mb-1">
            <MapPin className="w-4 h-4" />
            <span>{destination.country}</span>
          </div>
          <h3 className="font-serif text-2xl font-semibold text-white">
            {destination.name}
          </h3>
        </div>
      </div>
      <div className="p-5">
        <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed line-clamp-2 mb-4">
          {destination.shortDescription}
        </p>
        <div className="flex items-center text-[hsl(var(--primary))] font-medium text-sm group-hover:gap-2 transition-all">
          <span>Ver destino</span>
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
