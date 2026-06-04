"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/lib/destinations";
import { MapPin, Utensils, Hotel, Lightbulb, ChevronLeft, X, ChevronRight, Map, Camera } from "lucide-react";

interface DestinationDetailProps {
  destination: Destination;
}

export function DestinationDetail({ destination }: DestinationDetailProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % destination.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + destination.gallery.length) % destination.gallery.length);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-end overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-7xl mx-auto">
            <Link
              href={`/${destination.continentSlug}`}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Voltar para {destination.continent}</span>
            </Link>
            <div className="flex items-center gap-2 text-white/80 mb-2">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{destination.country}</span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white text-balance">
              {destination.name}
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-[hsl(var(--foreground))] mb-6">
                  Sobre {destination.name}
                </h2>
                <p className="text-[hsl(var(--muted-foreground))] text-lg leading-relaxed">
                  {destination.description}
                </p>
              </div>

              {/* Attractions */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center">
                    <Camera className="w-5 h-5 text-[hsl(var(--primary))]" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[hsl(var(--foreground))]">
                    Principais Atrações
                  </h2>
                </div>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {destination.attractions.map((attraction, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 p-4 bg-[hsl(var(--card))] rounded-xl border border-[hsl(var(--border))]"
                    >
                      <span className="w-6 h-6 rounded-full bg-[hsl(var(--primary))] text-white text-sm flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-[hsl(var(--foreground))]">{attraction}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gastronomy */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--accent))]/10 flex items-center justify-center">
                    <Utensils className="w-5 h-5 text-[hsl(var(--accent))]" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[hsl(var(--foreground))]">
                    Gastronomia
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {destination.gastronomy.map((item, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Accommodation */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center">
                    <Hotel className="w-5 h-5 text-[hsl(var(--primary))]" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[hsl(var(--foreground))]">
                    Hospedagem
                  </h2>
                </div>
                <ul className="space-y-3">
                  {destination.accommodation.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 text-[hsl(var(--muted-foreground))]"
                    >
                      <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gallery */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--accent))]/10 flex items-center justify-center">
                    <Camera className="w-5 h-5 text-[hsl(var(--accent))]" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-[hsl(var(--foreground))]">
                    Galeria de Fotos
                  </h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {destination.gallery.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => openLightbox(index)}
                      className="relative h-40 md:h-52 rounded-xl overflow-hidden group cursor-pointer"
                    >
                      <Image
                        src={image}
                        alt={`${destination.name} - Foto ${index + 1}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Tips Card */}
              <div className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))] shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[hsl(var(--accent))] flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[hsl(var(--foreground))]">
                    Dicas de Viagem
                  </h3>
                </div>
                <ul className="space-y-4">
                  {destination.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[hsl(var(--secondary))] text-[hsl(var(--primary))] text-sm flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">
                        {tip}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Map */}
              <div className="bg-[hsl(var(--card))] rounded-2xl overflow-hidden border border-[hsl(var(--border))] shadow-sm">
                <div className="p-4 border-b border-[hsl(var(--border))]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center">
                      <Map className="w-5 h-5 text-[hsl(var(--primary))]" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[hsl(var(--foreground))]">
                      Localização
                    </h3>
                  </div>
                </div>
                <iframe
                  src={`https://www.google.com/maps?q=${destination.mapQuery}&output=embed`}
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Mapa de ${destination.name}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white transition-colors"
            aria-label="Fechar galeria"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-4 p-2 text-white/80 hover:text-white transition-colors"
            aria-label="Imagem anterior"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 p-2 text-white/80 hover:text-white transition-colors"
            aria-label="Próxima imagem"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
          <div className="relative w-full max-w-5xl h-[80vh] mx-4">
            <Image
              src={destination.gallery[currentImageIndex]}
              alt={`${destination.name} - Foto ${currentImageIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80">
            {currentImageIndex + 1} / {destination.gallery.length}
          </div>
        </div>
      )}
    </>
  );
}
