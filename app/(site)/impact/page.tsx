import type { Metadata } from "next";
import Link from "@/components/Link";
import Photo from "@/components/Photo";
import WorldMap from "@/components/WorldMap";
import { CtaBand, PageHero, Quote, SectionHead } from "@/components/Blocks";
import { CTA_CLOSE, GALLERY, IMPACT_INTRO, PHOTOS, STATS, STORIES, V2_COUNTRIES } from "@/lib/content";

export const metadata: Metadata = { title: "Impact" };

const COUNT = V2_COUNTRIES.length;

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact"
        title={<>Belonging, <em>made visible.</em></>}
        intro={IMPACT_INTRO}
        scene="community"
        tone="coral"
        label="Community event, wide shot"
        photo={PHOTOS["studio-arch"]}
      />

      <section className="section">
        <div className="wrap center">
          <h2 className="big-claim">
            {COUNT} countries.
            <br />
            <em>One table.</em>
          </h2>
          <WorldMap countries={V2_COUNTRIES} hoverLabels />
          <p className="map-hint">Hover or tap a pin to see the country.</p>
          <ul className="country-list" aria-label="Countries represented">
            {V2_COUNTRIES.map((c) => (
              <li key={c.name}>{c.name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-plum">
        <div className="wrap">
          <SectionHead eyebrow="Our first year" title="What we can count so far" />
          <div className="figures">
            {STATS.map((f) => (
              <div key={f.label} className="figure">
                <p className="figure-num">{f.value}</p>
                <p className="figure-label">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="In their words" title="Stories from our table" center />
          <div className="grid grid-3">
            {STORIES.map((s) => {
              const photo = PHOTOS[s.photo];
              return (
                <article key={s.name} className="story-card">
                  <Photo src={photo.src} alt={photo.alt} caption={photo.caption} ratio="3 / 2" />
                  <Quote
                    quote={s.quote}
                    name={s.name}
                    theme={s.theme}
                    tone={s.tone}
                    photo={s.avatar ? PHOTOS[s.avatar] : undefined}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <div className="section-head-row">
            <SectionHead eyebrow="Gallery" title="Moments from the table" />
            <Link href="/gallery" className="btn btn-outline">
              View the gallery
            </Link>
          </div>
          <div className="grid grid-3">
            {GALLERY.slice(0, 3).map((g) => {
              const photo = PHOTOS[g.photo];
              return <Photo key={g.photo} src={photo.src} alt={photo.alt} caption={g.label} ratio="4 / 3" />;
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Help more women find a seat."
        text={CTA_CLOSE}
        actions={[
          { href: "/get-involved#give", label: "Donate", primary: true },
          { href: "/get-involved#partner", label: "Partner with us" },
        ]}
      />
    </>
  );
}
