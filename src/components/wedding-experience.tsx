"use client";

import { useCallback, useEffect, useState } from "react";
import { BottomNav } from "@/components/bottom-nav";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/sections/hero";
import { CoupleSection } from "@/components/sections/couple-section";
import { InvitationSection } from "@/components/sections/invitation-section";
import { VenueSection } from "@/components/sections/venue-section";
import { SiteFooter } from "@/components/site-footer";
import { weddingDetails, type Language } from "@/data/wedding";
import { useAmbientAudio } from "@/hooks/use-ambient-audio";
import type { CountdownValue } from "@/lib/countdown";
import { formatWeddingDateTime } from "@/lib/timezone";

interface WeddingExperienceProps {
  initialCountdown: CountdownValue;
}

export function WeddingExperience({ initialCountdown }: WeddingExperienceProps) {
  const [language, setLanguage] = useState<Language>("en");
  const { isPlaying: musicOn, toggle: toggleMusic, stop: stopMusic } = useAmbientAudio();

  const shareInvitation = useCallback(() => {
    const shareUrl = "https://surya-shivani-wedding.vsb-07.workers.dev";
    const est = formatWeddingDateTime(weddingDetails.dateISO, "America/New_York", language);
    const ist = formatWeddingDateTime(weddingDetails.dateISO, "Asia/Kolkata", language);

    const invitation = [
      "శ్రీరస్తు శుభమస్తు",
      language === "en" ? "Surya Weds Shivani" : "సూర్య & శివాని పెళ్లి ఆహ్వానం",
      language === "en"
        ? "With the blessings of our families, we warmly invite you to celebrate the beginning of our forever."
        : "పెద్దల ఆశీస్సులతో మా కొత్త జీవిత ఆరంభ వేడుకకు మీకు సాదర ఆహ్వానం.",
      "",
      `US (EST): ${est.dateFull} · ${est.time} EST`,
      `India (IST): ${ist.dateFull} · ${ist.time} IST`,
      `${weddingDetails.venue.name}, ${weddingDetails.venue.address}`,
      "",
      shareUrl,
    ].join("\n");

    // Phones get the native share sheet (WhatsApp, SMS, everything);
    // desktops fall back to a pre-filled WhatsApp message.
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      void navigator
        .share({ title: "Mana Pelli — Surya & Shivani", text: invitation, url: shareUrl })
        .catch((error: unknown) => {
          // A cancelled share sheet must not bounce the guest into WhatsApp.
          if (error instanceof Error && error.name === "AbortError") return;
          window.open(`https://wa.me/?text=${encodeURIComponent(invitation)}`, "_blank", "noopener,noreferrer");
        });
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(invitation)}`, "_blank", "noopener,noreferrer");
  }, [language]);

  // Smooth anchor scrolling that respects the sticky header, and keeps the
  // URL hash clean for sharing (WhatsApp links should never carry #rsvp).
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.classList.contains("skip-link")) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const section = document.querySelector<HTMLElement>(id);
      if (!section) return;
      event.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {language === "en" ? "Skip to content" : "విషయానికి వెళ్లండి"}
      </a>
      <SiteHeader
        language={language}
        onLanguageChange={setLanguage}
        onShare={shareInvitation}
        musicOn={musicOn}
        onToggleMusic={toggleMusic}
      />
      <main id="main-content" lang={language}>
        <Hero language={language} initialCountdown={initialCountdown} onSeeLive={stopMusic} />
        <CoupleSection language={language} />
        <InvitationSection language={language} onShare={shareInvitation} onOpenVideo={stopMusic} />
        <VenueSection language={language} />
      </main>
      <SiteFooter language={language} onShare={shareInvitation} />
      <BottomNav language={language} />
    </>
  );
}
