import rss from '@astrojs/rss';
import { getPosts, postSlug } from '../../../lib/blog.ts';
import { SITE } from '../../../consts.ts';

export async function GET(context) {
  const posts = await getPosts('de');
  return rss({
    title: `${SITE.name} - Blog`,
    description: 'Guides and notes on image formats, compression and vector graphics.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/de/blog/${postSlug(post)}/`,
    })),
    customData: `<language>de</language>`,
  });
}
