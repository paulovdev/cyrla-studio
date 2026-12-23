import { RevealText } from "@/components/ui/reveal-text";

export function StudioPhilosophy() {
  return (
    <div
      className="mb-5 w-full border-t border-white/15 pt-10 grid grid-cols-12 gap-y-5 gap-x-5 items-start
      max-lg:flex max-lg:flex-col"
    >
      <div className="col-span-3 max-lg:hidden">
        <span className="text-[32px] text-white font-instrument leading-none">
          +
        </span>
      </div>

      <div className="col-start-4 col-span-4">
        <RevealText
          text="Fundado na crença de que o bem-estar não é um destino, mas uma prática contínua de movimento, restauração e renovação."
          className="text-[20px] text-white/75 font-instrument font-normal tracking-[-4%] leading-[90%]"
          className2="max-w-125"
          delay={0.65}
        />
      </div>

      <div className="col-start-8 col-span-4">
        <RevealText
          text="Inspirada pela natureza cíclica da vida, nossa filosofia é centrada em criar espaço para desapegar, reconectar e retornar a si mesmo."
          className="text-[20px] text-white/75 font-instrument font-normal tracking-[-4%] leading-[90%]"
          className2="max-w-125"
          delay={0.75}
        />
      </div>
    </div>
  );
}
