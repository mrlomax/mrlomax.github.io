import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://mrlomax.github.io/",
    title: "Matt Lomax",
    description: "Forward deployed and customer engineering for enterprise data and AI.",
    author: "Matt Lomax",
    profile: "https://www.linkedin.com/in/lomaxmatthew/",
    ogImage: "site-og.png",
    lang: "en",
    timezone: "Europe/London",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "linkedin", url: "https://www.linkedin.com/in/lomaxmatthew/" },
    { name: "github", url: "https://github.com/mrlomax" },
    { name: "x", url: "https://x.com/MattyLomax" },
    { name: "threads", url: "https://www.threads.com/@mrmrlomax" },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
