import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { CtaBand, Icon, PageHero, SectionHead } from "@/components/Blocks";
import {
  ABOUT_BELONGING,
  ABOUT_INTRO,
  HISTORY_HEADING,
  HISTORY_SECTIONS,
  HISTORY_TITLE,
  MISSION,
  NAME_MEANING,
  PHOTOS,
  STUDIES,
  STUDIES_MODEL,
  STUDIES_NOTE,
  VALUES,
  VISION,
} from "@/lib/content";

export const metadata: Metadata = { title: "About" };

const STORY_PHOTOS = [
  {
    src: PHOTOS["masego-headshot"].src,
    alt: PHOTOS["masego-headshot"].alt,
    caption: PHOTOS["masego-headshot"].caption,
  },
  {
    src: PHOTOS["studio-duo"].src,
    alt: PHOTOS["studio-duo"].alt,
    caption: PHOTOS["studio-duo"].caption,
  },
  {
    src: PHOTOS["studio-group"].src,
    alt: PHOTOS["studio-group"].alt,
    caption: PHOTOS["studio-group"].caption,
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Philia"
        title={<>More than a community. <em>A place to belong.</em></>}
        intro={ABOUT_INTRO}
        scene="portrait"
        tone="plum"
        label="Philia founders"
        photo={PHOTOS["studio-founders"]}
        position="center 28%"
      />

      <section id="story" className="section">
        <div className="wrap">
          <article className="story">
            <header className="story-head">
              <p className="eyebrow">Our history</p>
              <h2>{HISTORY_HEADING}</h2>
              <p className="lede">{HISTORY_TITLE}</p>
            </header>

            {HISTORY_SECTIONS.map((section, i) => {
              const photo = STORY_PHOTOS[i];
              const last = i === HISTORY_SECTIONS.length - 1;
              return (
                <div key={section.heading ?? "opening"} className="story-block">
                  <div className="story-copy">
                    {section.heading ? <h3>{section.heading}</h3> : null}
                    {section.paras.map((p) =>
                      last && p === "Belong. Connect. Thrive." ? (
                        <p key={p} className="story-close">
                          {p}
                        </p>
                      ) : (
                        <p key={p.slice(0, 48)}>{p}</p>
                      ),
                    )}
                  </div>
                  {photo ? (
                    <figure className="story-figure">
                      <Photo src={photo.src} alt={photo.alt} caption={photo.caption} ratio="3 / 2" />
                    </figure>
                  ) : null}
                </div>
              );
            })}
          </article>
        </div>
      </section>

      <section id="why" className="section bg-white anchor">
        <div className="wrap split reverse">
          <div>
            <Photo src={PHOTOS["abide-5k"].src} alt={PHOTOS["abide-5k"].alt} caption={PHOTOS["abide-5k"].caption} ratio="5 / 4" />
          </div>
          <div>
            <p className="eyebrow">Our vision</p>
            <h2>
              <em>Philia</em> means deep, loyal friendship.
            </h2>
            <p className="lede">{VISION}</p>
            <p>{NAME_MEANING}</p>
          </div>
        </div>
      </section>

      <section className="section bg-plum center">
        <div className="wrap">
          <p className="eyebrow">Our mission</p>
          <p className="mission">{MISSION}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Belong. Connect. Thrive." title="Why this work matters" />
          <div className="story-copy">
            {ABOUT_BELONGING.map((p) =>
              p.startsWith("The World Health Organization") ? (
                <p key={p.slice(0, 40)}>
                  <a href="#studies">The World Health Organization and numerous migration studies</a> identify social
                  connectedness as one of the strongest predictors of immigrant well-being and successful integration.
                </p>
              ) : (
                <p key={p.slice(0, 40)}>{p}</p>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow="Our values" title="What we hold to" center />
          <div className="grid grid-4">
            {VALUES.map((v) => (
              <article key={v.title} className="value">
                <div className="value-icon">
                  <Icon name={v.icon} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="studies" className="section anchor">
        <div className="wrap">
          <SectionHead
            eyebrow="Studies that support our work"
            title="Social connectedness matters"
            intro={STUDIES_NOTE}
          />
          <p>
            <a href={STUDIES_MODEL.href} rel="noopener">
              {STUDIES_MODEL.label}
            </a>
          </p>
          <ul className="studies">
            {STUDIES.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <span>{s.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Come as you are."
        text="Join a gathering, volunteer, or walk with us as we keep building a table with room for every woman."
        actions={[
          { href: "/programs#upcoming", label: "Attend an event", primary: true },
          { href: "/get-involved", label: "Get involved" },
        ]}
      />
    </>
  );
}
