import { PhotoButton } from "@/components/site/photo-dialog";
import type { CommitteeMember } from "@/data/content";
import { committeePhotos } from "@/data/images";

export function ProfileCard({ member }: { member: CommitteeMember }) {
  const photo = committeePhotos[member.name];

  return (
    <article className="profile-card">
      <div className="profile-card__portrait">
        {photo ? (
          <PhotoButton
            {...photo}
            sizes="(max-width: 700px) 30vw, 160px"
            loading="lazy"
          />
        ) : null}
      </div>
      <div>
        <p className="profile-card__role">{member.role}</p>
        <h3 className="profile-card__name">{member.name}</h3>
        <p className="profile-card__meta">
          {member.hometown} → {member.uk_base}
        </p>
        <p className="profile-card__bio">{member.bio}</p>
      </div>
    </article>
  );
}
