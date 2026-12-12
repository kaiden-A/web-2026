export interface Chapter {
  slug: string;
  name: string;
  mapLabel: string;
  city: string;
  region: string;
  x: string;
  y: string;
  description: string;
  longDescription: string;
  memberSlugs: string[];
}

export const chapters: Chapter[] = [
  {
    slug: "london-south-east",
    name: "London & South East",
    mapLabel: "London",
    city: "London",
    region: "London and the South East",
    x: "55%",
    y: "77.6%",
    description:
      "Where six students started a mailing list in 1998. Home chapter of the President and the Festival Director.",
    longDescription:
      "The chapter where Rantau UK began. Six Malaysian postgraduate students started a mailing list in Bloomsbury in 1998; today the President and the Festival Director are both based in London. The chapter covers the capital and the South East and connects the network's largest concentration of students, families and professionals.",
    memberSlugs: ["haris-iskandar", "arvin-raj-selvam"],
  },
  {
    slug: "midlands",
    name: "Midlands",
    mapLabel: "Midlands",
    city: "Birmingham",
    region: "the Midlands",
    x: "43.1%",
    y: "67.1%",
    description:
      "The family programme was built here from scratch, led by our Vice President.",
    longDescription:
      "The Midlands chapter is where the family programme was built from scratch by Vice President Tan Mei Ling. Based around Birmingham, it connects Malaysian families, students and professionals across the region and feeds into the national network of 42 associations.",
    memberSlugs: ["tan-mei-ling"],
  },
  {
    slug: "north-west",
    name: "North West",
    mapLabel: "North West",
    city: "Manchester",
    region: "the North West of England",
    x: "38.5%",
    y: "57.7%",
    description:
      "A solicitor keeps 42 associations talking, and parents say the festival feels like balik kampung.",
    longDescription:
      "The North West chapter is home to Secretary-General Kavitha Ramasamy, who keeps 42 associations talking to each other. Based around Manchester, it links campus societies, regional associations and families across the north-west of England.",
    memberSlugs: ["kavitha-ramasamy"],
  },
  {
    slug: "yorkshire-north-east",
    name: "Yorkshire & North East",
    mapLabel: "Yorkshire & NE",
    city: "Leeds",
    region: "Yorkshire and the North East",
    x: "46.4%",
    y: "49.3%",
    description:
      "The Arrival Buddy scheme is run from here by the student who once signed up to it.",
    longDescription:
      "The Yorkshire & North East chapter is where the Arrival Buddy scheme is run by Students & Youth Director Siti Hajar Kamal, the student who once signed up to it herself. Based around Leeds, it pairs new arrivals with someone who has already been through their first British winter.",
    memberSlugs: ["siti-hajar-kamal"],
  },
  {
    slug: "scotland",
    name: "Scotland",
    mapLabel: "Scotland",
    city: "Glasgow",
    region: "Scotland",
    x: "27.9%",
    y: "24%",
    description:
      "Community iftars and a treasurer who makes every pound count.",
    longDescription:
      "The Scotland chapter is home to Treasurer Adam Zulkifli and its community iftars. Based around Glasgow, it connects Malaysian students, families and professionals across Scotland to the wider UK network.",
    memberSlugs: ["adam-zulkifli"],
  },
  {
    slug: "wales",
    name: "Wales",
    mapLabel: "Wales",
    city: "Cardiff",
    region: "Wales",
    x: "30.6%",
    y: "69.2%",
    description:
      "An NHS nurse organises the volunteer helpline rota from Cardiff.",
    longDescription:
      "The Wales chapter is where Welfare Director Daniel Wong Jun Hao, an NHS nurse, organises the volunteer helpline rota from Cardiff. It connects Malaysians across Wales to the network's welfare support and national events.",
    memberSlugs: ["daniel-wong-jun-hao"],
  },
  {
    slug: "south-west",
    name: "South West",
    mapLabel: "South West",
    city: "Bristol",
    region: "the South West of England",
    x: "32.5%",
    y: "87%",
    description:
      "A Sarawak marketing manager makes sure East Malaysia is always on the stage.",
    longDescription:
      "The South West chapter is home to Partnerships & Comms Director Jessica Anak Linggi, a marketing manager from Sarawak based in Bristol. It makes sure East Malaysia is represented on the national stage and connects members across the south-west.",
    memberSlugs: ["jessica-anak-linggi"],
  },
];

export const getChapter = (slug: string) =>
  chapters.find((chapter) => chapter.slug === slug);

export const chapterNames = chapters.map((chapter) => chapter.name);
