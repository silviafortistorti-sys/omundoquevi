"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, MapPin, Phone, Send, CheckCircle } from "lucide-react";

export function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simula envio do formulário
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (isSubmitted) {
    return (
      <div className="bg-[hsl(var(--card))] rounded-2xl p-8 border border-[hsl(var(--border))] text-center">
        <div className="w-16 h-16 rounded-full bg-[hsl(var(--primary))]/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-[hsl(var(--primary))]" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-[hsl(var(--foreground))] mb-3">
          Mensagem Enviada!
        </h3>
        <p className="text-[hsl(var(--muted-foreground))] mb-6">
          Obrigado por entrar em contato. Responderemos em breve.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="px-6 py-3 bg-[hsl(var(--primary))] text-white rounded-full font-medium hover:bg-[hsl(var(--primary))]/90 transition-colors"
        >
          Enviar nova mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[hsl(var(--card))] rounded-2xl p-8 border border-[hsl(var(--border))]">
      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[hsl(var(--foreground))] mb-2">
            Nome completo
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formState.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-shadow"
            placeholder="Seu nome"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[hsl(var(--foreground))] mb-2">
            E-mail
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formState.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-shadow"
            placeholder="seu@email.com"
          />
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="subject" className="block text-sm font-medium text-[hsl(var(--foreground))] mb-2">
          Assunto
        </label>
        <select
          id="subject"
          name="subject"
          value={formState.subject}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-shadow"
        >
          <option value="">Selecione um assunto</option>
          <option value="duvida">Dúvida sobre destino</option>
          <option value="parceria">Parceria</option>
          <option value="sugestao">Sugestão de conteúdo</option>
          <option value="outro">Outro assunto</option>
        </select>
      </div>

      <div className="mb-6">
        <label htmlFor="message" className="block text-sm font-medium text-[hsl(var(--foreground))] mb-2">
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          value={formState.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-shadow resize-none"
          placeholder="Escreva sua mensagem aqui..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[hsl(var(--primary))] text-white rounded-xl font-medium hover:bg-[hsl(var(--primary))]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Enviar Mensagem
          </>
        )}
      </button>
    </form>
  );
}

export function ContactInfo() {
  const contactItems = [
    {
      icon: Mail,
      title: "E-mail",
      content: "contato@omundoquevi.com.br",
      href: "mailto:contato@omundoquevi.com.br",
    },
    {
      icon: Phone,
      title: "Telefone",
      content: "+55 (11) 99999-9999",
      href: "tel:+5511999999999",
    },
    {
      icon: MapPin,
      title: "Localização",
      content: "São Paulo, Brasil",
      href: null,
    },
  ];

  return (
    <div className="space-y-6">
      {contactItems.map((item, index) => (
        <div key={index} className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[hsl(var(--primary))]/10 flex items-center justify-center shrink-0">
            <item.icon className="w-6 h-6 text-[hsl(var(--primary))]" />
          </div>
          <div>
            <h3 className="font-medium text-[hsl(var(--foreground))] mb-1">
              {item.title}
            </h3>
            {item.href ? (
              <a
                href={item.href}
                className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors"
              >
                {item.content}
              </a>
            ) : (
              <p className="text-[hsl(var(--muted-foreground))]">{item.content}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
