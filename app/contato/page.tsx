import { Metadata } from "next";
import Image from "next/image";
import { ContactForm, ContactInfo } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contato | O Mundo Que Vi",
  description: "Entre em contato conosco. Tire dúvidas, envie sugestões ou proponha parcerias.",
};

export default function ContatoPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&auto=format&fit=crop"
          alt="Contato"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4 text-balance">
            Contato
          </h1>
          <p className="text-xl text-white/90 max-w-xl mx-auto text-pretty">
            Adoramos receber mensagens dos nossos leitores
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <span className="text-[hsl(var(--primary))] font-medium text-sm uppercase tracking-wider">
                Fale Conosco
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] mt-3 mb-6">
                Estamos aqui para ajudar
              </h2>
              <p className="text-[hsl(var(--muted-foreground))] mb-8 leading-relaxed">
                Tem dúvidas sobre algum destino? Quer sugerir um lugar para visitarmos? 
                Ou deseja propor uma parceria? Ficaremos felizes em ouvir você.
              </p>
              <ContactInfo />
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
