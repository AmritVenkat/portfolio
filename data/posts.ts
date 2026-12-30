export type Post = { title: string; date: string; href: string };

export const blog = "https://medium.com/@amritvenkat7";

// Newest first. Dates are YYYY-MM-DD, as shown on Medium.
export const posts: Post[] = [
  {
    title:
      "Voice Bridge: Designing an AI Communication System Where the Human is Always in Control",
    date: "2026-03-13",
    href: "https://medium.com/@amritvenkat7/voice-bridge-designing-an-ai-communication-system-where-the-human-is-always-in-control-f86245c1b27f",
  },
  {
    title: "The First Layer Was Boring. I Didn’t Realize That Was the Problem",
    date: "2025-12-21",
    href: "https://medium.com/@amritvenkat7/the-first-layer-was-boring-i-didnt-realize-that-was-the-problem-498bf0393c66",
  },
  {
    title: "To Be a Creator of AI — Not Just a User — You Need Fundamentals",
    date: "2025-12-03",
    href: "https://medium.com/@amritvenkat7/to-be-a-creator-of-ai-not-just-a-user-you-need-fundamentals-409861578ab1",
  },
  {
    title: "Is AI Making Our Brain Lazy? How Reading Can Save It.",
    date: "2025-11-30",
    href: "https://medium.com/@amritvenkat7/is-ai-making-our-brain-lazy-how-reading-can-save-it-10e5970601c4",
  },
];
