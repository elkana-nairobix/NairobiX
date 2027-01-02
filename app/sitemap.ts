import { solutionSlugs } from '@/lib/solution-slugs'
import type { MetadataRoute } from 'next'
import { CASE_STUDIES, INDUSTRIES } from '@/lib/site-data'
import { INSIGHTS } from '@/lib/insights'
import { SITE_URL as BASE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/solutions`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/get-started`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/growth-systems`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/business-growth-audit`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/industries`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/case-studies`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/insights`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/partnership`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/partner`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/contact`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/book`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/request-solution`, changeFrequency: 'monthly', priority: 0.5 },
  ]

  const solutionRoutes: MetadataRoute.Sitemap = solutionSlugs.map((slug) => ({
    url: `${BASE_URL}/solutions/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const industryRoutes: MetadataRoute.Sitemap = INDUSTRIES.map((industry) => ({
    url: `${BASE_URL}/industries/${industry.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const caseStudyRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((study) => ({
    url: `${BASE_URL}/case-studies/${study.slug}`,
    changeFrequency: 'monthly',
    priority: 0.5,
  }))

  const insightRoutes: MetadataRoute.Sitemap = INSIGHTS.map((article) => ({
    url: `${BASE_URL}/insights/${article.slug}`,
    ...(article.modifiedDate ? { lastModified: article.modifiedDate } : {}),
    changeFrequency: 'yearly',
    priority: 0.5,
  }))

  return [...staticRoutes, ...solutionRoutes, ...industryRoutes, ...caseStudyRoutes, ...insightRoutes]
}
