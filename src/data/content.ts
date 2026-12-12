import raw from "../../content.json";

/**
 * content.json is the supplied source of truth for every factual claim.
 * New prose may explain these facts, but must not invent new numbers,
 * people, dates, venues or contact details.
 */
export const content = raw;
export type Content = typeof raw;

export const committeeSlug = (name: string) =>
  name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const committeeMembers = content.committee.members.map((member) => ({
  ...member,
  slug: committeeSlug(member.name),
}));

export type CommitteeMember = (typeof committeeMembers)[number];
