import rss from '@astrojs/rss';

export async function GET(context) {
  const allPosts = Object.values(
    import.meta.glob('./posts/*.md', { eager: true })
  );

  return rss({
    title: 'My Astro Learning Blog',
    description: 'RSS feed for my Astro blog',
    site: context.site,
    items: allPosts.map((post) => ({
      title: post.frontmatter.title,
      pubDate: post.frontmatter.pubDate,
      description: post.frontmatter.description,
      link: post.url,
    })),
  });
}
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://treyreese7-oss.github.io/red-rotation',
});