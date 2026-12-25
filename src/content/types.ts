export type Locale = "zh" | "en";
export type Theme = "dark" | "light";
export type LocalizedText = Record<Locale, string>;
export type Preferences = { locale: Locale; theme: Theme };
export type Project = {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  teaser?: LocalizedText;
  liveUrl?: string;
  technologies: readonly string[];
  repositoryUrl: string;
  status: "in-progress" | "implemented";
  /** Year the project started, shown on the project card. */
  year: string;
  evidence: readonly string[];
};
export type Profile = {
  identity: "MortyYJT" | "谷鱼Y";
  about: LocalizedText;
  githubUrl: string;
  emailParts: readonly [user: string, domain: string];
  resumeIntro: LocalizedText;
};
