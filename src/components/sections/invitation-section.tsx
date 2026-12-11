"use client";

import { useEffect, useState } from "react";
import { CalendarPlus, Flower2, Heart, Leaf, Play, Share2, Sparkles, X } from "lucide-react";
import { weddingDetails, pageCopy, type Language } from "@/data/wedding";
import { Reveal } from "@/components/ui/reveal";
import { useVisitorTimeZone } from "@/hooks/use-visitor-timezone";
import { formatWeddingDateTime } from "@/lib/timezone";

const VIDEO_EMBED_URL = "https://www.youtube.com/embed/F5Jnng9C9so?autoplay=1&rel=0";

interface InvitationSectionProps {
  language: Language;
  onShare: () => void;
  onOpenVideo?: () => void;
}

export function InvitationSection({ language, onShare, onOpenVideo }: InvitationSectionProps) {
  const copy = pageCopy[language];
  const timeZone = useVisitorTimeZone();
  const localized = formatWeddingDateTime(weddingDetails.dateISO, timeZone, language);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [videoOpen]);

  const handleOpenVideo = () => {
    onOpenVideo?.();
    setVideoOpen(true);
  };

  return (
    <section id="invitation" className="invitation-section section-pad">
      <div className="invitation-section__palm invitation-section__palm--left" aria-hidden="true">
        <Leaf />
      </div>
      <div className="invitation-section__palm invitation-section__palm--right" aria-hidden="true">
        <Leaf />
      </div>

      <div className="section-shell">
        <Reveal>
          <div className="invitation-card" lang={language}>
            <div className="invitation-card__inner">
              <div className="invitation-card__topline" aria-hidden="true">
                <span />
                <Flower2 size={20} strokeWidth={1.2} />
                <span />
              </div>
              <p className="invitation-card__eyebrow">{copy.invitationEyebrow}</p>
              <p className="invitation-card__telugu" lang="te">
                శ్రీరస్తు శుభమస్తు
              </p>
              <h2 lang={language}>{copy.invitationTitle}</h2>
              <p className="invitation-card__inviter" lang="te">
                {"శ్రీ శ్రీనివాస రెడ్డి & శ్రీమతి నాగజ్యోతి\nశ్రీ శ్రీనివాస రెడ్డి & శ్రీమతి. శుష్మా"}
              </p>
              <p className="invitation-card__message" lang={language}>
                {copy.invitationText}
              </p>
              <div className="invitation-card__names">
                <span>Surya</span>
                <span className="invitation-card__ampersand" aria-hidden="true">
                  &
                </span>
                <span>Shivani</span>
              </div>
              <p className="invitation-card__families" lang={language}>
                {language === "en"
                  ? "Vanukuri family  ·  Palley family"
                  : "వణుకూరి కుటుంబం  ·  పల్లె కుటుంబం"}
              </p>
              <div className="invitation-card__details">
                <div>
                  <span lang={language}>{language === "en" ? "THE AUSPICIOUS DAY" : "శుభదినం"}</span>
                  <strong lang={language}>{localized.dateFull}</strong>
                </div>
                <i aria-hidden="true" />
                <div>
                  <span lang={language}>{language === "en" ? "MUHURTHAM" : "ముహూర్తం"}</span>
                  <strong lang={language}>
                    {localized.time} · {localized.timeZoneShort} ({localized.timeZone})
                  </strong>
                </div>
                <i aria-hidden="true" />
                <div>
                  <span lang={language}>{language === "en" ? "AT" : "వేదిక"}</span>
                  <strong lang={language}>{weddingDetails.venue.name}</strong>
                </div>
              </div>
              <p className="invitation-card__closing" lang="te">
                మీ రాకతో మా ఆనందం పరిపూర్ణమవుతుంది
              </p>
              <p className="invitation-card__small" lang={language}>
                {copy.invitationClosing}
              </p>
              <div className="invitation-card__bottomline" aria-hidden="true">
                <span />
                <Sparkles size={15} strokeWidth={1.3} />
                <span />
              </div>
            </div>
            <div className="invitation-card__seal" aria-hidden="true">
              <Heart size={13} fill="currentColor" />
            </div>
          </div>
        </Reveal>

        <div className="invitation-actions">
          <button className="button button--ghost button--full" type="button" onClick={handleOpenVideo} lang={language}>
            <Play size={15} aria-hidden="true" />
            {language === "en" ? "Video invitation" : "వీడియో ఆహ్వానం"}
          </button>
          <button className="button button--gold button--full" type="button" onClick={onShare} lang={language}>
            <Share2 size={15} aria-hidden="true" />
            {copy.shareWhatsapp}
          </button>
          <a
            className="text-link text-link--light invitation-actions__calendar"
            href={weddingDetails.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            lang={language}
          >
            <CalendarPlus size={15} aria-hidden="true" />
            {copy.addToCalendar}
          </a>
        </div>
      </div>

      {videoOpen && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label={language === "en" ? "Video invitation" : "వీడియో ఆహ్వానం"}>
          <div className="video-modal__backdrop" onClick={() => setVideoOpen(false)} />
          <div className="video-modal__dialog">
            <button
              className="video-modal__close"
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label={language === "en" ? "Close video" : "వీడియో మూసివేయండి"}
            >
              <X size={20} aria-hidden="true" />
            </button>
            <iframe
              className="video-modal__frame"
              src={VIDEO_EMBED_URL}
              title={language === "en" ? "Wedding video invitation" : "పెళ్లి వీడియో ఆహ్వానం"}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
