import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Icon, PageHero, PartnerLogo, PathwayCard, SectionHead } from "@/components/Blocks";
import { CONTACT_INTRO, EMAIL, GET_INVOLVED_INTRO, INSTAGRAM, PARTNERS, PATHS, PHOTOS } from "@/lib/content";

export const metadata: Metadata = { title: "Get Involved" };

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title={<>There’s a seat <em>for you.</em></>}
        intro={GET_INVOLVED_INTRO}
        scene="gathering"
        tone="blush"
        label="An open chair at the table"
        photo={PHOTOS["dinner-table"]}
      />

      <section className="section">
        <div className="wrap">
          <div className="grid grid-4">
            {PATHS.map((p) => (
              <PathwayCard
                key={p.id}
                id={p.id}
                icon={<Icon name={p.icon} />}
                title={p.title}
                text={p.text}
                cta={p.cta}
                href={p.id === "attend" ? "/programs#upcoming" : "#contact"}
                featured={p.featured}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead
            eyebrow="Our partners"
            title="Walking alongside us"
            intro="Logos will be added once each organization confirms we may use them."
          />
          <div className="partners">
            {PARTNERS.map((name, i) => (
              <PartnerLogo key={name} name={name} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section anchor">
        <div className="wrap contact">
          <div>
            <p className="eyebrow">Say hello</p>
            <h2>Let’s talk.</h2>
            <p className="lede">{CONTACT_INTRO}</p>
            <ul className="contact-list">
              <li>
                <span>Email</span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <span>Instagram</span>
                <a href={INSTAGRAM} rel="noopener">
                  @philia.inc
                </a>
              </li>
              <li>
                <span>Where we began</span>
                Omaha, Nebraska
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
