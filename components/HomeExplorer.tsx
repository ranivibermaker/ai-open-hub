"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ThumbnailSlot } from "@/components/ThumbnailSlot";
import { CATEGORIES, VERIFICATION_PRINCIPLES, formatKoreanDate } from "@/lib/site";
import type { Post } from "@/lib/types";

type HomeExplorerProps = {
  posts: Post[];
};

function matchesQuery(post: Post, query: string): boolean {
  if (!query) {
    return true;
  }
  const haystack = [post.title, post.summary, post.category, ...post.tags]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

export function HomeExplorer({ posts }: HomeExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) {
      setQuery(q);
    }
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const categoryOk = category ? post.category === category : true;
      return categoryOk && matchesQuery(post, normalizedQuery);
    });
  }, [posts, category, normalizedQuery]);

  return (
    <>
      <section className="search-panel" aria-labelledby="search-heading">
        <h2 id="search-heading">빠른 검색</h2>
        <p className="section-lead">
          제목, 요약, 카테고리, 태그에서 바로 찾습니다. 입력하는 즉시 목록이
          바뀝니다.
        </p>
        <label className="search-label" htmlFor="hub-search">
          글 검색
        </label>
        <input
          id="hub-search"
          className="search-input"
          type="search"
          name="q"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="예: 검증 기준, GEO, 출처"
          autoComplete="off"
        />
      </section>

      <section className="category-section" aria-labelledby="category-heading">
        <div className="section-head">
          <h2 id="category-heading">카테고리</h2>
          {category ? (
            <button
              type="button"
              className="text-button"
              onClick={() => setCategory(null)}
            >
              전체 보기
            </button>
          ) : null}
        </div>
        <div className="category-grid">
          {CATEGORIES.map((item, index) => {
            const selected = category === item.name;
            return (
              <button
                key={item.id}
                type="button"
                className={`category-card${selected ? " is-selected" : ""}`}
                aria-pressed={selected}
                onClick={() =>
                  setCategory((current) =>
                    current === item.name ? null : item.name,
                  )
                }
              >
                <span className="category-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="category-name">{item.name}</span>
                <span className="category-desc">{item.description}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="principle-section" aria-labelledby="principle-heading">
        <h2 id="principle-heading">정보 검증 기준 4가지</h2>
        <p className="section-lead">
          모든 글은 아래 네 기준을 확인한 뒤 게시합니다. 확인되지 않은 수치와
          연락처는 적지 않습니다.
        </p>
        <div className="principle-grid">
          {VERIFICATION_PRINCIPLES.map((principle) => (
            <article key={principle.id} className="principle-card">
              <span className="principle-name">{principle.name}</span>
              <p>{principle.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="article-section" aria-labelledby="latest-heading">
        <div className="section-head">
          <h2 id="latest-heading">최신 글</h2>
          <p className="result-count">
            {filtered.length}개의 글
            {category ? ` · ${category}` : ""}
            {normalizedQuery ? ` · “${query.trim()}”` : ""}
          </p>
        </div>
        {filtered.length === 0 ? (
          <p className="empty-state">
            조건에 맞는 글이 없습니다. 검색어를 줄이거나 카테고리를 다시 선택해
            보세요.
          </p>
        ) : (
          <ul className="article-list">
            {filtered.map((post) => (
              <li key={post.slug}>
                <article className="article-card">
                  <Link href={`/posts/${post.slug}`} className="article-thumb-link">
                    <ThumbnailSlot
                      title={post.title}
                      category={post.category}
                      src={post.thumbnail}
                    />
                  </Link>
                  <div className="article-card-body">
                    <div className="article-meta">
                      <span className="badge">{post.category}</span>
                      {post.sample ? (
                        <span className="badge badge-sample">샘플·템플릿</span>
                      ) : null}
                      <time dateTime={post.publishedAt}>
                        {formatKoreanDate(post.publishedAt)}
                      </time>
                    </div>
                    <h3>
                      <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p>{post.summary}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
