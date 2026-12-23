"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HiSpeakerWave, HiSpeakerXMark } from "react-icons/hi2";
import { isSoundEnabled, setSoundEnabled, playSound } from "@/lib/sound";
import { RevealText } from "../ui/reveal-text";
import { Chair } from "../ui/chair";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { name: "INÍCIO", value: "index", href: "/" },
  { name: "TRABALHOS", value: "works", href: "/works" },
  { name: "ESTÚDIO", value: "studio", href: "/studio" },
  { name: "CONTATO", value: "contact", href: "/contact" },
];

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

export function Nav() {
  const pathname = usePathname();
  const [time, setTime] = useState("02:10:18");
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundEnabled, setSoundState] = useState(true);

  // Active otimista: muda na hora do clique
  const [activeValue, setActiveValue] = useState(() => {
    const found = navItems.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
    );
    return found ? found.value : "index";
  });

  // Pílula de hover (nunca desmonta)
  const [hoverStyle, setHoverStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const navRef = useRef(null);
  const itemRefs = useRef({});

  // Sincroniza quando a rota mudar por fora (botão voltar do navegador, etc.)
  useEffect(() => {
    const found = navItems.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
    );
    if (found) setActiveValue(found.value);
  }, [pathname]);

  useEffect(() => {
    setSoundState(isSoundEnabled());
  }, []);

  const toggleSound = () => {
    setSoundState((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      if (next) playSound("click", true);
      return next;
    });
  };

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const amsterdamTime = now.toLocaleTimeString("pt-BR", {
        timeZone: "Europe/Amsterdam",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setTime(amsterdamTime);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  const movePillTo = (el) => {
    if (!el) return;
    setHoverStyle({
      left: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
    });
  };

  // Posiciona a pílula no item ativo sempre que activeValue mudar
  useEffect(() => {
    const activeEl = itemRefs.current[activeValue];
    if (activeEl) movePillTo(activeEl);
  }, [activeValue]);

  const handleMouseEnter = (e) => {
    playSound("hover");
    movePillTo(e.currentTarget);
  };

  const handleMouseLeave = () => {
    // Em vez de esconder (opacity: 0), volta suavemente pro item ativo!
    const activeEl = itemRefs.current[activeValue];
    if (activeEl) movePillTo(activeEl);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 w-full px-5 py-2.5 grid grid-cols-12 items-center z-100 
      max-lg:px-2.5 max-lg:py-4 max-lg:flex max-lg:justify-between"
      >
        {/* Logo / Volta para Home */}
        <div className="col-span-2 flex items-center">
          <Link
            href="/"
            onMouseEnter={() => playSound("hover")}
            onClick={() => {
              playSound("click");
              setActiveValue("index");
            }}
            className="relative flex items-end cursor-pointer select-none transition-opacity duration-300 hover:opacity-80"
          >
            <Chair />
          </Link>
        </div>

        {/* Relógio */}
        <div className="col-start-4 flex items-center justify-between max-ds:hidden">
          <div
            suppressHydrationWarning
            className="text-[18px] text-white font-pp uppercase leading-none tabular-nums whitespace-nowrap"
          >
            ({time})
          </div>
        </div>

        <nav
          ref={navRef}
          onMouseLeave={handleMouseLeave}
          className="relative col-start-8 flex items-center gap-2 max-ds:col-start-4 max-lg:hidden"
        >
          {/* Pílula ÚNICA: acompanha o hover e volta pro ativo ao sair */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              x: hoverStyle.left,
              width: hoverStyle.width,
              opacity: hoverStyle.opacity,
            }}
            transition={{
              x: { type: "spring", stiffness: 450, damping: 38 },
              width: { type: "spring", stiffness: 450, damping: 38 },
              opacity: { duration: 0.2 },
            }}
            className="absolute left-0 top-0 h-12.5 bg-surface backdrop-blur-md rounded-[10px] pointer-events-none z-0"
          />

          {navItems.map((item) => {
            const isActive = activeValue === item.value;

            return (
              <Link
                key={item.value}
                ref={(el) => (itemRefs.current[item.value] = el)}
                href={item.href}
                onMouseEnter={handleMouseEnter}
                onClick={() => {
                  playSound("click");
                  setActiveValue(item.value);
                }}
                className={`relative z-10 h-12.5 px-5 flex items-center justify-center cursor-pointer 
                  transition-colors duration-300 select-none whitespace-nowrap rounded-[10px] ${
                    isActive ? "text-white" : "text-white/75 hover:text-white"
                  }`}
              >
                <p className="relative z-10 text-[18px] font-pp uppercase leading-none">
                  {item.name}
                </p>
              </Link>
            );
          })}
        </nav>

        {/* Botão de Som */}
        <div className="col-start-12 justify-self-end flex items-center max-lg:hidden">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Desativar som" : "Ativar som"}
            className="h-12.5 px-4 bg-surface backdrop-blur-md rounded-[10px] flex items-center justify-center gap-2 
            text-white cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:bg-surface-hover"
          >
            {soundEnabled ? (
              <HiSpeakerWave size={18} />
            ) : (
              <HiSpeakerXMark size={18} className="text-white/50" />
            )}
          </button>
        </div>

        <button
          type="button"
          onMouseEnter={() => playSound("hover")}
          onClick={() => {
            playSound("click");
            setMenuOpen((prev) => !prev);
          }}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          className="hidden max-lg:flex w-35 h-12.5 px-5 bg-surface backdrop-blur-md rounded-[10px] items-center justify-center gap-2.5 text-white 
          cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:bg-surface-hover"
        >
          {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}

          <span className="relative top-0.5 text-[18px] text-white font-pp uppercase leading-none">
            {menuOpen ? "FECHAR" : "MENU"}
          </span>
        </button>
      </header>

      {/* Menu Mobile Fullscreen (apenas no max-lg) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={menuAnim}
            initial="initial"
            animate="animate"
            exit="exit"
            className="hidden max-lg:flex fixed inset-0 h-dvh w-screen z-90 flex-col justify-between p-2.5 pt-25 pb-5 overflow-hidden"
          >
            {/* Background fixo */}
            <div
              className="fixed -top-5 -left-5 w-[calc(100%+2.5rem)] h-screen overflow-hidden -z-10 pointer-events-none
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

            {/* Links */}
            <nav className="relative z-10 flex flex-col gap-2.5">
              {navItems.map((item, i) => {
                const isActive = activeValue === item.value;

                return (
                  <Link
                    key={item.value}
                    href={item.href}
                    onClick={() => {
                      playSound("click");
                      setActiveValue(item.value);
                      setMenuOpen(false);
                    }}
                    className={`w-full h-12.5 px-5 rounded-[10px] flex items-center justify-between ${
                      isActive
                        ? "bg-surface backdrop-blur-md text-white hover:bg-surface-hover"
                        : "bg-transparent text-white/75 hover:bg-surface-hover"
                    } transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)]`}
                  >
                    <RevealText
                      text={item.name}
                      className="relative top-1.5 text-[18px] font-pp uppercase leading-none"
                      delay={0.025 * i}
                    />

                    <RevealText
                      text={`0${i + 1}`}
                      className="relative top-1.5 text-[18px] font-pp text-white/75 uppercase leading-none"
                      delay={0.03 * i}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Rodapé do Menu com o relógio e som */}
            <div className="relative z-10 border-t border-white/15 pt-10 flex items-center justify-between">
              <span
                suppressHydrationWarning
                className="text-[18px] text-white/75 font-pp uppercase leading-none tabular-nums"
              >
                ({time})
              </span>
              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundEnabled ? "Desativar som" : "Ativar som"}
                className="h-12.5 px-5 bg-surface backdrop-blur-md rounded-[10px] flex items-center justify-center text-white 
                cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:bg-surface-hover"
              >
                {soundEnabled ? (
                  <HiSpeakerWave size={18} />
                ) : (
                  <HiSpeakerXMark size={18} className="text-white/50" />
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
