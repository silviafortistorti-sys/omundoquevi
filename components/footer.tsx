import Link from "next/link";
import { Globe, Instagram, Facebook, Youtube, Mail } from "lucide-react";

const footerLinks = {
  destinos: [
    { name: "Brasil", href: "/brasil" },
    { name: "América do Sul", href: "/america-do-sul" },
    { name: "Europa", href: "/europa" },
    { name: "África", href: "/africa" },
    { name: "Ásia", href: "/asia" },
  ],
  sobre: [
    { name: "Sobre Nós", href: "/sobre" },
    { name: "Contato", href: "/contato" },
    { name: "Política de Privacidade", href: "/privacidade" },
  ],
};

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com", icon: Instagram },
  { name: "Facebook", href: "https://facebook.com", icon: Facebook },
  { name: "Youtube", href: "https://youtube.com", icon: Youtube },
  { name: "Email", href: "mailto:contato@omundoquevi.com.br", icon: Mail },
];

export function Footer() {
  return (
    <footer className="bg-[hsl(var(--foreground))] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-xl font-semibold">
                O Mundo Que Vi
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              Destinos, experiências, dicas e roteiros pelo Brasil e pelo mundo.
              Descubra lugares incríveis e planeje sua próxima aventura.
            </p>
          </div>

          {/* Destinos */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Destinos</h3>
            <ul className="space-y-3">
              {footerLinks.destinos.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sobre */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">
              Informações
            </h3>
            <ul className="space-y-3">
              {footerLinks.sobre.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">
              Redes Sociais
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[hsl(var(--primary))] flex items-center justify-center transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-center text-white/50 text-sm">
            {new Date().getFullYear()} O Mundo Que Vi. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
