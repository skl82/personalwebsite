import Image from "next/image";
import { podcast, podcastApps } from "@/lib/podcast";
import { InstagramIcon } from "@/components/instagram-icon";
import { SpotifyEmbed } from "@/components/spotify-embed";

// Laid out like a band entry in the music pane, with the player beneath it.
export function PodcastPane() {
  return (
    <div className="space-y-6">
      <section className="border-b border-line pb-5">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-lg text-ink">
            <a
              href={podcast.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              {podcast.title}:
              <br />
              {podcast.subtitle} ↗
            </a>
          </h2>
          {/* Instagram — level with the title's first line, greyed until hovered. */}
          <a
            href={podcast.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${podcast.title} on Instagram`}
            className="mt-1.5 shrink-0 text-faint transition-colors hover:text-accent"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
        </div>
        <p className="mt-0.5 text-sm text-muted">{podcast.role}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {podcast.description}
        </p>

        <ul className="mt-5 flex flex-wrap justify-center gap-5">
          {podcastApps
            .filter((app) => app.url)
            .map((app) => (
              <li key={app.name}>
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={app.name}
                  className="block transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Image src={app.icon} alt={app.name} width={32} height={32} unoptimized />
                </a>
              </li>
            ))}
        </ul>
      </section>

      <section>
        <h3 className="mb-3 text-sm text-muted">Stream the latest episode:</h3>
        <SpotifyEmbed url={podcast.spotifyUrl} title={podcast.title} />
      </section>
    </div>
  );
}
