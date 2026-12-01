import Image from "next/image";
import type { MasjidPhoto } from "@/data/masjid-archive-media";

export function MasjidPhotoFigure({ photo }: { photo?: MasjidPhoto }) {
  if (!photo) return <p className="my-3 text-sm text-ink-muted">Image not available.</p>;

  return (
    <figure className="my-4 max-w-xl">
      <Image
        src={photo.src}
        alt={photo.caption}
        width={1000}
        height={750}
        unoptimized
        loading="lazy"
        className="block h-auto max-h-96 w-auto max-w-full rounded-sm border border-rule"
      />
      <figcaption className="mt-2 text-sm text-ink-muted">
        {photo.caption}
        {photo.credit && <> · {photo.credit}</>}
        {" · "}
        <a href={photo.sourceUrl} className="text-tile underline underline-offset-4">Image source</a>
        {photo.license && (
          <> · <a href={photo.license.url} className="text-tile underline underline-offset-4">{photo.license.label}</a></>
        )}
      </figcaption>
    </figure>
  );
}
