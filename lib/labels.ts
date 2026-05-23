import type { RoundFormat, SkillLevel } from "./types";

export const formatLabels: Record<RoundFormat, string> = {
  singles: "Singles",
  doubles: "Doubles",
  scramble: "Scramble",
};

export const skillLabels: Record<SkillLevel, string> = {
  nybegynner: "Nybegynner",
  mellom: "Mellom",
  avansert: "Avansert",
  pro: "Pro",
};
