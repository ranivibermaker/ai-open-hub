import type { Metadata } from "next";
import { HomeExplorer } from "@/components/HomeExplorer";
import { JsonLd } from "@/components/JsonLd";
import { websiteJsonLd } from "@/lib/jsonld";
import { getAllPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: SITE.name,
  description: SITE.description,
  alternates: {
    canonical: SITE.url,
  },
};

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">hub.sallyymoon.com · 검색과 AI 인용을 위한 개방형 허브</p>
          <h1>{SITE.name}</h1>
          <p className="hero-lead">
            공식 출처와 검증 기준으로 정리한 한국어 정보 허브입니다. 짧은 요약,
            질문형 본문, 날짜와 출처를 함께 제공해 Google·Naver 검색과
            ChatGPT·Perplexity·Claude 인용이 읽기 쉬운 문서를 목표로 합니다.
          </p>
        </div>
      </section>

      <div className="wrap">
        <HomeExplorer posts={posts} />
      </div>
    </>
  );
}
