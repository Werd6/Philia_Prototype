import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { CtaBand, PageHero, SectionHead } from "@/components/Blocks";
import { COMING_PROGRAMS, EVENTS_NOTE, INSTAGRAM, PHOTOS, PROGRAMS, PROGRAMS_INTRO } from "@/lib/content";

export const metadata: Metadata = { title: "Programs" };

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title={<>Come back, <em>again and again.</em></>}
        intro={PROGRAMS_INTRO}
        scene="walk"
        tone="lavender"
        label="Walking club on the trail"
        photo={PHOTOS["abide-5k"]}
      />

      <section className="section">
        <div className="wrap">
          <div className="grid grid-3">
            {PROGRAMS.map((p) => {
              const photo = PHOTOS[p.photo];
              return (
                <article key={p.title} className="program-card">
                  <Photo src={photo.src} alt={photo.alt} caption={photo.caption} ratio="4 / 5" />
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {COMING_PROGRAMS.length > 0 ? (
        <section className="section bg-white">
          <div className="wrap">
            <SectionHead eyebrow="Coming next" title="Growing with our community" />
            <div className="coming">
              {COMING_PROGRAMS.map((c) => (
                <div key={c.title} className="coming-item">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <span className="pill">Coming soon</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="upcoming" className="section anchor">
        <div className="wrap">
          <SectionHead eyebrow="Upcoming events" title="Save your seat" intro={EVENTS_NOTE} />
          <p className="events-note">
            Follow{" "}
            <a href={INSTAGRAM} rel="noopener">
              @philia.inc
            </a>{" "}
            for the next date.
          </p>
        </div>
      </section>

      <CtaBand
        title="Share your gifts with us."
        text="Volunteer at a gathering, partner with a program, or help us keep the table set."
        actions={[
          { href: "/get-involved#volunteer", label: "Volunteer", primary: true },
          { href: "/get-involved#partner", label: "Partner with us" },
        ]}
      />
    </>
  );
}
