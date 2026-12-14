export interface PhotoAsset {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

/**
 * AI-generated images of fictional people and places. Keep the disclosure
 * copy beside every slot and in the shared photo viewer.
 */

export const committeePhotos: Record<string, PhotoAsset> = {
  "Haris Iskandar": {
    src: "/assets/images/committee-haris.jpg",
    alt: "Portrait of Haris Iskandar, a fictional Malaysian civil engineer in London.",
    caption:
      "Haris Iskandar, a fictional Malaysian civil engineer in London.",
    width: 1000,
    height: 1250,
  },
  "Tan Mei Ling": {
    src: "/assets/images/committee-mei-ling.jpg",
    alt: "Portrait of Tan Mei Ling, a fictional Malaysian pharmacist in Birmingham.",
    caption:
      "Tan Mei Ling, a fictional Malaysian pharmacist in Birmingham.",
    width: 1000,
    height: 1250,
  },
  "Kavitha Ramasamy": {
    src: "/assets/images/committee-kavitha.jpg",
    alt: "Portrait of Kavitha Ramasamy, a fictional Malaysian solicitor in Manchester.",
    caption:
      "Kavitha Ramasamy, a fictional Malaysian solicitor in Manchester.",
    width: 1000,
    height: 1250,
  },
  "Adam Zulkifli": {
    src: "/assets/images/committee-adam.jpg",
    alt: "Portrait of Adam Zulkifli, a fictional Malaysian accountant in Glasgow.",
    caption: "Adam Zulkifli, a fictional Malaysian accountant in Glasgow.",
    width: 1000,
    height: 1250,
  },
  "Siti Hajar Kamal": {
    src: "/assets/images/committee-siti-hajar.jpg",
    alt: "Portrait of Siti Hajar Kamal, a fictional Malaysian PhD researcher in Leeds.",
    caption:
      "Siti Hajar Kamal, a fictional Malaysian PhD researcher in Leeds.",
    width: 1000,
    height: 1250,
  },
  "Daniel Wong Jun Hao": {
    src: "/assets/images/committee-daniel.jpg",
    alt: "Portrait of Daniel Wong Jun Hao, a fictional Malaysian NHS nurse in Cardiff.",
    caption:
      "Daniel Wong Jun Hao, a fictional Malaysian NHS nurse in Cardiff.",
    width: 1000,
    height: 1250,
  },
  "Arvin Raj Selvam": {
    src: "/assets/images/committee-arvin.jpg",
    alt: "Portrait of Arvin Raj Selvam, a fictional Malaysian event producer in London.",
    caption:
      "Arvin Raj Selvam, a fictional Malaysian event producer in London.",
    width: 1000,
    height: 1250,
  },
  "Jessica Anak Linggi": {
    src: "/assets/images/committee-jessica.jpg",
    alt: "Portrait of Jessica Anak Linggi, a fictional East Malaysian marketing manager in Bristol.",
    caption:
      "Jessica Anak Linggi, a fictional East Malaysian marketing manager in Bristol.",
    width: 1000,
    height: 1250,
  },
};

export const historyPhotos: Record<number, PhotoAsset> = {
  1998: {
    src: "/assets/images/history-1998-bloomsbury.jpg",
    alt: "A group of Malaysian postgraduate students around a desktop computer in a 1990s London student kitchen.",
    caption:
      "A group of Malaysian postgraduate students around a desktop computer in a 1990s London student kitchen.",
    width: 1600,
    height: 1067,
  },
  2001: {
    src: "/assets/images/history-2001-festival.jpg",
    alt: "A packed north London church hall in 2001 with a Malaysian community feast.",
    caption:
      "A packed north London church hall in 2001 with a Malaysian community feast.",
    width: 1600,
    height: 1067,
  },
  2006: {
    src: "/assets/images/history-2006-network.jpg",
    alt: "Malaysian community organisers planning around a map in a British community hall.",
    caption:
      "Malaysian community organisers planning around a map in a British community hall.",
    width: 1600,
    height: 1067,
  },
  2012: {
    src: "/assets/images/history-2012-welfare.jpg",
    alt: "A volunteer taking a helpline call at a community desk.",
    caption: "A volunteer taking a helpline call at a community desk.",
    width: 1600,
    height: 1067,
  },
  2017: {
    src: "/assets/images/history-2017-arrival.jpg",
    alt: "A new Malaysian student with a suitcase being met at a UK train station.",
    caption:
      "A new Malaysian student with a suitcase being met at a UK train station.",
    width: 1600,
    height: 1067,
  },
  2020: {
    src: "/assets/images/history-2020-home.jpg",
    alt: "A cosy living room with a laptop showing a virtual Malaysian gathering.",
    caption:
      "A cosy living room with a laptop showing a virtual Malaysian gathering.",
    width: 1600,
    height: 1067,
  },
  2023: {
    src: "/assets/images/history-2023-field.jpg",
    alt: "A crowded Malaysian food festival under string lights in a London park.",
    caption:
      "A crowded Malaysian food festival under string lights in a London park.",
    width: 1600,
    height: 1067,
  },
  2026: {
    src: "/assets/images/history-2026-associations.jpg",
    alt: "A modern group portrait of Malaysian community members in a bright hall.",
    caption:
      "A modern group portrait of Malaysian community members in a bright hall.",
    width: 1600,
    height: 1067,
  },
};

export const festivalPhotos = {
  nightMarket: {
    src: "/assets/images/festival-night-market.jpg",
    alt: "A Malaysian night market in a London park under warm string lights.",
    caption: "Pasar malam: food stalls and string lights after 18:00.",
    width: 1600,
    height: 1067,
  },
  satay: {
    src: "/assets/images/festival-satay.jpg",
    alt: "Satay skewers grilling over charcoal at a night market.",
    caption: "Satay over charcoal, brushed with peanut sauce.",
    width: 1000,
    height: 1250,
  },
} satisfies Record<string, PhotoAsset>;

export const storyPhotos = {
  aina: {
    src: "/assets/images/story-aina.jpg",
    alt: "Aina, a fictional 19-year-old Malaysian student in Leeds.",
    caption: "Aina, 19, in her Leeds student kitchen.",
    width: 1000,
    height: 1250,
  },
  ravi: {
    src: "/assets/images/story-ravi.jpg",
    alt: "Ravi, a fictional 42-year-old Malaysian parent in Manchester.",
    caption: "Ravi, 42, at a Malaysian festival in Manchester.",
    width: 1000,
    height: 1250,
  },
} satisfies Record<string, PhotoAsset>;

export const involvedPhotos = {
  member: {
    src: "/assets/images/involved-member.jpg",
    alt: "A new member being welcomed at a London chapter coffee meetup.",
    caption: "A new member is welcomed at a London chapter coffee meetup.",
    width: 1200,
    height: 900,
  },
  volunteer: {
    src: "/assets/images/involved-volunteer.jpg",
    alt: "Volunteers serving food at a Malaysian festival stall.",
    caption: "Volunteers serving nasi lemak at a festival stall.",
    width: 1200,
    height: 900,
  },
  affiliate: {
    src: "/assets/images/involved-affiliate.jpg",
    alt: "Association organisers planning together in a community hall.",
    caption: "Association organisers planning an event together.",
    width: 1200,
    height: 900,
  },
  partner: {
    src: "/assets/images/involved-partner.jpg",
    alt: "A restaurant owner and community organiser talking in a warm kitchen.",
    caption: "A restaurant owner and a community organiser before service.",
    width: 1200,
    height: 900,
  },
} satisfies Record<string, PhotoAsset>;
