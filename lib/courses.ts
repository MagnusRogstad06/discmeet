export const osloCourses = [
  "Holmenkollen discgolfbane",
  "Ekeberg discgolfbane",
  "Muselunden discgolfbane",
  "Stovner discgolfbane",
] as const;

export type OsloCourse = (typeof osloCourses)[number];
