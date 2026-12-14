import { PhotoButton } from "@/components/site/photo-dialog";
import { festivalPhotos } from "@/data/images";

export function FestivalGallery() {
  return (
    <div
      className="festival-gallery"
      role="group"
      aria-label="Festival Rantau photographs"
    >
      <figure className="festival-shot festival-shot--wide">
        <div className="festival-shot__frame">
          <PhotoButton
            {...festivalPhotos.nightMarket}
            sizes="(max-width: 860px) 100vw, 58vw"
            loading="lazy"
          />
        </div>
        <figcaption>{festivalPhotos.nightMarket.caption}</figcaption>
      </figure>
      <figure className="festival-shot festival-shot--tall">
        <div className="festival-shot__frame">
          <PhotoButton
            {...festivalPhotos.satay}
            sizes="(max-width: 860px) 100vw, 32vw"
            loading="lazy"
          />
        </div>
        <figcaption>{festivalPhotos.satay.caption}</figcaption>
      </figure>
      <p className="festival-gallery__note">
        AI-generated images of a fictional festival.
      </p>
    </div>
  );
}
