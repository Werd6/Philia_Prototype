import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { CtaBand, Icon, PageHero, SectionHead } from "@/components/Blocks";
import {
  ABOUT_BELONGING,
  ABOUT_INTRO,
  HISTORY_PARAS,
  MISSION,
  NAME_MEANING,
  PHOTOS,
  STUDIES,
  VALUES,
  VISION,
} from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Philia"
        title={<>More than a community. <em>A place to belong.</em></>}
        intro={ABOUT_INTRO}
        scene="portrait"
        tone="plum"
        label="Founder at a Philia gathering"
        photo={PHOTOS.gathering}
      />

      <section id="story" className="section">
        <div className="wrap split">
          <div className="split-media">
            <Photo src={PHOTOS["philia-dinner"].src} alt={PHOTOS["philia-dinner"].alt} caption={PHOTOS["philia-dinner"].caption} ratio="4 / 5" />
            <Photo
              src={PHOTOS.picnic.src}
              alt={PHOTOS.picnic.alt}
              caption={PHOTOS.picnic.caption}
              ratio="1 / 1"
              className="ph-accent"
            />
          </div>
          <div>
            <p className="eyebrow">Our history</p>
            <h2>Six stories, one shared vision.</h2>
            <div className="history-copy">
              {HISTORY_PARAS.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </div>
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
            intro="Research across public health and migration studies points to belonging as a predictor of well-being. These are the references that inform Philia’s approach."
          />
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
