"use client";

import { useState } from "react";
import { playSound } from "@/lib/sound";
import { RevealText } from "@/components/ui/reveal-text";

const services = [
  "Identidade Visual",
  "Web Design & Dev",
  "Direção de Arte",
  "Motion / 3D",
  "Design Editorial",
];

const initialFormState = {
  name: "",
  email: "",
  service: services[0],
  message: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    playSound("open");
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData(initialFormState);
    }, 1500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-5 w-full pt-10 grid grid-cols-12 gap-5 items-start max-lg:flex max-lg:flex-col"
    >
      {/* Coluna 1: Label */}
      <div className="col-start-4 col-span-4 max-lg:w-full">
        <RevealText
          text="(CONTATO)"
          className="text-[18px] text-white font-pp uppercase leading-none"
        />
      </div>

      {/* Coluna 2: Formulário compacto */}
      <div className="col-start-8 col-span-full w-full flex flex-col gap-3 max-ds:col-start-4">
        {/* Nome + E-mail lado a lado */}
        <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
          <input
            type="text"
            required
            placeholder="Nome"
            value={formData.name}
            onFocus={() => playSound("hover")}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full h-12.5 px-5 bg-surface backdrop-blur-md rounded-[10px] text-[18px] text-white font-pp uppercase leading-none placeholder:text-white/50 outline-none transition-colors duration-300 hover:bg-surface-hover focus:bg-surface-hover"
          />

          <input
            type="email"
            required
            placeholder="E-mail"
            value={formData.email}
            onFocus={() => playSound("hover")}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full h-12.5 px-5 bg-surface backdrop-blur-md rounded-[10px] text-[18px] text-white font-pp uppercase leading-none placeholder:text-white/50 outline-none transition-colors duration-500 hover:bg-surface-hover focus:bg-surface-hover"
          />
        </div>

        {/* Serviços em chips compactos */}
        <div className="flex flex-wrap gap-2.5 py-1">
          {services.map((service) => {
            const active = formData.service === service;
            return (
              <button
                key={service}
                type="button"
                onMouseEnter={() => playSound("hover")}
                onClick={() => {
                  playSound("click");
                  setFormData({ ...formData, service });
                }}
                className={`h-12.5 px-5 rounded-[10px] text-[18px] font-pp uppercase leading-none cursor-pointer 
                  transition-all duration-500 ${
                    active
                      ? "bg-white text-black"
                      : "bg-surface text-white/75 hover:text-white hover:bg-surface-hover"
                  }`}
              >
                {service}
              </button>
            );
          })}
        </div>

        {/* Mensagem */}
        <textarea
          required
          placeholder="Conte-nos sobre o projeto..."
          rows={4}
          value={formData.message}
          onFocus={() => playSound("hover")}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full p-5 bg-surface backdrop-blur-md rounded-[10px] text-[18px] text-white font-pp uppercase leading-snug placeholder:text-white/50 outline-none resize-none transition-colors duration-300 hover:bg-surface-hover focus:bg-surface-hover"
        />

        {/* Botão Enviar alinhado à direita */}
        <div className="flex justify-end pt-1">
          <button
            type="submit"
            onMouseEnter={() => playSound("hover")}
            className={`h-12.5 px-10 rounded-[10px] text-[18px] font-pp uppercase leading-none cursor-pointer transition-all duration-300 max-sm:w-full ${
              submitted
                ? "bg-white text-black"
                : "bg-white/90 text-black hover:bg-white"
            }`}
          >
            {submitted ? "Enviado ✓" : "Enviar"}
          </button>
        </div>
      </div>
    </form>
  );
}
