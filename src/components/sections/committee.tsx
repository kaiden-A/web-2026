import { CommitteeFilter } from "@/components/sections/committee-filter";
import { chapters } from "@/data/chapters";
import { committeeMembers } from "@/data/content";
import { portraits } from "@/data/svg";

const chapterForBase = (base: string) =>
  chapters.find((chapter) => chapter.city === base)?.name ?? "";

const portraitForName: Record<string, string> = {
  "Haris Iskandar": "haris",
  "Tan Mei Ling": "meiLing",
  "Kavitha Ramasamy": "kavitha",
  "Adam Zulkifli": "adam",
  "Siti Hajar Kamal": "sitiHajar",
  "Daniel Wong Jun Hao": "daniel",
  "Arvin Raj Selvam": "arvin",
  "Jessica Anak Linggi": "jessica",
};

export function CommitteeSection() {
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
        >
          {members.map((member) => (
            <article
              className="member"
              data-chapter={member.chapter}
              data-reveal
              id={`member-${member.slug}`}
              key={member.slug}
            >
              <div className="member__portrait">
                <div
                  dangerouslySetInnerHTML={{
                    __html: portraits[portraitForName[member.name]] ?? "",
                  }}
                />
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
          ))}
        </CommitteeFilter>
      </div>
    </section>
  );
}
