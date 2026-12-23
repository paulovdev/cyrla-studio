"use client";

import { RevealText } from "../ui/reveal-text";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import Image from "next/image";
import { playSound } from "@/lib/sound";
import { FiX } from "react-icons/fi";

const ParallaxImage = ({
  src,
  alt,
  containerRef,
  className = "",
  imgClassName = "",
  offset = 12,
}) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    container: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${offset}%`, `${offset}%`],
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y }}
        className="relative w-full h-[126%] -top-[13%] will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 1100px"
          placeholder="blur"
          className={`object-cover object-center ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
};

const menuAnim = {
  initial: { clipPath: "inset(0% 0% 0% 100%)" },
  animate: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 0.65,
      ease: [0.76, 0, 0.24, 1],
    },
  },
  exit: {
    clipPath: "inset(0% 0% 0% 100%)",
    transition: {
      duration: 0.65,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

const overlayAnim = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.76, 0, 0.24, 1],
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.65,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

export const WorkModal = ({ card, onClose }) => {
  const globalLenis = useLenis();
  const modalRef = useRef(null);

  useEffect(() => {
    if (!card) return;

    globalLenis?.stop();
    document.body.style.overflow = "hidden";

    let modalLenis;
    let rafId;

    if (modalRef.current && modalRef.current.firstElementChild) {
      modalLenis = new Lenis({
        wrapper: modalRef.current,
        content: modalRef.current.firstElementChild,
        lerp: 0.1,
        smoothWheel: true,
      });

      const raf = (time) => {
        modalLenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      modalLenis?.destroy();
      globalLenis?.start();
      document.body.style.overflow = "unset";
    };
  }, [card, globalLenis]);

  if (!card) return null;

  const details = [
    { label: "Cliente", value: card.client },
    { label: "Categoria", value: card.category },
    { label: "Ano", value: card.year },
    { label: "Créditos", value: card.credits },
  ].filter((item) => item.value);

  return (
    <>
      <motion.div
        className="fixed inset-0 bg-black/75 backdrop-blur-lg z-900 cursor-not-allowed"
        variants={overlayAnim}
        initial="initial"
        animate="animate"
        exit="exit"
        onClick={() => {
          playSound("close");
          onClose();
        }}
      />

      <motion.div
        ref={modalRef}
        data-lenis-prevent
        className="fixed right-5 top-5 p-5 rounded-[5px] w-full max-w-250 h-full z-9999 
        overflow-y-auto overflow-x-hidden max-lg:w-screen will-change-auto max-ds:max-w-225 max-lg:p-2.5 max-lg:top-0 max-lg:right-0"
        variants={menuAnim}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{
          WebkitOverflowScrolling: "touch",
          touchAction: "pan-y",
        }}
      >
        {/* Background dentro do modal */}
        <div className="sticky top-0 left-0 w-full h-0 overflow-visible -z-10 pointer-events-none">
          <div
            className="absolute -top-5 -left-5 w-[calc(100%+2.5rem)] h-screen overflow-hidden 
          max-lg:-top-2.5 max-lg:-left-2.5 max-lg:w-[calc(100%+1.25rem)]"
          >
            <Image
              width={4420}
              height={4080}
              src="/images/gradient-bg.png"
              alt="Gradient background"
              className="object-cover size-full scale-125 brightness-60"
            />
          </div>
        </div>

        <div className="relative w-full min-h-full pb-10">
          {/* Close Button */}
          <div className="fixed right-10 top-10 z-20 max-lg:top-2.5 max-lg:right-2.5">
            <button
              type="button"
              onMouseEnter={() => playSound("hover")}
              onClick={() => {
                playSound("close");
                onClose();
              }}
              aria-label="Fechar Modal"
              className="h-12.5 px-5 bg-surface backdrop-blur-md rounded-[10px] flex items-center justify-center gap-2.5 text-white 
                                cursor-pointer 
                                transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:bg-surface-hover"
            >
              <FiX size={20} />
              <span className="relative top-0.5 text-[16px] font-pp uppercase leading-none">
                Fechar
              </span>
            </button>
          </div>

          {/* Featured Image */}
          <div className="relative mb-40 flex pointer-events-none">
            <motion.figure
              initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
              animate={{
                clipPath: "inset(0% 0% 0% 0%)",
                transition: {
                  duration: 0.65,
                  delay: 0.1,
                  ease: [0.76, 0, 0.24, 1],
                },
              }}
              exit={{
                clipPath: "inset(0% 0% 100% 0%)",
                transition: {
                  duration: 0.65,
                  ease: [0.76, 0, 0.24, 1],
                },
              }}
              className="relative w-65 h-75 rounded-[10px] flex items-center justify-center overflow-hidden max-lg:w-60"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 1024px) 240px, 260px"
                placeholder="blur"
                className="object-cover"
              />
            </motion.figure>
          </div>

          <div className="bg-white/15 w-full h-px" />

          {/* Metadata */}
          <div className="mt-10 mb-10 grid grid-cols-12 max-lg:grid-cols-2 gap-5 max-lg:mb-10">
            <div className="col-span-4 ">
              <RevealText
                text={`(${card.title})`}
                className="relative text-[18px] text-white font-pp uppercase leading-none"
                exit={false}
              />
            </div>

            <div className="col-start-5 col-span-6 max-md:col-span-1">
              <RevealText
                text={`${card.tagline || "TRABALHO SELECIONADO®"}`}
                className="relative max-md:hidden text-[18px] text-white font-pp uppercase leading-none"
                exit={false}
              />
            </div>

            <div className="col-start-12">
              <RevealText
                text={`(${card.number})`}
                className="relative text-[18px]  text-white font-pp uppercase leading-none"
                exit={false}
              />
            </div>
          </div>

          {/* Main Title */}
          <div className="mb-30 max-lg:mb-30">
            <RevealText
              text={`“${card.number} - ${card.title}”`}
              className="text-[clamp(42px,6vw,92px)] text-white font-instrument tracking-[-5%] font-normal leading-none"
              className2="max-w-200"
            />
          </div>

          <div className="bg-white/15 w-full h-px" />
          {/* Details */}
          {details.length > 0 && (
            <>
              <div className="bg-white/15 w-full h-px" />

              <div className="mt-10 mb-10 w-full grid grid-cols-12 max-lg:grid-cols-1 gap-5">
                <div className="col-span-4 max-lg:col-span-full max-lg:mb-5">
                  <RevealText
                    text="DETALHES"
                    className="text-[18px] text-white font-pp uppercase leading-none"
                    exit={false}
                  />
                </div>

                <div className="col-start-5 col-span-full max-lg:col-start-1 flex flex-col gap-5">
                  {details.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-4 border-b border-white/10 pb-2"
                    >
                      <span className="text-[18px] text-white/75 font-pp uppercase leading-none">
                        {item.label}
                      </span>
                      <span className="text-[18px] text-white font-pp uppercase leading-none text-right">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Image Block 1 (Full Width - Editorial B&W com Parallax) */}
          <ParallaxImage
            src={card.image2 || card.image}
            alt={`${card.title} preview 1`}
            containerRef={modalRef}
            className="mb-10 h-[75vh] rounded-[10px] max-lg:h-[50vh] max-ds:h-[60vh]"
            imgClassName="grayscale contrast-125 brightness-90"
            offset={12}
          />

          {/* Vision */}
          <div className="mt-10 mb-30 w-full grid grid-cols-12 max-lg:grid-cols-1 gap-5">
            <div className="col-span-4 max-lg:col-span-full max-lg:mb-5">
              <RevealText
                text="VISÃO"
                className="text-[18px] text-white font-pp uppercase leading-none"
                exit={false}
              />
            </div>

            <div className="col-start-5 col-span-full max-lg:col-start-1">
              <RevealText
                text={card.description}
                className="text-[20px] text-white/75 font-instrument font-normal tracking-[-4%] leading-[100%]"
                exit={false}
              />
            </div>
          </div>

          {/* Image Block 1 (Full Width - Editorial B&W com Parallax) */}
          <ParallaxImage
            src={card.image2 || card.image}
            alt={`${card.title} preview 1`}
            containerRef={modalRef}
            className="mb-10 h-[75vh] rounded-[10px] max-lg:h-[50vh] max-ds:h-[60vh]"
            imgClassName="grayscale contrast-125 brightness-90"
            offset={12}
          />

          {/* Challenge */}
          {card.challenge && (
            <>
              <div className="mt-10 mb-30 w-full grid grid-cols-12 max-lg:grid-cols-1 gap-5">
                <div className="col-span-4 max-lg:col-span-full max-lg:mb-5">
                  <RevealText
                    text="DESAFIO"
                    className="text-[18px] text-white font-pp uppercase leading-none"
                    exit={false}
                  />
                </div>

                <div className="col-start-5 col-span-full max-lg:col-start-1">
                  <RevealText
                    text={card.challenge}
                    className="text-[20px] text-white/75 font-instrument font-normal tracking-[-4%] leading-[100%]"
                    exit={false}
                  />
                </div>
              </div>
            </>
          )}

          {/* Image Block 2 (Split Grid com Parallax) */}
          <div className="mb-10 grid grid-cols-2 max-sm:grid-cols-1 gap-2.5">
            <ParallaxImage
              src={card.image3 || card.image}
              alt={`${card.title} preview 2`}
              containerRef={modalRef}
              className="h-[75vh] rounded-[10px] max-lg:h-[50vh] max-ds:h-[60vh]"
              imgClassName="contrast-110 saturate-75"
              offset={10}
            />
            <ParallaxImage
              src={card.image4 || card.image}
              alt={`${card.title} preview 3`}
              containerRef={modalRef}
              className="h-[75vh] rounded-[10px] max-lg:h-[50vh] max-ds:h-[60vh]"
              imgClassName="sepia-[0.25] contrast-110 brightness-95"
              offset={14}
            />
          </div>

          {/* Solution */}
          {card.solution && (
            <>
              <div className="mt-10 mb-30 w-full grid grid-cols-12 max-lg:grid-cols-1 gap-5">
                <div className="col-span-4 max-lg:col-span-full max-lg:mb-5">
                  <RevealText
                    text="SOLUÇÃO"
                    className="text-[18px] text-white font-pp uppercase leading-none"
                    exit={false}
                  />
                </div>

                <div className="col-start-5 col-span-full max-lg:col-start-1">
                  <RevealText
                    text={card.solution}
                    className="text-[20px] text-white/75 font-instrument font-normal tracking-[-4%] leading-[100%]"
                    exit={false}
                  />
                </div>
              </div>
            </>
          )}

          {/* Impact Cards */}
          {card.metrics?.length > 0 && (
            <>
              <div className="bg-white/15 w-full h-px" />

              <div className="mt-10 mb-2.5 w-full flex flex-col gap-5 max-lg:grid max-lg:grid-cols-12 max-lg:gap-5">
                <div className="col-span-4 max-lg:col-span-full max-lg:mb-5">
                  <RevealText
                    text="IMPACTO"
                    className="text-[18px] text-white font-pp uppercase leading-none"
                    exit={false}
                  />
                </div>

                <div className="col-start-5 col-span-full max-lg:col-start-1 grid grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-2.5">
                  {card.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      onMouseEnter={() => playSound("hover")}
                      className="p-5 h-125 bg-surface/25 rounded-[10px] flex flex-col justify-between gap-5
                      max-lg:h-75 max-lg:last:col-span-2 max-sm:last:col-span-1"
                    >
                      <span className="text-[18px] text-white/75 font-pp uppercase leading-none">
                        {metric.label}
                      </span>
                      <span className="text-[clamp(42px,6vw,72px)] text-white font-instrument uppercase tracking-[-5%] leading-none">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Image Block 3 (Wide Banner com Parallax) */}
          <div className="relative mb-10 w-full h-[75vh] rounded-[10px] overflow-hidden flex items-center justify-center p-10 max-sm:p-5 max-lg:h-[50vh] max-ds:h-[60vh]">
            <Image
              src={card.image4 || card.image}
              alt={`${card.title} backdrop`}
              fill
              sizes="(max-width: 1024px) 100vw, 1100px"
              placeholder="blur"
              className="object-cover object-bottom blur-md brightness-50 contrast-125 scale-110"
            />
            <ParallaxImage
              src={card.image2 || card.image}
              alt={`${card.title} preview 4`}
              containerRef={modalRef}
              className="relative z-10 w-[55%] h-[70%] max-sm:w-[85%] rounded-[10px] border border-white/15"
              imgClassName="contrast-110"
              offset={10}
            />
          </div>

          {/* Services */}
          {card.services?.length > 0 && (
            <>
              <div className="mt-10 mb-30 w-full grid grid-cols-12 max-lg:grid-cols-1 gap-5">
                <div className="col-span-4 max-lg:col-span-full max-lg:mb-5">
                  <RevealText
                    text="SERVIÇOS"
                    className="text-[18px] text-white font-pp uppercase leading-none"
                    exit={false}
                  />
                </div>

                <div className="col-start-5 col-span-full max-lg:col-start-1 flex flex-col gap-2">
                  {card.services.map((service, i) => (
                    <RevealText
                      key={service}
                      text={`+ ${service}`}
                      className="text-[18px] text-white/75 font-pp uppercase leading-none"
                      delay={0.03 * i}
                      exit={false}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {/* CTA */}
          {card.link && (
            <a
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => playSound("hover")}
              onClick={() => {
                playSound("click");
                onClose();
              }}
              className="w-full h-12.5 px-5 bg-surface backdrop-blur-md rounded-[10px] flex items-center justify-center cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:bg-surface-hover"
            >
              <span className="relative top-0.5 text-[18px] text-white font-pp uppercase leading-none">
                ver projeto ao vivo
              </span>
            </a>
          )}
        </div>
      </motion.div>
    </>
  );
};
