import type { CommitteeMember } from "@/data/content";
import { portraits } from "@/data/svg";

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

export function ProfileCard({ member }: { member: CommitteeMember }) {
  return (
    <article className="profile-card">
      <div
        className="profile-card__portrait"
        dangerouslySetInnerHTML={{
          __html: portraits[portraitForName[member.name]] ?? "",
        }}
      />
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
