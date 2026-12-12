"use client";
import { JobExprienceData } from "@/types/types";
import { useT } from "next-i18next/client";
import { previousJobs, currentJobs } from "./experience-data";

export function usePreviousJobs(): JobExprienceData[] {
  const { t } = useT("home");
  return previousJobs.map((j) => ({
    ...j,
    title: t(j.title),
    location: j.location ? t(j.location) : undefined,
    date: t(j.date),
  }));
}

export function useCurrentJobs(): JobExprienceData[] {
  const { t } = useT("home");
  return currentJobs.map((j) => ({
    ...j,
    title: t(j.title),
    location: j.location ? t(j.location) : undefined,
    date: t(j.date),
  }));
}
