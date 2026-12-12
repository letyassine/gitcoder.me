export type Project = {
  title: string;
  link: string;
  tags?: string[];
  note?: string;
};

export const projects: Project[] = [
  {
    title: "Opencut",
    link: "https://opencut.app",
    tags: ["Next.js", "Tailwind CSS", "Open Source"],
  },
  {
    title: "Gitcoders",
    link: "https://v2.gitcoder.me",
    tags: ["Next.js", "Tailwind CSS", "UI/UX", "Open Source"],
  },
  {
    title: "HTMLSemanticRecipes",
    link: "https://marketplace.visualstudio.com/items?itemName=gitcoder.vsc-html-semantic-recipes",
    tags: ["VS Code", "HTML", "Open Source"],
  },
  {
    title: "See all projects",
    link: "https://github.com/letyassine?tab=repositories",
    note: "More projects on GitHub",
  },
];
