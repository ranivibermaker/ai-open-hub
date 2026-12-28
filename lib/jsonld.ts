import { SITE, VERIFICATION_PRINCIPLES, absoluteUrl } from "./site";
import type { Post } from "./types";

export const GUIDE_PAGE = {
  name: "사용·검증 가이드",
  description:
    "샐리문 AI 개방형 정보 허브의 공식 출처 표기, 날짜 정책, 수정 원칙, 이용약관과 개인정보처리방침 v1 기준입니다.",
  path: "/guide",
} as const;

export const GUIDE_FAQ = [
  {
    question: "공식 출처는 어떻게 표기하나요?",
    answer:
      "공공 안내, 법령, 서비스 원문, 표준 문서처럼 확인 가능한 1차 자료를 우선합니다. 글 하단 공식 출처 상자에 자료 이름과 주소를 적습니다. 내부 가이드를 근거로 쓸 때도 어느 페이지인지 밝힙니다. 출처를 열 수 없거나 확인하지 못한 내용은 사실처럼 단정하지 않습니다.",
  },
  {
    question: "작성일과 최종 수정일은 어떻게 관리하나요?",
    answer:
      "모든 글에 작성일과 최종 수정일을 표시합니다. 본문, 요약, FAQ, 출처 중 하나라도 고치면 최종 수정일을 갱신합니다. 날짜는 연-월-일 형식으로 기록하고, 화면에는 한국어 날짜로 보여 줍니다. 샘플 글의 날짜는 템플릿 게시일이며, 외부 제도의 시행일을 뜻하지 않습니다.",
  },
  {
    question: "수정과 정정은 어떤 원칙을 따르나요?",
    answer: `확인된 오류는 본문을 고치고, 무엇이 바뀌었는지 독자가 알 수 있게 합니다. 의미가 달라지는 수정은 최종 수정일과 함께 반영합니다. 단순 띄어쓰기처럼 뜻이 바뀌지 않는 교정은 날짜를 유지할 수 있습니다. 정정 요청 창구: ${SITE.placeholder}`,
  },
  {
    question: "확인된 사실과 일반 설명은 어떻게 구분하나요?",
    answer:
      "확인된 사실은 출처와 함께 적습니다. 일반적인 읽기 방법, 점검 순서, 편집 원칙은 일반 설명으로 안내합니다. 웰니스, 법률, 세무, 의료처럼 개인 상황에 따라 달라지는 주제는 일반 설명으로만 읽고, 공식 안내와 전문가 확인을 우선합니다. 샘플·템플릿 기사는 구조 예시이며 외부 사실의 최종 근거가 아닙니다.",
  },
  {
    question: "정보 검증 기준 4가지는 무엇인가요?",
    answer: VERIFICATION_PRINCIPLES.map(
      (principle) => `${principle.name}: ${principle.summary}`,
    ).join(" "),
  },
] as const;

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

export function guideJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: GUIDE_PAGE.name,
    description: GUIDE_PAGE.description,
    url: absoluteUrl(GUIDE_PAGE.path),
    inLanguage: SITE.language,
    isPartOf: {
      "@type": "WebSite",
      name: SITE.name,
      url: absoluteUrl("/"),
    },
    author: {
      "@type": "Person",
      name: SITE.operator,
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@type": "Person",
      name: SITE.operator,
    },
  };
}

export function guideFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GUIDE_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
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
