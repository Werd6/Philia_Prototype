import Link from "@/components/Link";
import Photo from "@/components/Photo";
import { CtaBand, Quote, SectionHead, VideoPoster } from "@/components/Blocks";
import {
  CTA_CLOSE,
  EVENTS_NOTE,
  HOME_QUOTE,
  HOME_STRIP,
  INSTAGRAM,
  PHOTOS,
  WELCOME,
  WHAT,
  WHO,
  WHY,
} from "@/lib/content";

const BEATS = [
  { num: "Who we are", title: "A circle of women", href: "/about", link: "Our story", text: WHO, photo: PHOTOS["studio-founders"] },
  { num: "Why we exist", title: "So no one walks alone", href: "/about#why", link: "Why Philia", text: WHY, photo: PHOTOS["philia-dinner"] },
  { num: "What we do", title: "Gather, walk, and share", href: "/programs", link: "Our programs", text: WHAT, photo: PHOTOS["belonging-workshop"] },
];

export default function Home() {
  const hero = PHOTOS.gathering;

  return (
    <>
      <section className="hero">
        <Photo src={hero.src} alt={hero.alt} fill />
        <div className="hero-scrim" />
        <div className="wrap hero-content">
          <h1>
            No immigrant or refugee woman has to <em>walk alone.</em>
          </h1>
          <p className="hero-sub">
            A community where women find meaningful connections, build lasting friendships, and discover the strength that comes from belonging.
          </p>
          <div className="btn-row">
            <Link href="/programs#upcoming" className="btn btn-primary">
              Attend an event
            </Link>
            <Link href="/get-involved#attend" className="btn btn-ghost-light">
              Join our community
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Welcome to Philia" title={<>Friendship, <em>on purpose.</em></>} intro={WELCOME} />
          <div className="grid grid-3">
            {BEATS.map((b) => (
              <article key={b.num} className="beat">
                <Photo src={b.photo.src} alt={b.photo.alt} caption={b.photo.caption} ratio="4 / 5" />
                <div>
                  <p className="beat-num">{b.num}</p>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                  <Link href={b.href} className="text-link">
                    {b.link} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <div className="section-head-row">
            <SectionHead eyebrow="Upcoming events" title="Pull up a chair" intro={EVENTS_NOTE} />
            <a href={INSTAGRAM} className="btn btn-outline" rel="noopener">
              Follow @philia.inc
            </a>
          </div>
          <p className="events-note">No public dates are listed yet. Watch this page and Instagram for the next gathering, workshop, or club.</p>
        </div>
      </section>

      <section className="section bg-plum">
        <div className="wrap split">
          <VideoPoster
            label="Welcome video"
            caption="A two-minute look inside a Philia gathering — video coming soon."
            tone="coral"
            photo={PHOTOS.gathering}
          />
          <div>
            <Quote
              large
              quote={HOME_QUOTE.quote}
              name={HOME_QUOTE.name}
              theme={HOME_QUOTE.theme}
              tone={HOME_QUOTE.tone}
              photo={HOME_QUOTE.avatar ? PHOTOS[HOME_QUOTE.avatar] : undefined}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head-row">
            <SectionHead eyebrow="Moments together" title="A year of showing up" />
            <Link href="/gallery" className="text-link">
              View the gallery <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="strip">
            {HOME_STRIP.map((id) => {
              const p = PHOTOS[id];
              return <Photo key={id} src={p.src} alt={p.alt} caption={p.caption} ratio="3 / 4" />;
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Help keep the table set."
        text={CTA_CLOSE}
        actions={[
          { href: "/get-involved#give", label: "Donate", primary: true },
          { href: "/get-involved#partner", label: "Partner with us" },
        ]}
      />
    </>
  );
}
