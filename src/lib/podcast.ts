// ─────────────────────────────────────────────────────────────────────────────
// PODCAST — shown in the "podcast" panel. spotifyUrl is the Spotify show link:
// the title links to it, and its player loads the show's latest episode.
// ─────────────────────────────────────────────────────────────────────────────

export const podcast = {
  title: "The Backline DMV",
  subtitle: "Conversations With The Scene", // second line of the title
  role: "co-host",
  description:
    "My bandmate Jonathan Briggs and I sit down with the bands defining DC, Maryland, and Virginia's alternative music scene to discuss their roots, funny band stories, and practical tips for navigating the scene. The show is intended for musicians and fans alike.",
  instagram: "https://www.instagram.com/thebacklinedmv/",
  spotifyUrl: "https://open.spotify.com/show/0NgvAw6AxHq0MbbpkQ3rgG",
};

// Where to listen, shown as icons under the description. Brand-colored icons live in /public/podcast-apps.
// Leave url as "" to hide an app.
export const podcastApps = [
  {
    name: "Spotify",
    icon: "/podcast-apps/spotify.svg",
    url: podcast.spotifyUrl,
  },
  {
    name: "Apple Podcasts",
    icon: "/podcast-apps/apple-podcasts.svg",
    url: "https://podcasts.apple.com/us/podcast/the-backline-dmv-conversations-with-the-scene/id6842206649",
  },
  {
    name: "Amazon Music",
    icon: "/podcast-apps/amazon-music.svg",
    url: "https://music.amazon.com/podcasts/3d764f34-8ec0-46dc-ac28-09c4e1410d8c/the-backline-dmv-conversations-with-the-scene",
  },
  {
    name: "Pocket Casts",
    icon: "/podcast-apps/pocket-casts.svg",
    url: "https://pocketcasts.com/podcast/the-backline-dmv-conversations-with-the-scene/81554840-d0d5-013f-067c-02ffe0ac0703",
  },
  {
    name: "iHeartRadio",
    icon: "/podcast-apps/iheartradio.svg",
    url: "https://www.iheart.com/podcast/269-the-backline-dmv-conversat-351414407/",
  },
];
