import type { Metadata } from "next"

import { site } from "@/config/site"
import { blogIndex, blogPostPath, blogPosts, type BlogPost } from "@/features/blog/data/posts"

const personId = `${site.url}/#person`
const websiteId = `${site.url}/#website`

export const blogIndexUrl = `${site.url}${blogIndex.path}`
export const blogPostUrl = (post: BlogPost) => `${site.url}${blogPostPath(post)}`
// The route's generated social image (opengraph-image.tsx), also the BlogPosting image.
export const blogPostImagePath = (post: BlogPost) => `${blogPostPath(post)}/opengraph-image`

export function blogPostMetadata(post: BlogPost): Metadata {
  const url = blogPostUrl(post)
  const image = { url: blogPostImagePath(post), width: 1200, height: 630, alt: post.imageAlt }
  return {
    title: post.seoTitle,
    description: post.description,
    alternates: { canonical: url },
    authors: [{ name: site.author, url: site.homeUrl }],
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      url,
      type: "article",
      siteName: site.name,
      locale: "en_IN",
      publishedTime: post.published,
      modifiedTime: post.lastModified,
      authors: [site.homeUrl],
      section: post.category,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.description,
      images: [image],
    },
  }
}

export const blogIndexMetadata: Metadata = {
  title: blogIndex.title,
  description: blogIndex.description,
  alternates: { canonical: blogIndexUrl },
  openGraph: {
    title: blogIndex.title,
    description: blogIndex.description,
    url: blogIndexUrl,
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [
      { url: `${blogIndex.path}/opengraph-image`, width: 1200, height: 630, alt: "Blog by Anuj Dhanuka" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: blogIndex.title,
    description: blogIndex.description,
    images: [`${blogIndex.path}/opengraph-image`],
  },
}

const breadcrumbList = (url: string, trail: readonly { name: string; item: string }[]) => ({
  "@type": "BreadcrumbList",
  "@id": `${url}/#breadcrumb`,
  itemListElement: trail.map((entry, index) => ({ "@type": "ListItem", position: index + 1, ...entry })),
})

// BlogPosting about the visible article: same headline, author, image, canonical URL and dates as the page.
// Author and publisher reference the site-wide Person (its name is repeated so the reference reads on its own).
// No FAQPage, Review or rating markup.
export function blogPostJsonLd(post: BlogPost) {
  const url = blogPostUrl(post)
  const author = { "@type": "Person", "@id": personId, name: site.author, url: site.homeUrl }
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: post.seoTitle,
        description: post.description,
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": `${url}/#breadcrumb` },
        mainEntity: { "@id": `${url}/#article` },
        inLanguage: site.locale,
      },
      {
        "@type": "BlogPosting",
        "@id": `${url}/#article`,
        headline: post.headline,
        description: post.description,
        url,
        mainEntityOfPage: { "@id": `${url}/#webpage` },
        image: `${site.url}${blogPostImagePath(post)}`,
        author,
        publisher: { "@id": personId },
        datePublished: post.published,
        dateModified: post.lastModified,
        articleSection: post.category,
        isPartOf: { "@id": `${blogIndexUrl}/#blog` },
        inLanguage: site.locale,
      },
      breadcrumbList(url, [
        { name: "Home", item: site.homeUrl },
        { name: "Blog", item: blogIndexUrl },
        { name: post.breadcrumb, item: url },
      ]),
    ],
  }
}

export function blogIndexJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${blogIndexUrl}/#webpage`,
        url: blogIndexUrl,
        name: blogIndex.title,
        description: blogIndex.description,
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": `${blogIndexUrl}/#breadcrumb` },
        mainEntity: { "@id": `${blogIndexUrl}/#blog` },
        inLanguage: site.locale,
      },
      {
        "@type": "Blog",
        "@id": `${blogIndexUrl}/#blog`,
        url: blogIndexUrl,
        name: "Anuj Dhanuka’s blog",
        publisher: { "@id": personId },
        inLanguage: site.locale,
        blogPost: blogPosts.map((post) => ({
          "@type": "BlogPosting",
          "@id": `${blogPostUrl(post)}/#article`,
          headline: post.headline,
          url: blogPostUrl(post),
          datePublished: post.published,
        })),
      },
      breadcrumbList(blogIndexUrl, [
        { name: "Home", item: site.homeUrl },
        { name: "Blog", item: blogIndexUrl },
      ]),
    ],
  }
}
