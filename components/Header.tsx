"use client";

import { languages, type Lang, type SiteText } from "@/lib/content";
import { SocialIcons } from "./SocialButtons";

type Props = {
  lang: Lang;
  text: SiteText;
  onLangChange: (lang: Lang) => void;
};

export default function Header({ lang, text, onLangChange }: Props) {
  return (
    <header className="site-header">
      <div className="container nav">
        <a href="#top" className="logo">
          TLN FPV<span>.</span>
        </a>
        <nav className="main-nav">
          <a href="#videos">{text.navVideos}</a>
          <a href="#price-list">{text.navContact}</a>
        </nav>
        <div className="header-tools">
          <div className="lang-switch" role="group" aria-label="Language">
            {languages.map((language) => (
              <button
                key={language.code}
                type="button"
                className={language.code === lang ? "lang-active" : undefined}
                aria-pressed={language.code === lang}
                onClick={() => onLangChange(language.code)}
              >
                {language.label}
              </button>
            ))}
          </div>
          <SocialIcons />
        </div>
      </div>
    </header>
  );
}
