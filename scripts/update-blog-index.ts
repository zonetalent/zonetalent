import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { BLOG_ARTICLES } from '../src/lib/blogData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetPath = path.resolve(__dirname, '../src/lib/blogIndex.ts');

const light = BLOG_ARTICLES.map(a => ({
  id: a.id,
  slug: a.slug,
  title: a.title,
  category: a.category,
  author: a.author,
  date: a.date,
  readTime: a.readTime,
  excerpt: a.excerpt,
  seoMetadata: a.seoMetadata ? {
    baliseTitle: a.seoMetadata.baliseTitle,
    metaDescription: a.seoMetadata.metaDescription,
    urlSlug: a.seoMetadata.urlSlug
  } : undefined
}));

const content = `// Auto-generated lightweight blog index for fast app routing and SEO tags without bundling full article bodies
export interface BlogMeta {
  id: string;
  slug: string;
  title: string;
  category: "Candidat" | "Employeur" | "Réglementation" | "Freelance";
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  seoMetadata?: {
    baliseTitle?: string;
    metaDescription?: string;
    urlSlug?: string;
  };
}

export const BLOG_METAS: BlogMeta[] = ${JSON.stringify(light, null, 2)};
`;

fs.writeFileSync(targetPath, content, 'utf8');
console.log(`[BlogIndex] Successfully updated blogIndex.ts with ${light.length} articles!`);
