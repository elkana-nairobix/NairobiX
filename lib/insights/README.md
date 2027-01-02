# Publishing NairobiX Insights

1. Copy an article in `lib/insights/articles/` and export a new `InsightArticleInput`. Give it a unique, stable slug. Keep existing public slugs and heading IDs stable. Use `[1]` for a reference to the first source, and `**text**` for emphasis. Keep sources, examples and review notes accurate.
2. Choose one category from `INSIGHT_TOPICS` in `types.ts`. Optional tags preserve useful terms for search. Set a clear headline, a short introduction in `dek` and a concise listing and search description. Add a shorter `seoTitle` only when needed.
3. Supply an actual YYYY-MM-DD publication date. Use `draft: true` to withhold a piece. Future dates become eligible on the first build on or after that Nairobi calendar date. Use `modifiedDate` only for a substantive, dated revision. The template uses the NairobiX Editorial byline and NairobiX organization metadata. Use this workflow only for organizational articles.
4. Save a licensed cover under `public/images/insights/`. Set `heroImage` and descriptive `heroImageAlt`. Check the wide article crop and smaller journal crop. Add the source and usage terms below.
5. Import the article and add it once to `articles` in `index.ts`. For featured placement, edit `selection` there. The first published choice leads. Up to two more published choices support it. The full journal remains newest first.
6. Set one or two canonical `relatedSolutionIds`. Lead with digital-marketing for Marketing, web-digital-solutions for Digital Experiences, ai-automation for AI & Automation and crm-business-systems for Business Systems. For Business & Transformation select by subject. The first choice preselects Get started. Readers can change it.
7. Add complementary published slugs in `related`. The template removes duplicates, unpublished entries and the current article, then takes up to three. Link the new piece from relevant earlier articles where useful.
8. Rebuild and check the preview, citations, metadata and sitemap. The homepage, journal, routes and sitemap consume the same published collection. Reading time uses 230 words per minute including headings, introduction, blocks and takeaways. Articles of 900 words or more with four or more sections get contents navigation.

## Cover register

All photographs are illustrative stock imagery under the [Pexels licence](https://www.pexels.com/license/). See [Pexels usage guidance](https://help.pexels.com/hc/en-us/articles/360042295174-What-is-the-license-of-the-photos-and-videos-on-Pexels). No association or endorsement by the subjects is intended. Local WebP filenames retain the source IDs. Five originals are from public/images/photography. Two were sourced from Pexels for this publication. The originals were resized or cropped for delivery.

| Subject | Pexels source | Original used |
| --- | --- | --- |
| Marketing, sales and CRM | [Nairobi skyline](https://www.pexels.com/photo/aerial-view-of-nairobi-s-urban-landscape-at-sunset-36964425/) | youngafrikanna 4536 × 8064 |
| Websites | [Wireframes](https://www.pexels.com/photo/blue-pen-beside-black-smartphone-on-white-paper-196646/) | picjumbo.com 1400 × 933, new |
| Automation | [Warehouse](https://www.pexels.com/photo/warehouse-workers-carrying-boxes-4487361/) | 1400 × 933, new |
| Sales conversion | [Business meeting](https://www.pexels.com/photo/8837553/) | anthonyshkraba-production 5482 × 3655 |
| WhatsApp | [Market stall](https://www.pexels.com/photo/27926809/) | kaypics 3456 × 4320 |
| CRM comparison | [Notebook and monitor](https://www.pexels.com/photo/5058915/) | thirdman 6538 × 4359 |
| Small business AI | [Developer](https://www.pexels.com/photo/19805876/) | Naboth Otieno 6001 × 4001 |

## Editorial references

- [McKinsey](https://www.mckinsey.com/featured-insights), [IBM Think](https://www.ibm.com/think) and [IDEO](https://www.ideo.com/thinking) informed the distinction between lead stories, supporting picks and the complete journal.
- [Accenture](https://www.accenture.com/us-en/insights) and [Think with Google](https://www.thinkwithgoogle.com/) informed business-focused topic discovery and next steps.
- [Stripe](https://stripe.com/blog) informed compact category and publication metadata. [Nielsen Norman Group](https://www.nngroup.com/articles/how-users-read-on-the-web/) informed scan-friendly headings, summaries and contents navigation.
- Google Search Central guidance on [helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) and [article markup](https://developers.google.com/search/docs/appearance/structured-data/article) informed visible authorship, citations, consistent publication dates and article-specific images.
