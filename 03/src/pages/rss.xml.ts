import rss from '@astrojs/rss'

import type { APIRoute } from "astro";
import { getCollection } from 'astro:content';

export const GET = (async ({ params, request, site }) => {

    const blogPosts = await getCollection('blog')
   return rss({
   
    title: 'blog',

    description: 'A humble Astronaut guide to the stars',

    site: site ?? "",

    items: blogPosts.map(({data,slug}:any) =>({
        title: data.title,
        pubDate: data.date,
        description: data.description,
        link: `posts/${slug}`

    })),

    customData: `<language>en-us</language>`,
  });
}) satisfies APIRoute;