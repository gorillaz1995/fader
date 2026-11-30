"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { CAMPAIGN, COURSES, formatRon } from "@/data/site";
import { CampaignCountdown, useCampaignRemaining } from "@/components/campaign/countdown";
import { TLink } from "@/components/motion/TLink";

const SESSION_KEY = "fa_december_2026";
const EASE = [0.76, 0, 0.24, 1] as const;
const EXCLUDED = ["/politica-cookie-uri"];

/** Course targets. On the course page itself the link jumps to the price block. */
const OFFERS = [
  {
    href: "/curs-frizerie-bucuresti",
    hash: "#preturi",
    title: "Ciprian Ungureanu",
    course: COURSES.grandmaster,
  },
  {
    href: "/curs-secundar-frizerie",
    hash: "#pret",
    title: "Fade Masters",
    course: COURSES.fadeMasters,
  },
] as const;

const alreadySeen = () => {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* ignore private-mode storage failures */
  }
};

/** December offer dialog. Opens once per session, then sends people to a course page or its price block. */
export const CampaignPopup = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const remaining = useCampaignRemaining(open);

  useEffect(() => {
    if (EXCLUDED.includes(pathname) || alreadySeen()) return;
    const show = () => {
      if (alreadySeen()) return;
      markSeen();
      setOpen(true);
    };
    const timer = setTimeout(show, 9000);
    const onScroll = () => {
      const depth = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      if (depth > 0.45) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    panelRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [open, lenis]);

  const closeAndGo = () => {
    setOpen(false);
    lenis?.start();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.3 } }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="december-offer-title"
        >
          <button type="button" aria-label="Închide" className="absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={() => setOpen(false)} />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            className="grain relative grid max-h-[calc(100svh-1.5rem)] w-full max-w-5xl overflow-y-auto rounded-[2rem] bg-forest-950 text-bone outline-none md:grid-cols-[0.85fr_1.15fr]"
            initial={{ clipPath: "inset(50% 50% 50% 50% round 2rem)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
            exit={{ clipPath: "inset(50% 50% 50% 50% round 2rem)" }}
            transition={{ duration: 0.9, ease: EASE }}
            data-lenis-prevent
          >
            <div className="relative hidden min-h-[520px] md:block">
              <Image src="/images/ungureanu2026-5.jpg" alt="" fill sizes="40vw" className="object-cover grayscale" />
              <div className="absolute inset-0 bg-lime mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-forest-950" />
              <p className="eyebrow absolute left-6 top-6 text-ink">Până pe {CAMPAIGN.endsLabel}</p>
            </div>

            <div className="relative p-6 sm:p-10">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-bone/20 text-bone/70 transition hover:bg-lime hover:text-ink"
                aria-label="Închide oferta"
              >
                ✕
              </button>
              <p className="eyebrow text-lime">Ofertă decembrie • Fade Academy</p>
              <h2 id="december-offer-title" className="display mt-4 text-[clamp(2.4rem,5vw,3.6rem)]">
                Două prețuri.
                <span className="accent mt-1 block text-lime">O rezervare.</span>
              </h2>
              <p className="mt-3 max-w-md text-bone/75">
                Plata integrală include 10% plus tăierea de decembrie. Blochezi locul cu {formatRon(CAMPAIGN.reservation)}.
              </p>

              <div className="mt-6">
                <CampaignCountdown tone="bone" remaining={remaining} />
              </div>

              <div className="mt-6 grid gap-3">
                {OFFERS.map((offer) => {
                  const here = pathname === offer.href;
                  return (
                    <TLink
                      key={offer.href}
                      href={here ? offer.hash : offer.href}
                      onClick={closeAndGo}
                      className="group flex items-end justify-between gap-4 rounded-3xl border border-bone/10 bg-bone/[0.03] p-4 transition-colors hover:border-lime hover:bg-lime hover:text-ink sm:p-5"
                    >
                      <span>
                        <span className="text-xs font-bold uppercase tracking-widest text-lime group-hover:text-forest">
                          10% + −{offer.course.campaignSaving.toLocaleString("ro-RO")} RON
                        </span>
                        <span className="display mt-1 block text-3xl leading-none">{offer.title}</span>
                        <span className="mt-2 block text-sm text-bone/50 line-through group-hover:text-ink/50">
                          {formatRon(offer.course.price)}
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="display block text-4xl leading-none text-lime group-hover:text-ink sm:text-5xl">
                          {formatRon(offer.course.campaignPrice)}
                        </span>
                        <span className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]">
                          {here ? "Vezi prețul" : "Vezi cursul"}
                          <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                        </span>
                      </span>
                    </TLink>
                  );
                })}
              </div>

              <p className="mt-5 text-xs uppercase tracking-[0.16em] text-bone/45">
                Rezervare {formatRon(CAMPAIGN.reservation)} • în rate rămâne prețul standard • până pe {CAMPAIGN.endsLabel}
              </p>
              <button type="button" onClick={() => setOpen(false)} className="mt-4 text-sm text-bone/60 underline-offset-4 hover:text-bone hover:underline">
                Mai târziu
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
