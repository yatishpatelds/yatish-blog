import { readFileSync } from "node:fs";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { parse } from "yaml";

const { url } = parse(readFileSync("content/site.yaml", "utf8")) as { url: string };

export default function config(phase: string): NextConfig {
  return {
    output: "export", // plain static files in out/, for GitHub Pages
    trailingSlash: true,
    // The site may live under a sub-path (github.io/yatish-blog). Development stays at "/".
    basePath: phase === PHASE_DEVELOPMENT_SERVER ? "" : new URL(url).pathname.replace(/\/$/, ""),
  };
}
