export const socials = [
  { name: "TikTok", url: "https://www.tiktok.com/@tln_fpv", icon: "♪" },
  { name: "Instagram", url: "https://www.instagram.com/tln_fpv", icon: "◎" },
  { name: "YouTube", url: "https://www.youtube.com/@tln_fpv", icon: "▶" },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61590386236698",
    icon: "f",
  },
];

export function SocialIcons() {
  return (
    <div className="social-icons">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noreferrer"
          aria-label={social.name}
          title={social.name}
          className="social-icon-link"
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
}

export default function SocialButtons() {
  return (
    <div className="social-buttons">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noreferrer"
          className="social-button"
        >
          <span className="social-icon">{social.icon}</span>
          <span>{social.name}</span>
          <span className="social-arrow">↗</span>
        </a>
      ))}
    </div>
  );
}
