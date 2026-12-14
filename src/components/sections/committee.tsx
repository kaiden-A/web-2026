import { CommitteeFilter } from "@/components/sections/committee-filter";
import { PhotoButton } from "@/components/site/photo-dialog";
import { chapters } from "@/data/chapters";
import { committeeMembers } from "@/data/content";
import { committeePhotos } from "@/data/images";

const chapterForBase = (base: string) =>
  chapters.find((chapter) => chapter.city === base)?.name ?? "";

export function CommitteeSection({
  showPageLink = false,
}: {
  showPageLink?: boolean;
}) {
  const members = committeeMembers.map((member) => ({
    ...member,
    chapter: chapterForBase(member.uk_base),
  }));

  return (
    <section
      className="committee section edge-top"
      id="committee"
      aria-labelledby="committee-title"
    >
      <div className="wrap">
        <CommitteeFilter
          members={members.map((member) => ({
            name: member.name,
            chapter: member.chapter,
          }))}
          chapterNames={chapters.map((chapter) => chapter.name)}
          showPageLink={showPageLink}
        >
          {members.map((member) => {
            const photo = committeePhotos[member.name];
            return (
              <article
                className="member"
                data-chapter={member.chapter}
                data-reveal
                id={`member-${member.slug}`}
                key={member.slug}
              >
                <div className="member__portrait">
                  {photo ? (
                    <PhotoButton
                      {...photo}
                      sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw"
                      loading="lazy"
                    />
                  ) : null}
                  <span className="member__place">
                    {member.hometown} → {member.uk_base}
                  </span>
                </div>
                <div className="member__body">
                  <p className="member__role">{member.role}</p>
                  <h3 className="member__name">{member.name}</h3>
                  <p className="member__meta">
                    Hometown {member.hometown} · UK base {member.uk_base}
                  </p>
                  <p className="member__bio">{member.bio}</p>
                  <blockquote className="member__quote">
                    “{member.quote}”
                  </blockquote>
                </div>
              </article>
            );
          })}
        </CommitteeFilter>
      </div>
    </section>
  );
}
