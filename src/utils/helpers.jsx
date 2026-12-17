import React from "react";

export const EXPERIENCE_HIGHLIGHT_TERMS = [
  "Micro Frontend architecture",
  "role-based approval dashboards",
  "100/100 Lighthouse Performance",
  "5,000+ active users",
  "LCP under 2.5s",
  "Redux Toolkit",
  "Redux stores",
  "CI/CD pipelines",
  "React Hook Form",
  "Tailwind CSS",
  "Shadcn UI",
  "Spring Boot",
  "REST API",
  "dynamic routing",
  "TypeScript",
  "React.js",
  "Next.js",
  "Angular",
  "SonarQube",
  "Axios",
  "Figma",
  "Zod",
  "Java",
];

/**
 * Splits text and highlights matching technical keywords/metrics inline.
 */
export const renderHighlightedText = (
  text,
  terms = EXPERIENCE_HIGHLIGHT_TERMS
) => {
  if (!text || !terms?.length) return text;

  const escapedPattern = [...terms]
    .sort((a, b) => b.length - a.length)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");

  const highlightRegex = new RegExp(`(${escapedPattern})`, "gi");
  const lookup = new Set(terms.map((t) => t.toLowerCase()));

  return String(text)
    .split(highlightRegex)
    .map((part, idx) =>
      lookup.has(part.toLowerCase()) ? (
        <span
          key={idx}
          className="font-semibold text-slate-900 bg-purple/10 px-1 rounded"
        >
          {part}
        </span>
      ) : (
        part
      )
    );
};

/**
 * Extracts a clean display domain from a project demo URL or falls back to a slug.
 */
export const getDomain = (url, fallbackTitle) => {
  try {
    if (url && url !== "#") {
      const parsed = new URL(url);
      return parsed.hostname.replace("www.", "");
    }
  } catch {
    // ignore invalid URLs and use fallback
  }
  return `${String(fallbackTitle || "project")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")}.dev`;
};
