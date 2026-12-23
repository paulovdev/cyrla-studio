import Image from "next/image";

import { Nav } from "@/components/layout/nav";
import { ContactForm } from "@/features/contact/form.contact";
import { ContactOffices } from "@/features/contact/offices.contact";
import { ContactInquiries } from "@/features/contact/inquiries.contact";

export default function Contact() {
  return (
    <>
      <style>{`
        @keyframes spin3d {
          0% {
            transform: perspective(900px) rotateY(0deg);
          }
          100% {
            transform: perspective(900px) rotateY(360deg);
          }
        }
        .animate-spin-3d {
          animation: spin3d 8s linear infinite;
          transform-style: preserve-3d;
        }
      `}</style>

      <Nav />
      <main className="relative">
        {/* Fundo fixo com gradiente */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <Image
            fill
            src="/images/gradient-bg.png"
            alt="Gradient background"
            className="object-cover scale-125 brightness-60"
          />
        </div>

        <section className="p-5 pt-40 pb-40 relative min-h-screen w-full flex flex-col gap-15 max-lg:px-2.5">
          <ContactForm />
          <ContactOffices />
          <ContactInquiries />
        </section>
      </main>
    </>
  );
}
