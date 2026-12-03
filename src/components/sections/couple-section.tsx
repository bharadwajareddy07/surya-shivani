"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import { weddingDetails, pageCopy, type Language } from "@/data/wedding";
import { Reveal } from "@/components/ui/reveal";

interface CoupleSectionProps {
  language: Language;
}

export function CoupleSection({ language }: CoupleSectionProps) {
  const copy = pageCopy[language];

  return (
    <section className="couple-section section-pad" id="our-story">
      <div className="section-shell">
        <Reveal className="couple-story-copy">
          <div className="story-mark">
            <Heart size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>{language === "en" ? "" : ""}</span>
          </div>
          <h3 lang={language}>
            {language === "en" ? "A story that feels like home" : "మన ఇంటిలా అనిపించే పరిచయం"}
          </h3>

          <div className="couple-profiles">
            <ProfileCard
              name={weddingDetails.groom.fullName}
              label={copy.groomLabel}
              parents={language === "en" ? weddingDetails.groom.parents : weddingDetails.groom.parentsTe}
              parentsLang={language === "en" ? "en" : "te"}
              photo={weddingDetails.groom.photo}
              alt={
                language === "en"
                  ? "Surya in cream handloom and a green angavastram"
                  : "క్రీమ్ వస్త్రం, ఆకుపచ్చ అంగవస్త్రంలో సూర్య"
              }
            />
            <ProfileCard
              name={weddingDetails.bride.fullName}
              label={copy.brideLabel}
              parents={language === "en" ? weddingDetails.bride.parents : weddingDetails.bride.parentsTe}
              parentsLang={language === "en" ? "en" : "te"}
              photo={weddingDetails.bride.photo}
              alt={
                language === "en"
                  ? "Shivani in traditional Andhra silk"
                  : "సంప్రదాయ ఆంధ్ర పట్టు చీరలో శివాని"
              }
            />

          </div>
          <p className="couple-telugu-line" lang="te">
            {weddingDetails.tagline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

interface ProfileCardProps {
  name: string;
  label: string;
  parents: string;
  parentsLang: Language;
  photo: string;
  alt: string;
}

function ProfileCard({ name, label, parents, parentsLang, photo, alt }: ProfileCardProps) {
  return (
    <article className="profile-card">
      <div className="profile-card__portrait">
        <Image src={photo} alt={alt} fill sizes="(max-width: 639px) 92vw, 132px" className="cover-image" />
      </div>
      <div className="profile-card__copy">
        <span className="profile-card__label">{label}</span>
        <h4>{name}</h4>
        <p className="profile-card__parents" lang={parentsLang}>
          {parents}
        </p>
      </div>
    </article>
  );
}
