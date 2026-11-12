import Image from "next/image";

export default function Photo({
  src,
  alt,
  ratio = "4 / 3",
  className,
  caption,
  fill,
}: {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  caption?: string;
  fill?: boolean;
}) {
  return (
    <div
      className={`photo ${fill ? "photo-fill" : ""} ${className ?? ""}`}
      style={fill ? undefined : { aspectRatio: ratio }}
    >
      <Image src={src} alt={alt} fill sizes="(max-width: 860px) 100vw, (max-width: 1200px) 50vw, 600px" />
      {caption ? <span className="ph-label">{caption}</span> : null}
    </div>
  );
}
