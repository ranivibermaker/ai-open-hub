import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { RichText } from "@/components/RichText";
import { ThumbnailSlot } from "@/components/ThumbnailSlot";
import { articleJsonLd, faqJsonLd } from "@/lib/jsonld";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { SITE, formatKoreanDate, getCategoryByName } from "@/lib/site";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "글을 찾을 수 없습니다" };
  }

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: `${SITE.url}/posts/${post.slug}`,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const category = getCategoryByName(post.category);

  return (
    <main className="page-shell article-shell">
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd data={faqJsonLd(post)} />
      <div className="wrap wrap-article">
        <article className="article-page">
          {post.sample ? (
            <p className="sample-banner">
              이 글은 v1 샘플·템플릿 기사입니다. 구조 예시이며, 외부 사실의 최종
              근거로 사용하지 마세요.
            </p>
          ) : null}

          <p className={`art-cat${category?.tone === "ai" ? " ai" : ""}`}>
            <span>
              {category?.shortName ?? post.category} · {SITE.operator}
            </span>
          </p>
          <h1>{post.title}</h1>
          <p className="page-lead">{post.summary}</p>

          <div className="meta-bar">
            <span>작성자 {SITE.operator}</span>
            <span>
              작성일{" "}
              <time dateTime={post.publishedAt}>
                {formatKoreanDate(post.publishedAt)}
              </time>
            </span>
            <span>
              최종 수정일{" "}
              <time dateTime={post.updatedAt}>
                {formatKoreanDate(post.updatedAt)}
              </time>
            </span>
            <span className="badge">{post.category}</span>
          </div>

          <ThumbnailSlot
            title={post.title}
            category={post.category}
            src={post.thumbnail}
            variant="hero"
          />

          <section className="summary-box" aria-labelledby="summary-heading">
            <h2 id="summary-heading">10초 핵심 요약</h2>
            <ol>
              {post.tenSecondSummary.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ol>
          </section>

          <div className="article-body">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <RichText text={paragraph} />
                  </p>
                ))}
                {section.quote ? (
                  <blockquote className="art-quote">{section.quote}</blockquote>
                ) : null}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>
                        <RichText text={bullet} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.table ? (
                  <div className="table-wrap">
                    <table className="art-table">
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join("|")}>
                            {row.map((cell, index) => (
                              <td key={`${index}-${cell}`}>
                                {index === 0 ? <strong>{cell}</strong> : cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {section.takeaway ? (
                  <p className="takeaway">
                    핵심: <RichText text={section.takeaway} />
                  </p>
                ) : null}
              </section>
            ))}
          </div>

          <section className="faq-section" aria-labelledby="faq-heading">
            <h2 id="faq-heading">자주 묻는 질문</h2>
            {post.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section className="sources-box" aria-labelledby="sources-heading">
            <h2 id="sources-heading">공식 출처</h2>
            <ul>
              {post.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} rel="noopener noreferrer">
                    {source.title}
                  </a>
                  {source.note ? <span> — {source.note}</span> : null}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
