import { Fragment } from "react";
import { EVENT } from "@/lib/ondine/event";
import styles from "./Ondine.module.css";

/** "17th – 24th December" → 17<sup>th</sup>–24<sup>th</sup> December, as set on the banner. */
export function Ordinals({ text }: { text: string }) {
  const parts = text.replace(/\s*[–—-]\s*/g, "–").split(/(\d+)(st|nd|rd|th)\b/);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    out.push(<Fragment key={i}>{parts[i]}</Fragment>);
    if (parts[i + 1]) out.push(<Fragment key={`${i}n`}>{parts[i + 1]}<sup>{parts[i + 2]}</sup></Fragment>);
  }
  return <>{out}</>;
}

/**
 * The scroll either side of the year: a sweeping swash ending in a leaf curl beside the figures, drawn
 * with ElevenLabs (public/photos/lockup-flourish.svg) and painted through a CSS mask so it takes the
 * lockup's ink. The artwork curls on its right, so it sits left of the year as drawn; `flip` mirrors it.
 */
function Flourish({ flip }: { flip?: boolean }) {
  return <span className={flip ? `${styles.lockupFlourish} ${styles.lockupFlourishFlip}` : styles.lockupFlourish} aria-hidden="true" />;
}

/**
 * The banner lockup: Edwardian Script "D" with "azzlIng" in Ariens Nobela, "Diamond Fest" and the year
 * in Regale between flourishes, then the dates in Montserrat on a violet pill and the Sunday line.
 */
export function FestLockup({ as: Tag = "h1", id, className }: { as?: "h1" | "h2"; id?: string; className?: string }) {
  return (
    <div className={className ? `${styles.lockup} ${className}` : styles.lockup}>
      <Tag id={id} className={styles.lockupTitle} aria-label={`${EVENT.name} ${EVENT.year}`}>
        <span className={styles.lockupDazzling} aria-hidden="true">
          <span className={styles.lockupD}>D</span>
          <span className={styles.lockupAzz}>azzlIng</span>
        </span>
        <span className={styles.lockupFest} aria-hidden="true">Diamond Fest</span>
        <span className={styles.lockupYear} aria-hidden="true">
          <Flourish />
          {EVENT.year}
          <Flourish flip />
        </span>
      </Tag>
      <p className={styles.lockupDates}><Ordinals text={EVENT.validityLabel} /></p>
      <p className={styles.lockupSundays}>(Sunday’s Open) <Ordinals text={EVENT.sundaysDates} /></p>
    </div>
  );
}
