"use client";
import { ProjectData } from "@/types/types";
import OpenCutImage from "/public/projects/opencut.jpg";
import GitCodersImage from "/public/projects/gitcoders-v2.png";
import MoreprojectsImage from "/public/projects/prjs.jpg";
import VsCodeImage from "/public/projects/vscode.jpg";
import { useT } from "next-i18next/client";
import { projects } from "./projects-data";

const images = [OpenCutImage, GitCodersImage, VsCodeImage, MoreprojectsImage] as const;
const colors = [
  ["#F1F5F9", "#E0F2FE", "#D1FAE5"],
  ["#F1F5F9", "#E0F2FE", "#EDE9FE", "#D1FAE5"],
  ["#DBEAFE", "#FED7AA", "#D1FAE5"],
  [],
];

export function useProjects(): ProjectData[] {
  const { t } = useT("home");
  return projects.map((p, i) => ({
    title: p.title === "See all projects" ? t("See All Projects") : p.title,
    image: images[i],
    link: p.link,
    tags: p.tags?.map((label, idx) => ({ label, color: colors[i]?.[idx] || "#F1F5F9" })),
    target: p.note ? "_blank" : undefined,
    cta: p.note ? t("View More") : undefined,
  }));
}
