import type { Round } from "./types";

export const mockRounds: Round[] = [
  {
    id: "1",
    playerName: "Erik Hansen",
    courseName: "Ekeberg Park",
    time: "I dag · 17:30",
    format: "singles",
    skillLevel: "mellom",
    spotsLeft: 2,
  },
  {
    id: "2",
    playerName: "Ingrid Solberg",
    courseName: "Konnerud",
    time: "I morgen · 10:00",
    format: "doubles",
    skillLevel: "nybegynner",
    spotsLeft: 1,
  },
  {
    id: "3",
    playerName: "Magnus Berg",
    courseName: "Jarlsberg",
    time: "Lør 24. mai · 14:00",
    format: "scramble",
    skillLevel: "avansert",
    spotsLeft: 3,
  },
  {
    id: "4",
    playerName: "Sara Nordvik",
    courseName: "Holmenkollen",
    time: "Søn 25. mai · 11:00",
    format: "singles",
    skillLevel: "pro",
    spotsLeft: 1,
  },
  {
    id: "5",
    playerName: "Jonas Lie",
    courseName: "Gressbanen",
    time: "Man 26. mai · 18:00",
    format: "doubles",
    skillLevel: "mellom",
    spotsLeft: 2,
  },
];
