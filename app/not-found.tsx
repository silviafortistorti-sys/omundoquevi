import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-serif text-8xl md:text-9xl font-bold text-[hsl(var(--primary))]/20 mb-4">
          404
        </h1>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] mb-4">
          Página não encontrada
        </h2>
        <p className="text-[hsl(var(--muted-foreground))] text-lg mb-8 max-w-md mx-auto">
          Parece que esta página se perdeu pelo caminho. Que tal explorar outros destinos incríveis?
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[hsl(var(--primary))] text-white rounded-full font-medium hover:bg-[hsl(var(--primary))]/90 transition-colors"
          >
            <Home className="w-5 h-5" />
            Voltar ao Início
          </Link>
          <Link
            href="/brasil"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] rounded-full font-medium hover:bg-[hsl(var(--secondary))]/80 transition-colors"
          >
            <Search className="w-5 h-5" />
            Explorar Destinos
          </Link>
        </div>
      </div>
    </div>
  );
}
