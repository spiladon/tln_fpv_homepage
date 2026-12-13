import type { SiteText } from "@/lib/content";
import SocialButtons from "./SocialButtons";

export default function Footer({ text }: { text: SiteText }) {
  return (
    <footer className="footer">
      <div className="container footer-social">
        <p className="eyebrow">{text.socialTitle}</p>
        <p className="section-text">{text.socialText}</p>
        <SocialButtons />
      </div>
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} TLN FPV · Kristofer
        </span>
        <span>{text.footerText}</span>
      </div>
    </footer>
  );
}
