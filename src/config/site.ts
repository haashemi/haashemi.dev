const urls: Record<string, string> = {
  telegram: "https://t.me/HaashemiDev",
};

export const site = {
  url: "https://haashemi.dev",
  title: "Ali Hashemi",
  description: "Welcome to my website!",

  team: {
    name: "Rabits Labs",
    url: "https://rabits.dev",
  },

  urls,

  socials: [
    { icon: "github", value: "haashemi", url: "https://github.com/haashemi" },
    { icon: "telegram", value: "Byfron", url: "https://t.me/Byfron" },
  ],

  techStack: [
    { title: "Go", icon: "go" },
    { title: "TypeScript", icon: "typescript" },
  ],

  clients: [
    {
      title: "Bazitory",
      url: { title: "bazitory.com", href: "https://bazitory.com" },
    },
    {
      title: "Epic-Center",
      url: { title: "epic-center.ir", href: "https://epic-center.ir" },
    },
    {
      title: "Revine",
      url: { title: "revine.ir", href: "https://revine.ir" },
    },
  ],
} as const;
