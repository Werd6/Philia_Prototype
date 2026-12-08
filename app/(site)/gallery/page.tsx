import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import { CtaBand, PageHero } from "@/components/Blocks";
import { PHOTOS } from "@/lib/content";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>Moments <em>worth keeping.</em></>}
        intro="Dinners, workshops, walks, and community events — captions from the Philia photo album."
        scene="celebration"
        tone="pink"
        label="Philia picnic"
        photo={PHOTOS["studio-founders"]}
      />

      <section className="section">
        <div className="wrap">
          <GalleryGrid />
        </div>
      </section>

      <CtaBand
        title="Be in the next photo."
        text="Join a gathering, workshop, or club and be part of the next table."
        actions={[
          { href: "/programs#upcoming", label: "Attend an event", primary: true },
          { href: "/get-involved#attend", label: "Join our community" },
        ]}
      />
    </>
  );
}
