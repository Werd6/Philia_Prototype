import { FACEBOOK, INSTAGRAM, LINKEDIN, TIKTOK } from "@/lib/content";

const ICONS = {
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5Z" />,
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      <path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.5 1-2.5 2.3-2.5S16 11.3 16 13v3" />
    </>
  ),
  tiktok: (
    <>
      <path d="M14.2 4v9.1a3.7 3.7 0 1 1-2.6-3.5" />
      <path d="M14.2 7.2c1.4 1.2 3.2 1.9 5.1 2" />
    </>
  ),
};

const LINKS: { name: string; icon: keyof typeof ICONS; href: string }[] = [
  { name: "Instagram", icon: "instagram", href: INSTAGRAM },
  { name: "Facebook", icon: "facebook", href: FACEBOOK },
  { name: "LinkedIn", icon: "linkedin", href: LINKEDIN },
  { name: "TikTok", icon: "tiktok", href: TIKTOK },
];

export default function SocialLinks() {
  return (
    <ul className="socials" aria-label="Social media">
      {LINKS.map((l) => (
        <li key={l.name}>
          <a href={l.href} rel="noopener" aria-label={l.name} title={l.name}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {ICONS[l.icon]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
