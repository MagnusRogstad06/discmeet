export type RoundFormat = "singles" | "doubles" | "scramble";

export type SkillLevel = "nybegynner" | "mellom" | "avansert" | "pro";

export interface Round {
  id: string;
  playerName: string;
  courseName: string;
  time: string;
  format: RoundFormat;
  skillLevel: SkillLevel;
  spotsLeft?: number;
}
