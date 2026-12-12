export type Job = {
  title: string;
  companyName?: string;
  companyLink?: string;
  location?: string;
  date: string;
};

export const previousJobs: Job[] = [
  {
    title: "Senior Frontend Developer",
    companyName: "ValueEQ",
    companyLink: "https://www.valueeq.com/",
    location: "Remote",
    date: "Dec 2024 – Apr 2026",
  },
  {
    title: "Senior Frontend Developer",
    companyName: "Codia",
    companyLink: "https://www.codiadev.it/",
    location: "Remote",
    date: "Apr 2024 – Nov 2024",
  },
  {
    title: "Full–Stack Instructor",
    companyName: "GoMyCode",
    companyLink: "https://gomycode.com/",
    location: "Casablanca, Morocco",
    date: "Oct 2022 – Apr 2024",
  },
  {
    title: "Frontend Developer",
    companyName: "Blocks BV",
    companyLink: "https://www.blocxs.one/",
    location: "Remote",
    date: "Jul 2022 – Oct 2022",
  },
];

export const currentJobs: Job[] = [
  {
    title: "Web Developer",
    companyName: "Melodica",
    companyLink: "https://www.melodica.ae/",
    location: "On Site",
    date: "Nov 2026 – Present",
  },
  {
    title: "Public speaker & Content creator",
    date: "2021 – Present",
  },
];
