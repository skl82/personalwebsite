import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Shell, type Tab } from "@/components/shell";
import { MusicPane } from "@/components/panes/music-pane";
import { PodcastPane } from "@/components/panes/podcast-pane";
import { ReadingPane } from "@/components/panes/reading-pane";
import { WritingPane } from "@/components/panes/writing-pane";
import { ProjectsPane } from "@/components/panes/projects-pane";
import { ContactPane } from "@/components/panes/contact-pane";
import { getPost, getPostSlugs, type Post, type PostMeta } from "@/lib/posts";
import { site } from "@/lib/site";

// MDX component overrides: external links (footnotes, citations, inline links)
// open in a new tab; in-page anchors (footnote refs/backrefs) stay put.
const mdxComponents = {
  a: ({ href = "", ...props }: React.ComponentProps<"a">) =>
    /^https?:\/\//.test(href) ? (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    ) : (
      <a href={href} {...props} />
    ),
};

export default function Home() {
  // Load posts (newest first) and pre-render their MDX bodies on the server,
  // so the client shell can swap them in instantly without a route change.
  const full: Post[] = getPostSlugs()
    .map((slug) => getPost(slug))
    .filter((p): p is Post => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const posts: PostMeta[] = full.map(({ content: _content, ...meta }) => meta);
  const bodies: Record<string, React.ReactNode> = Object.fromEntries(
    full.map((post) => [
      post.slug,
      // remark-gfm enables footnotes, tables, strikethrough, etc. in posts.
      <MDXRemote
        key={post.slug}
        source={post.content}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
        components={mdxComponents}
      />,
    ]),
  );

  const tabs: Tab[] = [
    { id: "music", label: "Music", content: <MusicPane /> },
    { id: "podcast", label: "Podcast", content: <PodcastPane /> },
    { id: "reading", label: "Reading", content: <ReadingPane /> },
    { id: "writing", label: "Writing", content: <WritingPane posts={posts} bodies={bodies} /> },
    { id: "projects", label: "Projects", content: <ProjectsPane /> },
    { id: "resume", label: "Resume", href: site.socials.linkedin },
    { id: "contact", label: "Contact Me", content: <ContactPane /> },
  ];

  return <Shell tabs={tabs} />;
}
