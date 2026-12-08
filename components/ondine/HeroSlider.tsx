"use client";

import { useEffect, useRef, useState } from "react";
import { EVENT } from "@/lib/ondine/event";
import { FestLockup } from "./FestLockup";
import { OfferPetals } from "./Offers";
import styles from "./Ondine.module.css";

/** The 100% SWA exchange grid (blue) and the gold making-charge grid (violet), after the lockup. */
const GOLD_SET = [EVENT.offers[0], EVENT.goldOffer, EVENT.offers[2], EVENT.offers[3]] as const;

const SLIDES = [
  { id: "lockup", label: "Dazzling Diamond Fest dates" },
  { id: "exchange", label: "Offers with 100% exchange on SWA Diamonds" },
  { id: "gold", label: "Offers with up to 30% off making charges on gold jewellery" },
] as const;

const INTERVAL_MS = 5000;

/**
 * The hero's text area as a three-slide carousel: the festival lockup, then the two offer grids.
 * Slides cross-fade in place (stacked in one grid cell, so the hero keeps the tallest slide's height),
 * advance every five seconds, pause while hovered or focused, and stay put for reduced-motion visitors.
 */
export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [active, paused, reduced]);

  return (
    <div
      ref={rootRef}
      className={styles.heroSlider}
      role="region"
      aria-roledescription="carousel"
      aria-label="Festival highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!rootRef.current?.contains(e.relatedTarget as Node)) setPaused(false); }}
    >
      <div className={styles.heroSlides}>
        {SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            className={styles.heroSlide}
            data-active={i === active}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${SLIDES.length}: ${slide.label}`}
            aria-hidden={i !== active}
            inert={i !== active}
          >
            {slide.id === "lockup" && <FestLockup />}
            {slide.id === "exchange" && <OfferPetals className={`${styles.petalsCompact} ${styles.petalsBlue}`} />}
            {slide.id === "gold" && <OfferPetals className={`${styles.petalsCompact} ${styles.petalsViolet}`} offers={GOLD_SET} />}
          </div>
        ))}
      </div>
      <div className={styles.heroDots}>
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={styles.heroDot}
            aria-label={`Show slide ${i + 1}: ${slide.label}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}
