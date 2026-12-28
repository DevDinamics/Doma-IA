import { createClient } from '@sanity/client';
import { blogPosts as fallbackPosts } from '../data/blogPosts.js';

export const sanityClient = createClient({
  projectId: 'dbq6c2mr',
  dataset: 'production',
  apiVersion: '2026-01-01',
  useCdn: true,
});

export async function getAllPosts() {
  try {
    const posts = await sanityClient.fetch(`
      *[_type == "post"] | order(_createdAt desc) {
        title,
        "slug": slug.current,
        category,
        industry,
        date,
        readTime,
        excerpt,
        "image": image.asset->url,
        imageAlt,
        content
      }
    `);

    // Si Sanity aún está vacío, muestra tus posts locales mientras subes los nuevos
    return posts && posts.length > 0 ? posts : fallbackPosts;
  } catch (error) {
    console.error('Error conectando con Sanity:', error);
    return fallbackPosts;
  }
}