"use client";

import { CAMPAIGN, COURSES, formatRon } from "@/data/site";
import { CampaignCountdown, useCampaignRemaining } from "@/components/campaign/countdown";
import { Reveal } from "@/components/motion/primitives";
import { TLink } from "@/components/motion/TLink";

/** The two Bucharest courses the December band sends people to. */
const OFFERS = [
  {
    href: "/curs-frizerie-bucuresti",
    kicker: "Curs principal",
    title: "Ciprian Ungureanu",
    course: COURSES.grandmaster,
  },
  {
    href: "/curs-secundar-frizerie",
    kicker: "Fade Academy",
    title: "Fade Masters",
    course: COURSES.fadeMasters,
  },
] as const;

/** Homepage campaign band: deadline, both full-pay prices, links into the course pages. */
export const DecemberOffer = () => {
  const remaining = useCampaignRemaining(CAMPAIGN.active);
  if (!CAMPAIGN.active) return null;

  return (
    <section id="oferta-decembrie" className="scroll-mt-6 bg-lime py-20 text-ink md:py-28">
      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="eyebrow text-forest">Ofertă 1–31 decembrie</p>
            <h2 className="display mt-4 text-[clamp(3rem,7vw,6.2rem)]">
              Două cursuri.
              <span className="accent block text-forest">O rezervare.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-ink/75 text-pretty">
              Plata integrală adună reducerea de 10% și tăierea de decembrie. Locul se blochează cu{" "}
              {formatRon(CAMPAIGN.reservation)}, la ambele cursuri, până pe {CAMPAIGN.endsLabel}.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-3 text-forest">Până la finalul ofertei</p>
            <CampaignCountdown tone="ink" remaining={remaining} />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {OFFERS.map((offer, index) => (
            <Reveal key={offer.href} delay={index * 0.08}>
              <TLink
                href={offer.href}
                className="group flex h-full flex-col justify-between rounded-[2rem] bg-ink p-7 text-bone transition-colors duration-500 hover:bg-forest md:p-9"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink">
                      10% + −{offer.course.campaignSaving.toLocaleString("ro-RO")} RON
                    </span>
                    <span className="text-sm text-bone/60">{offer.kicker}</span>
                  </div>
                  <h3 className="display mt-5 text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.92]">{offer.title}</h3>
                </div>
                <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-bone/50">Preț standard</p>
                    <p className="display mt-1 text-3xl text-bone/40 line-through decoration-lime decoration-2">
                      {formatRon(offer.course.price)}
                    </p>
                    <p className="display mt-2 text-[clamp(3.2rem,6vw,5rem)] leading-none text-lime">
                      {formatRon(offer.course.campaignPrice)}
                    </p>
                    <p className="mt-2 max-w-xs text-sm text-bone/60">Plată integrală. În rate totalul rămâne {formatRon(offer.course.price)}.</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-lime">
                    Rezervă cu {formatRon(CAMPAIGN.reservation)}
                    <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
                  </span>
                </div>
              </TLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
