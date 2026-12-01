import Image from "next/image";
import type { MasjidPhoto } from "@/data/masjid-archive-media";

export function MasjidPhotoThumbnail({ photo }: { photo?: MasjidPhoto }) {
  if (!photo) {
    return (
      <span className="inline-flex h-12 w-16 shrink-0 items-center justify-center rounded-sm border border-rule bg-paper-soft px-1 text-center text-xs leading-tight text-ink-muted">
        Image not available
      </span>
    );
  }

  return (
    <Image
      src={photo.src}
      alt=""
      width={64}
      height={48}
      unoptimized
      loading="lazy"
      className="h-12 w-16 shrink-0 rounded-sm border border-rule object-cover"
    />
  );
}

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
