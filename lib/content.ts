import { existsSync, readFileSync } from "node:fs";
import { parse } from "yaml";
import { siteUrl } from "./site-url";

const read = <T>(file: string) => parse(readFileSync(`content/${file}`, "utf8")) as T;

export type Site = {
  name: string;
  role: string;
  location: string;
  tagline: string;
  description: string;
  email: string;
  linkedin: string;
  url: string;
  newsletter_action: string;
  newsletter_field: string;
  show_upcoming: boolean;
};

export type Work = {
  stats: { value: string; label: string }[];
  services: { name: string; text: string }[];
  projects: { id: string; kind: string; metric: string; name: string; desc: string; stack: string }[];
  jobs: { role: string; org: string; when: string; what: string }[];
  education: { degree: string; school: string; when: string }[];
  skills: { group: string; names: string }[];
};

export const site = read<Site>("site.yaml");
site.url = siteUrl(site.url).href;

export const work = read<Work>("work.yaml");
export const hasResumePdf = existsSync("public/resume.pdf");

/** Absolute URL for a site path such as "blog/". */
export const absolute = (path = "") => site.url + path;
