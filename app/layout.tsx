import type { Metadata, Viewport } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "O Mundo Que Vi | Portal de Viagens",
  description:
    "Destinos, experiências, dicas e roteiros pelo Brasil e pelo mundo. Descubra lugares incríveis e planeje sua próxima aventura.",
  keywords: [
    "viagens",
    "turismo",
    "Brasil",
    "Europa",
    "destinos",
    "roteiros",
    "dicas de viagem",
  ],
  authors: [{ name: "O Mundo Que Vi" }],
  openGraph: {
    title: "O Mundo Que Vi | Portal de Viagens",
    description:
      "Destinos, experiências, dicas e roteiros pelo Brasil e pelo mundo.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#3d6b5a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${sourceSans.variable} bg-[hsl(45,25%,97%)]`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
