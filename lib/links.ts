/** Central place for external links (edit LINKEDIN if the handle differs). */
export const LINKS = {
  github: "https://github.com/Aarti-panchal01/voxharness",
  githubWeb: "https://github.com/Aarti-panchal01/voxharness-web",
  linkedin: "https://linkedin.com/in/aarti-panchal-93196a319",
  portfolio: "https://aarti-tech-portfolio.vercel.app",
  // Live media server (the Python voxharness backend).
  server: "https://voxharness.onrender.com",
};

/** Base URL of the voxharness media server, overridable at build time. */
export const SERVER_BASE =
  process.env.NEXT_PUBLIC_VOXHARNESS_SERVER?.replace(/\/$/, "") || LINKS.server;

/** Optional shared token that gates /events and /results on the server. */
export const STREAM_TOKEN = process.env.NEXT_PUBLIC_VOXHARNESS_STREAM_TOKEN || "";
