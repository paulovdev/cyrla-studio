import { RevealText } from "@/components/ui/reveal-text";

export function StudioHero() {
  return (
    <div className="relative w-full">
      <RevealText
        text="(ESTÚDIO)"
        className="absolute left-0 top-8 text-[18px] text-white font-pp uppercase leading-none max-lg:top-0"
        delay={0.5}
      />

      <RevealText
        text="A CYRLA — ESTÚDIO® desenvolve sistemas criativos para marcas que definem mercados. Nossa prática é reconhecida globalmente como líder em estratégia, design e tecnologia combinando um repertório único e excepcional para dar a equipes ousadas com grandes ideias um mundo só delas."
        indent={200}
        className="w-full text-[clamp(28px,4.2vw,62px)] text-white font-instrument font-normal leading-[90%] tracking-[-5%]"
        className2="mb-15"
        delay={0.5}
      />
    </div>
  );
}
