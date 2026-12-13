"use client";

import { useEffect, useState } from "react";
import { texts, type Lang } from "@/lib/content";
import Header from "./Header";
import Footer from "./Footer";
import ContactForm from "./ContactForm";
import VideoEmbed, { type VideoItem } from "./VideoEmbed";

const videos: VideoItem[] = [
  {
    key: "pohjarannik",
    platform: "TikTok",
    title: "Põhjarannik",
    embedUrl: "https://www.tiktok.com/embed/v2/7718134603625581846",
    pageUrl: "https://www.tiktok.com/@tln_fpv/video/7718134603625581846",
    vertical: true,
  },
  {
    key: "linnahall",
    platform: "Instagram",
    title: "Linnahall",
    embedUrl: "https://www.instagram.com/reel/DgxAmn-JE27/embed",
    pageUrl: "https://www.instagram.com/reel/DgxAmn-JE27/",
    vertical: true,
  },
  {
    key: "projekteerijate",
    platform: "YouTube",
    title: "Projekteerijate maja",
    embedUrl: "https://www.youtube-nocookie.com/embed/xAQ1X1VDh-Y?autoplay=1&rel=0",
    pageUrl: "https://www.youtube.com/watch?v=xAQ1X1VDh-Y",
  },
];

function initialLang(): Lang {
  if (typeof window === "undefined") return "et";
  const saved = window.localStorage.getItem("tln-fpv-lang");
  if (saved === "et" || saved === "en" || saved === "ru") return saved;
  return "et";
}

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("et");
  const text = texts[lang];

  useEffect(() => {
    setLang(initialLang());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function changeLang(next: Lang) {
    setLang(next);
    window.localStorage.setItem("tln-fpv-lang", next);
  }

  return (
    <div id="top">
      <Header lang={lang} text={text} onLangChange={changeLang} />
      <main>
        <section className="hero section">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">{text.eyebrow}</p>
              <h1>{text.title}</h1>
              <p className="hero-text">{text.intro}</p>
              <div className="hero-actions">
                <a href="#videos" className="button button-primary">
                  {text.watchVideos}
                </a>
                <a href="#price-list" className="button button-secondary">
                  {text.getPriceList}
                </a>
              </div>
            </div>

            <div className="hero-card" aria-hidden="true">
              <div className="hero-card-glow" />
              <span>{text.heroCardTop}</span>
              <strong>{text.heroCardMain}</strong>
            </div>
          </div>
        </section>

        <section id="videos" className="section section-dark">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{text.videosEyebrow}</p>
                <h2>{text.videosTitle}</h2>
                <p className="section-text">{text.videosText}</p>
              </div>
            </div>

            <div className="video-grid">
              {videos.map((video) => (
                <VideoEmbed
                  key={video.key}
                  video={video}
                  description={text.videoDescriptions[video.key]}
                  playLabel={text.playVideo}
                  openLabel={text.openOn}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="price-list" className="section">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow">{text.formEyebrow}</p>
              <h2>{text.formTitle}</h2>
              <p className="hero-text">{text.formText}</p>
            </div>
            <ContactForm text={text} />
          </div>
        </section>
      </main>
      <Footer text={text} />
    </div>
  );
}
