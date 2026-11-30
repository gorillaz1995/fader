"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { CAMPAIGN } from "@/data/site";

export type CampaignRemaining = { zile: number; ore: number; min: number; sec: number };

/** Time left until 31 December. Stays at zero after that date; the offer itself is switched off by hand. */
export const getCampaignRemaining = (): CampaignRemaining => {
  const diff = Math.max(0, new Date(CAMPAIGN.endsISO).getTime() - Date.now());
  return {
    zile: Math.floor(diff / 86_400_000),
    ore: Math.floor((diff / 3_600_000) % 24),
    min: Math.floor((diff / 60_000) % 60),
    sec: Math.floor((diff / 1000) % 60),
  };
};

/**
 * Ticks once a second. Starts as null so the server and the browser render the same
 * placeholder, then fills in after mount. Pass `enabled` false while a popup is closed.
 */
export const useCampaignRemaining = (enabled = true) => {
  const [remaining, setRemaining] = useState<CampaignRemaining | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const update = () => setRemaining(getCampaignRemaining());
    update();
    const tick = setInterval(update, 1000);
    return () => clearInterval(tick);
  }, [enabled]);

  return remaining;
};

/** Four-cell countdown shared by the homepage band and the offer popup. */
export const CampaignCountdown = ({
  tone = "ink",
  remaining,
}: {
  tone?: "ink" | "bone";
  remaining: CampaignRemaining | null;
}) => (
  <div
    className={clsx("grid grid-cols-4 gap-2", remaining === null && "invisible")}
    aria-label={`Timp rămas până pe ${CAMPAIGN.endsLabel}`}
    aria-busy={remaining === null}
  >
    {Object.entries(remaining ?? { zile: 0, ore: 0, min: 0, sec: 0 }).map(([unit, value]) => (
      <div
        key={unit}
        className={clsx(
          "rounded-2xl px-2 py-3 text-center",
          tone === "ink" ? "bg-ink text-lime" : "border border-bone/10 bg-bone/[0.03] text-bone",
        )}
      >
        <p className="display tabular text-3xl sm:text-4xl">{String(value).padStart(2, "0")}</p>
        <p className={clsx("eyebrow mt-1 text-[0.6rem]", tone === "ink" ? "text-lime/70" : "text-bone/50")}>{unit}</p>
      </div>
    ))}
  </div>
);
