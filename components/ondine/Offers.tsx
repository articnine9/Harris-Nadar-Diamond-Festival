"use client";

import Image from "next/image";
import { EVENT } from "@/lib/ondine/event";
import { useOffer } from "./offerContext";
import styles from "./Ondine.module.css";

type Offer = (typeof EVENT.offers)[number] | typeof EVENT.goldOffer;

/**
 * One petal of the 2×2 offer poster: a big Ariens Nobela figure with "%" and "OFF" stacked beside it
 * (or "OFF / Per carat" under a rupee amount), an optional vertical "FLAT"/"UPTO" tag and the fine print.
 */
export function OfferCard({ offer }: { offer: Offer }) {
  const star = offer.unit.includes("*") ? <sup className={styles.offerStar}>*</sup> : null;
  const percent = offer.value.endsWith("%");
  const full = `${offer.tag ? `${offer.tag} ` : ""}${offer.value} off ${offer.sub}. ${offer.note}`;

  // "100% / Exchange on / SWA Diamonds / During the Exhibition"
  if (offer.unit === "Exchange") {
    const brand = offer.sub.replace(/^on\s+/i, "");
    return (
      <li className={styles.offerCard} aria-label={`${offer.value} exchange on ${brand}, ${offer.note}`}>
        <div className={styles.offerExchange} aria-hidden="true">
          <strong className={styles.offerNum}>{offer.value}</strong>
          <span className={styles.offerExLine}>Exchange on</span>
          <span className={styles.offerBrand}>
            {/* SWA monogram (public/photos/swa-logo.png, transparent, 696 × 524) then "Diamonds". */}
            <Image className={styles.offerBrandLogo} src="/photos/swa-logo.png" alt="" width={696} height={524} sizes="128px" />
            <span>{brand.replace(/^SWA\s*/i, "")}</span>
          </span>
        </div>
        <span className={styles.offerSub} aria-hidden="true">{offer.note.split(".")[0]}</span>
      </li>
    );
  }

  // "UPTO 30% OFF*" with a boxed "On MC For Gold Jewellery!" and a line of small print under it.
  const badge = "badge" in offer ? offer : null;

  return (
    <li className={styles.offerCard} aria-label={full}>
      {/* As on the poster, a tagged offer ("FLAT 15%") carries its caption above the figure. */}
      {percent && offer.tag && !badge && <span className={styles.offerSub} aria-hidden="true">{offer.sub}</span>}
      <div className={styles.offerFigure} aria-hidden="true">
        {offer.tag && <span className={styles.offerFlag}>{offer.tag}</span>}
        {percent ? (
          <>
            <strong className={styles.offerNum}>{offer.value.slice(0, -1)}</strong>
            <span className={styles.offerStack}>
              <span className={styles.offerPct}>%{star}</span>
              <span className={styles.offerOff}>Off</span>
            </span>
          </>
        ) : (
          <span className={styles.offerMoney}>
            <strong className={styles.offerNum}>{offer.value}</strong>
            <span className={styles.offerMoneyRow}>
              <span className={styles.offerOff}>Off</span>
              <span className={styles.offerPer}>{offer.sub}{star ?? <sup className={styles.offerStar}>*</sup>}</span>
            </span>
          </span>
        )}
      </div>
      {percent && !offer.tag && <span className={styles.offerSub} aria-hidden="true">{offer.sub}</span>}
      {badge && (
        <>
          <span className={styles.offerBadge} aria-hidden="true">{badge.badge}</span>
          <span className={`${styles.offerSub} ${styles.offerSubLight}`} aria-hidden="true">{badge.footer}</span>
        </>
      )}
    </li>
  );
}

/** The 2×2 petal grid on its own, shared by the offer section, the booking popup and the hero slider. */
export function OfferPetals({ className, offers = EVENT.offers }: { className?: string; offers?: readonly Offer[] }) {
  return (
    <ol className={className ? `${styles.offerCards} ${className}` : styles.offerCards}>
      {offers.map((offer) => (
        <OfferCard key={offer.id} offer={offer} />
      ))}
    </ol>
  );
}

/** The four poster offers, the validity card and the service inclusions. */
export function Offers() {
  const { openOffer } = useOffer();

  return (
    <section className={styles.offers} id="offers">
      <div className={`${styles.wrap} ${styles.offersWrap}`}>
        <div className={styles.offersHead}>
          <div>
            <span className={styles.eyebrow}>Offer valid · {EVENT.validityLabel}</span>
            <h2 className={styles.offersTitle}>
              <span className={styles.offersScript}>Some luxuries</span>
              are simply timeless.
            </h2>
          </div>
          <p>{EVENT.offerIntro}</p>
        </div>

        <div className={styles.offerBlock}>
          <div>
            <OfferPetals />
            <p className={styles.offerFootnote}>*Terms and conditions apply.</p>
          </div>

          <aside className={styles.validity} aria-label="Offer validity">
            <span className={styles.validityEyebrow}>Offer Valid</span>
            <strong>{EVENT.validityLabel}</strong>
            <span className={styles.validitySub}>(Sundays open)</span>
            <span className={styles.validityRule} aria-hidden="true" />
            <strong className={styles.validitySundays}>{EVENT.sundaysDates}</strong>
            <button className={styles.validityCta} type="button" onClick={openOffer}>
              Book Fest Visit
            </button>
          </aside>
        </div>

        <div className={styles.included}>
          <span className={styles.includedLabel}>Also included</span>
          <ul className={styles.includedList}>
            {EVENT.included.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
          <button className={styles.primary} type="button" onClick={openOffer}>
            Reserve your visit
          </button>
        </div>
      </div>
    </section>
  );
}
