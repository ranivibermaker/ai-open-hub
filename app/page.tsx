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
          <p className="hero-kicker">SALLYMOON HUB · 생활 · 마케팅 · 마음</p>
          <h1>
            마음을 읽는 심리의 눈으로,
            <br />
            생활·마케팅·마음의 실마리를 정리합니다
          </h1>
          <p className="hero-lead">
            어르신·생활 혜택, AI·마케팅, 심리 노트를 한곳에서 읽도록 정리합니다.
            검색해서 들어온 분이 바로 확인할 수 있는 담백한 글로 담았습니다.
          </p>
        </div>
      </section>
      <HomeExplorer posts={posts} />
    </>
  );
}
