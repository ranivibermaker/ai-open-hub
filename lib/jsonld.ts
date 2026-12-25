import { SITE, absoluteUrl } from "./site";
import type { Post } from "./types";

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    alternateName: SITE.nameEn,
    url: absoluteUrl("/"),
    inLanguage: SITE.language,
    description: SITE.description,
    publisher: {
      "@type": "Person",
      name: SITE.operator,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl("/")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function profileJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${SITE.operator} 소개`,
    url: absoluteUrl("/about"),
    inLanguage: SITE.language,
    mainEntity: {
      "@type": "Person",
      name: SITE.operator,
      url: absoluteUrl("/about"),
      description: SITE.positioning,
    },
  };
}

export function articleJsonLd(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    inLanguage: SITE.language,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: SITE.operator,
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@type": "Person",
      name: SITE.operator,
    },
    mainEntityOfPage: absoluteUrl(`/posts/${post.slug}`),
    articleSection: post.category,
    keywords: post.tags.join(", "),
    isAccessibleForFree: true,
  };
}

export function faqJsonLd(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
