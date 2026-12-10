/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'SEO Lounge',

  description: 'SEO tool reviews, practical guides and ranking strategy without the snake oil — from SEO Lounge.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://seo-lounge.de',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'SEO Tool Reviews',
      slug: 'seo-tool-reviews',
      description: 'SEO Tool Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'SEO Guides',
      slug: 'seo-guides',
      description: 'SEO Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Algorithm & Ranking',
      slug: 'algorithm-updates',
      description: 'Algorithm & Ranking articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Local SEO Guides',
      slug: 'local-seo-guides',
      description: 'Local SEO Guides articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'E-commerce SEO',
      slug: 'ecommerce-seo',
      description: 'E-commerce SEO articles and buying advice',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
