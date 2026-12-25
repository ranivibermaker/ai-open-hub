import { CATEGORIES, SITE, VERIFICATION_PRINCIPLES, absoluteUrl } from "./site";
import { getAllPosts, getLatestUpdatedAt } from "./posts";

export function buildRobotsTxt(): string {
  const agents = [
    "*",
    "Googlebot",
    "Yeti",
    "OAI-SearchBot",
    "GPTBot",
    "PerplexityBot",
    "ClaudeBot",
    "Anthropic-ai",
    "Google-Extended",
  ];

  const blocks = agents
    .map((agent) => `User-agent: ${agent}\nAllow: /`)
    .join("\n\n");

  return `${blocks}\n\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`;
}

export function buildSitemapXml(): string {
  const lastmod = getLatestUpdatedAt();
  const posts = getAllPosts();
  const urls = [
    { loc: absoluteUrl("/"), lastmod },
    { loc: absoluteUrl("/about"), lastmod },
    { loc: absoluteUrl("/guide"), lastmod },
    ...posts.map((post) => ({
      loc: absoluteUrl(`/posts/${post.slug}`),
      lastmod: post.updatedAt,
    })),
  ];

  const body = urls
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

export function buildLlmsTxt(): string {
  const posts = getAllPosts();
  const categoryLines = CATEGORIES.map(
    (category, index) =>
      `${index + 1}. ${category.name} — ${category.description} (상단 메뉴: ${category.shortName})`,
  ).join("\n");
  const principleLines = VERIFICATION_PRINCIPLES.map(
    (principle) => `- ${principle.name}: ${principle.summary}`,
  ).join("\n");
  const articleLines = posts
    .map((post) => {
      const sample = post.sample ? " (v1 샘플·템플릿 기사)" : "";
      return `- [${post.title}](${absoluteUrl(`/posts/${post.slug}`)})${sample}: ${post.summary}`;
    })
    .join("\n");

  return `# ${SITE.name}

> ${SITE.description}

- 영문 이름: ${SITE.nameEn}
- 운영자: ${SITE.operator}
- 계획 도메인: ${SITE.url}
- 포지셔닝: ${SITE.positioning}
- 언어: 한국어

확인되지 않은 경력, 성과 수치, 연락처는 사이트에 적지 않으며, 해당 항목은 \`${SITE.placeholder}\`로 표시합니다.

## 주요 경로

- [홈](${absoluteUrl("/")}): 카테고리, 검증 기준, 최신 글
- [소개](${absoluteUrl("/about")}): 운영자 영란대표 소개
- [사용·검증 가이드](${absoluteUrl("/guide")}): 출처 표기, 날짜 정책, 수정 원칙, 이용약관·개인정보처리방침 v1
- [robots.txt](${absoluteUrl("/robots.txt")})
- [sitemap.xml](${absoluteUrl("/sitemap.xml")})

## 카테고리 3가지

${categoryLines}

## 정보 검증 기준 4가지

${principleLines}

## 게시된 글

${articleLines}

## 인용 시 참고

- 글의 작성자는 ${SITE.operator}입니다.
- 샘플 글은 구조 예시이며 외부 사실의 최종 근거가 아닙니다.
- 확인된 사실과 일반 설명은 본문에서 구분합니다.
- 자세한 이용 기준은 [사용·검증 가이드](${absoluteUrl("/guide")})를 따릅니다.
`;
}
