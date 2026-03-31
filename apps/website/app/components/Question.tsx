"use client";

import { useRouter } from "next/navigation";
import { usePostHog } from 'posthog-js/react';
import Image from "next/image";
import LogoLoop from "./other-animations/LogoLoop.jsx";

interface PartnerLogo {
  src: string;
  alt: string;
  href: string;
}

interface QuestionProps {
  partnersHeader?: {
    heading: string;
  };
  footerCta?: {
    title: string;
    text: string;
    img?: string;
  };
  tier1Logos?: PartnerLogo[];
  tier2Logos?: PartnerLogo[];
}

export default function Question({ partnersHeader, footerCta, tier1Logos = [], tier2Logos = [] }: QuestionProps) {
  const router = useRouter();
  const posthog = usePostHog();

  return (
    <div className="relative py-10 md:py-12 lg:py-15 overflow-hidden">

      <div className="relative z-10">
        <div className="flex flex-col items-center text-center mb-2 md:mb-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-color3"></div>
            <span className="text-color3 font-bold tracking-widest text-xs sm:text-sm uppercase">Our Partners</span>
            <div className="h-px w-8 bg-color3"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight px-4">
            {partnersHeader?.heading}
          </h2>
        </div>

        <div className="mb-16 md:mb-20">
          {/* Layer 1: Strategic Partners (Bigger) */}
          {tier1Logos.length > 0 && (
            <div className="relative overflow-hidden opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500 mb-8 md:mb-12">
              <div className="hidden lg:block">
                <LogoLoop
                  logos={tier1Logos}
                  speed={40}
                  direction="left"
                  logoHeight={130}
                  gap={60}
                  hoverSpeed={0}
                  scaleOnHover
                  fadeOut={true}
                  fadeOutColor="#ffffff"
                  ariaLabel="Strategic Partners"
                  onItemClick={(item) => posthog.capture('partner_logo_clicked', { partner_name: item.alt, target_url: item.href })}
                />
              </div>
              <div className="block lg:hidden">
                <LogoLoop
                  logos={tier1Logos}
                  speed={40}
                  direction="left"
                  logoHeight={80}
                  gap={40}
                  hoverSpeed={0}
                  scaleOnHover
                  fadeOut={true}
                  fadeOutColor="#ffffff"
                  ariaLabel="Strategic Partners"
                  onItemClick={(item) => posthog.capture('partner_logo_clicked', { partner_name: item.alt, target_url: item.href })}
                />
              </div>
            </div>
          )}

          {/* Layer 2: Ecosystem Partners */}
          {tier2Logos.length > 0 && (
            <div className="relative h-16 md:h-20 overflow-hidden opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <div className="hidden lg:block">
                <LogoLoop
                  logos={tier2Logos}
                  speed={60}
                  direction="right"
                  logoHeight={60}
                  gap={80}
                  hoverSpeed={0}
                  scaleOnHover
                  fadeOut={true}
                  fadeOutColor="#ffffff"
                  ariaLabel="Ecosystem Partners"
                  onItemClick={(item) => posthog.capture('partner_logo_clicked', { partner_name: item.alt, target_url: item.href })}
                />
              </div>
              <div className="block lg:hidden">
                <LogoLoop
                  logos={tier2Logos}
                  speed={60}
                  direction="right"
                  logoHeight={40}
                  gap={50}
                  hoverSpeed={0}
                  scaleOnHover
                  fadeOut={true}
                  fadeOutColor="#ffffff"
                  ariaLabel="Ecosystem Partners"
                  onItemClick={(item) => posthog.capture('partner_logo_clicked', { partner_name: item.alt, target_url: item.href })}
                />
              </div>
            </div>
          )}
        </div>

        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative group overflow-hidden rounded-[1.5rem] md:rounded-[2rem] p-8 sm:p-12 md:p-16 lg:p-24 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center min-h-[400px] md:min-h-[500px] justify-center">
          {/* Background Image Similar to Hero */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-color3/40 sm:bg-color3/30 z-10" />
            <Image
              fill
              priority
              src={footerCta?.img || '/images/partners-cta-bg.jpg'}
              alt="Section Background"
              className="object-cover pointer-events-none opacity-80 sm:opacity-90 group-hover:scale-110 transition-transform duration-[2000ms]"
            />
          </div>

          <div className="relative z-20 flex flex-col items-center w-full max-w-4xl">
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 sm:mb-6 md:mb-8 leading-tight">
              {footerCta?.title}
            </h3>
            <p className="w-full text-white/95 text-xs sm:text-base md:text-xl lg:text-2xl leading-relaxed mb-8 sm:mb-10 md:mb-12 px-2 sm:px-4">
              {footerCta?.text}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
              <button
                className="w-full sm:w-auto text-sm md:text-base bg-white text-color3 font-bold py-2 sm:py-4 md:py-5 px-8 md:px-12 rounded-xl md:rounded-2xl hover:bg-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-base md:text-lg lg:text-xl cursor-pointer"
                onClick={() => {
                  posthog.capture('section_join_us_clicked')
                  router.push('/get-involved/partner-with-us')
                }}
              >
                Join the Movement
              </button>
              <button
                className="w-full sm:w-auto bg-white/5 text-sm md:text-base backdrop-blur-md py-2 sm:py-4 text-white border-2 border-white/80 font-bold py-4 md:py-5 px-8 md:px-12 rounded-xl md:rounded-2xl hover:bg-white/20 hover:border-white transition-all duration-300 text-base md:text-lg lg:text-xl cursor-pointer"
                onClick={() => {
                  posthog.capture('section_contact_us_clicked')
                  router.push('/get-involved/contact-us')
                }}
              >
                Let's Collaborate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
