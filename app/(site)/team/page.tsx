import type { Metadata } from "next";
import Photo from "@/components/Photo";
import Placeholder from "@/components/Placeholder";
import { CtaBand, PageHero, SectionHead, VideoPoster } from "@/components/Blocks";
import { BOARD, PHOTOS, TEAM, TEAM_INTRO } from "@/lib/content";

export const metadata: Metadata = { title: "Our Team" };

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Meet our team"
        title={<>The women <em>behind the table.</em></>}
        intro={TEAM_INTRO}
        scene="portrait"
        tone="lavender"
        label="Team portrait"
        photo={PHOTOS["studio-founders"]}
        position="center 32%"
      />

      <section className="section">
        <div className="wrap split">
          <VideoPoster
            label="Welcome message video"
            caption="A welcome from our Executive Director — video coming soon."
            tone="lavender"
            photo={PHOTOS["masego-headshot"]}
            position="center"
          />
          <div>
            <p className="eyebrow">A welcome</p>
            <h2>From our Executive Director</h2>
            <p className="lede">
              A short welcome from Masego Brown will live here once the video is ready. Until then, these are the six
              founders who said yes to building Philia together.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow="Leadership" title="Our founders" center />
          <div className="grid grid-3">
            {TEAM.map((m) => {
              const photo = m.photo ? PHOTOS[m.photo] : null;
              return (
                <article key={m.name} className="team-card">
                  {photo ? (
                    <Photo src={photo.src} alt={photo.alt} ratio="4 / 5" position="center" />
                  ) : (
                    <Placeholder scene="portrait" tone={m.tone} label="Headshot coming soon" ratio="4 / 5" />
                  )}
                  <h3>{m.name}</h3>
                  <p className="team-role">{m.role}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="board" className="section anchor">
        <div className="wrap">
          <SectionHead
            eyebrow="Governance"
            title="Board of directors"
            intro="Nine seats. Names and photos will be added when the roster is confirmed."
            center
          />
          <ul className="board">
            {BOARD.map((m) => (
              <li key={m.role} className="board-seat">
                <Placeholder scene="portrait" tone={m.tone} label="Headshot" ratio="1 / 1" hideLabel className="board-photo" />
                <div>
                  <p className="board-name">{m.name}</p>
                  <p className="board-role">{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Lend your gifts."
        text="Share your time, skills, and networks with the women around this table."
        actions={[
          { href: "/get-involved#volunteer", label: "Volunteer", primary: true },
          { href: "/get-involved#partner", label: "Partner with us" },
        ]}
      />
    </>
  );
}
