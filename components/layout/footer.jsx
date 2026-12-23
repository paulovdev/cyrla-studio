import React, { useRef } from "react";
import { RevealText } from "../ui/reveal-text";
import { motion, useScroll, useTransform } from "motion/react";
import BlockText from "../ui/block-text";
import Link from "next/link";

const menuItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Catalog", href: "/catalogy", tag: "06 PRODUCTS" },
  { label: "Approach", href: "/approach" },
  { label: "Careers", href: "/careers", tag: "OPEN ROLES" },
  { label: "Connect", href: "/contact" },
];

const otherItems = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
];

const socialsItems = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Twitter", href: "https://twitter.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

const Footer = () => {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end end"],
  });

  const rightWidth = useTransform(scrollYProgress, [0, 1], [0, 385]);
  const rightX = useTransform(scrollYProgress, [0, 1], [385, 0]);

  return (
    <footer
      ref={container}
      className="w-full bg-black text-white p-5 pt-25 pb-10 flex flex-col justify-between"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-6">
          <BlockText blockColor="#f0f1f2">
            <h1 className="max-w-125 text-[68px] text-white font-instrument font-normal tracking-[-7%] leading-[100%]">
              Ready to build better?
            </h1>
          </BlockText>
        </div>

        <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm md:text-base">
          <div className="pt-10">
            <RevealText
              text="sitemap"
              className="text-[18px] text-white/75 font-pp uppercase"
              delay={0.1}
            />
            <div className="mb-5"></div>

            {menuItems.map((item, i) => (
              <Link
                href={item.href}
                key={i}
                className="relative w-fit flex items-center justify-between gap-5 group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <RevealText
                    text={item.label}
                    className={`text-[24px] text-white font-instrument font-normal tracking-[-5%] leading-none
                  ${item.active ? "text-white font-normal" : "text-white group-hover:text-white/75"}
                   transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]`}
                    delay={0.1 * i}
                  />
                </div>

                <div
                  className="absolute bottom-1.5 bg-white/50 w-full h-px scale-x-0 origin-left
                      group-hover:scale-x-100 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
                ></div>
              </Link>
            ))}
          </div>
          <div className="pt-10">
            <RevealText
              text="others"
              className="text-[18px] text-white/75 font-pp uppercase"
              delay={0.15}
            />
            <div className="mb-5"></div>
            {otherItems.map((item, i) => (
              <li
                key={i}
                className="relative w-fit flex items-center justify-between gap-5 group cursor-pointer list-none"
              >
                <div className="flex items-center gap-2.5">
                  <RevealText
                    text={item.label}
                    className={`text-[24px] text-white font-instrument font-normal tracking-[-5%] leading-none
                  ${item.active ? "text-white font-normal" : "text-white group-hover:text-white/75"}
                   transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]`}
                    delay={0.15 + 0.1 * i}
                  />
                </div>

                <div
                  className="absolute bottom-1.5 bg-white/50 w-full h-px scale-x-0 origin-left
                      group-hover:scale-x-100 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
                ></div>
              </li>
            ))}
          </div>
          <div className="pt-10">
            <RevealText
              text="Social media"
              className="text-[18px] text-white/75 font-pp uppercase"
              delay={0.2}
            />
            <div className="mb-5"></div>

            {socialsItems.map((item, i) => (
              <li
                key={i}
                className="relative w-fit flex items-center justify-between gap-5 group cursor-pointer list-none"
              >
                <div className="flex items-center gap-2.5">
                  <RevealText
                    text={item.label}
                    className={`text-[24px] text-white font-instrument font-normal tracking-[-5%] leading-none
                  ${item.active ? "text-white font-normal" : "text-white group-hover:text-white/75"}
                   transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]`}
                    delay={0.2 + 0.1 * i}
                  />
                </div>

                <div
                  className="absolute bottom-1.5 bg-white/50 w-full h-px scale-x-0 origin-left
                      group-hover:scale-x-100 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
                ></div>
              </li>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-15 flex flex-col gap-6">
        <div className="w-full text-white my-5">
          <svg
            width="100%"
            height="auto"
            viewBox="0 0 400 24"
            preserveAspectRatio="none"
            fill="currentColor"
            shapeRendering="crispEdges"
            className="relative -top-3.5 text-white w-full h-25"
          >
            {/* 1. O pixel da direita que FICA FIXO na ponta (x = 395) */}
            <rect x="395" y="10" width="5" height="5" />

            {/* 2. A barra central que estica para a esquerda */}
            <motion.rect
              x={useTransform(scrollYProgress, [0, 1], [395, 10])}
              y="10"
              width={rightWidth}
              height="5"
            />

            {/* 3. O grupo da ponta que fica à esquerda e vai se deslocando */}
            <motion.g
              style={{
                x: rightX,
              }}
            >
              <rect x="5" y="15" width="5" height="5" />
              <rect x="5" y="5" width="5" height="5" />
              <rect x="0" y="10" width="5" height="5" />
            </motion.g>
          </svg>
        </div>

        <RevealText
          text="© vexa® — engineering 2026. All rights reserved."
          className="pt-10 text-[18px] text-white font-pp uppercase"
        />
      </div>
    </footer>
  );
};

export default Footer;
