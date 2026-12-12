export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  group: string;
}

export const faqGroups = [
  "About Rantau UK",
  "Network and membership",
  "Festival Rantau 2027",
  "This demo",
] as const;

export const faqs: FaqItem[] = [
  {
    id: "what-is-rantau-uk",
    group: "About Rantau UK",
    question: "What is Rantau UK?",
    answer:
      "Rantau UK is a fictional Malaysian diaspora network created as a demonstration for the WEB '26 hackathon. In the story, it connects Malaysian students, families and professionals across Britain through seven regional chapters and 42 affiliated community associations. It is volunteer-run, free to join, and based in London with chapters from Aberdeen to Plymouth.",
  },
  {
    id: "is-rantau-uk-real",
    group: "About Rantau UK",
    question: "Is Rantau UK a real organisation?",
    answer:
      "No. Rantau UK, its people, history, figures, venues and contact details are invented for the WEB '26 hackathon. Every page carries a visible demo notice, and the site does not represent a real organisation. The forms send and store nothing.",
  },
  {
    id: "anak-rantau-meaning",
    group: "About Rantau UK",
    question: "What does anak rantau mean?",
    answer:
      "Anak rantau means a person who has left home to build a life elsewhere. It comes from merantau, the act of leaving home to find your way in the world. In this demo, the term describes Malaysians living in Britain, including students, families and professionals.",
  },
  {
    id: "who-is-it-for",
    group: "About Rantau UK",
    question: "Who is Rantau UK for?",
    answer:
      "The fictional network is for anyone with a connection to Malaysia who lives, studies or works in Britain: students arriving for their first term, families putting down roots, professionals between two countries, and the organisers of campus societies and regional associations.",
  },
  {
    id: "where-does-it-operate",
    group: "About Rantau UK",
    question: "Where does Rantau UK operate?",
    answer:
      "In the story, Rantau UK is based in London with seven regional chapters: London & South East, Midlands, North West, Yorkshire & North East, Scotland, Wales and South West. Its 42 affiliated associations stretch from Aberdeen to Plymouth.",
  },
  {
    id: "chapters-and-associations",
    group: "Network and membership",
    question: "How many chapters and associations does Rantau UK have?",
    answer:
      "Seven regional chapters and 42 affiliated associations, with 5,800+ registered members in the fictional brief. Every role is unpaid and the network is 100% volunteer-run.",
  },
  {
    id: "membership-cost",
    group: "Network and membership",
    question: "How much does membership cost?",
    answer:
      "Membership is free. The fictional network is volunteer-run and every committee role is unpaid. The demo join form does not create an account and does not collect personal data.",
  },
  {
    id: "how-to-join",
    group: "Network and membership",
    question: "How do I join Rantau UK?",
    answer:
      "Choose the demo 'Join free' button, enter a name and email, and pick the nearest chapter. The form validates locally and shows a success message, but nothing is sent or stored. In a real network, the next step would be an introduction to the nearest chapter and, for students, an Arrival Buddy.",
  },
  {
    id: "arrival-buddy",
    group: "Network and membership",
    question: "What is the Arrival Buddy scheme?",
    answer:
      "The Arrival Buddy scheme pairs a new Malaysian student with someone who has already been through their first British winter. In the story it is run from the Yorkshire & North East chapter by Students & Youth Director Siti Hajar Kamal, who once signed up to the scheme herself.",
  },
  {
    id: "welfare-desk",
    group: "Network and membership",
    question: "What support does the welfare desk offer?",
    answer:
      "The fictional welfare desk began in 2012 with a helpline and a small hardship fund after volunteers helped a student through a family emergency. The Welfare Director, Daniel Wong Jun Hao, organises the volunteer helpline rota from Cardiff. The site itself offers no real support service.",
  },
  {
    id: "festival-dates",
    group: "Festival Rantau 2027",
    question: "When and where is Festival Rantau 2027?",
    answer:
      "Festival Rantau 2027 is the 27th edition of the fictional festival. It runs Saturday 12 and Sunday 13 June 2027, 11:00–21:00 UK time, at Riverside Fields, London — a fictional venue. It is presented as the biggest Malaysian festival in Europe.",
  },
  {
    id: "festival-tickets",
    group: "Festival Rantau 2027",
    question: "How much are Festival Rantau tickets?",
    answer:
      "The fictional ticket tiers are £8 early bird (until 31 March 2027), £12 standard day pass, £30 family pass (2 adults + 3 kids), and free for under-12s. The demo checkout calculates a total but issues no ticket and takes no payment.",
  },
  {
    id: "festival-family",
    group: "Festival Rantau 2027",
    question: "Is Festival Rantau family friendly?",
    answer:
      "Yes. The fictional programme includes Kampung Kids with wau-making, congkak and batik painting for under-12s, a family morning on Sunday, and free entry for under-12s. The demo site does not sell real tickets.",
  },
  {
    id: "riverside-fields-real",
    group: "Festival Rantau 2027",
    question: "Is Riverside Fields a real venue?",
    answer:
      "No. Riverside Fields is a fictional London venue created for the WEB '26 brief. The site plan is an authored illustration, not a real map, and there is no live map embed.",
  },
  {
    id: "volunteer-or-stall",
    group: "Festival Rantau 2027",
    question: "Can I volunteer or apply for a stall?",
    answer:
      "The demo has forms for volunteering, applying for a stall, affiliating an association and partnering. They validate locally and show a success message, but nothing is sent and no one will reply.",
  },
  {
    id: "data-collection",
    group: "This demo",
    question: "Is this website collecting my data?",
    answer:
      "No. This demo has no backend, no analytics, no cookies and no storage. Forms validate in the browser and send nothing. The weekend plan lives in memory only and disappears when the tab closes.",
  },
  {
    id: "why-fictional",
    group: "This demo",
    question: "Why is the site marked as fictional?",
    answer:
      "Because the organisation is invented. The brief requires a visible 'Demo content — fictional organisation' label, and every page carries it. The site is a design and engineering demonstration, not a real community service.",
  },
  {
    id: "what-is-this-demo",
    group: "This demo",
    question: "What is this Next.js demo?",
    answer:
      "The site was rebuilt from a static HTML page into a Next.js App Router application to demonstrate technical SEO, structured data, AI-search-readable content, Core Web Vitals and accessible interaction design. It remains a fictional demonstration.",
  },
];

export const faqsByGroup = faqGroups.map((group) => ({
  group,
  items: faqs.filter((item) => item.group === group),
}));
