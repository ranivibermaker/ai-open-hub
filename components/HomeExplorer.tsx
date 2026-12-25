"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ThumbnailSlot } from "@/components/ThumbnailSlot";
import {
  CATEGORIES,
  VERIFICATION_PRINCIPLES,
  formatDotDate,
  getCategoryById,
  getCategoryByName,
} from "@/lib/site";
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

function readFiltersFromUrl(): { categoryId: string | null; query: string } {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("category");
  return {
    categoryId: id && getCategoryById(id) ? id : null,
    query: params.get("q") ?? "",
  };
}

function writeUrl(categoryId: string | null, query: string) {
  const params = new URLSearchParams();
  if (categoryId) {
    params.set("category", categoryId);
  }
  if (query.trim()) {
    params.set("q", query.trim());
  }
  const next = params.toString() ? `/?${params.toString()}` : "/";
  window.history.replaceState(null, "", next);
  window.dispatchEvent(new Event("hub:category"));
}

export function HomeExplorer({ posts }: HomeExplorerProps) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      const next = readFiltersFromUrl();
      setCategoryId(next.categoryId);
      setQuery(next.query);
    };

    const wrapHistory = (method: "pushState" | "replaceState") => {
      const original = window.history[method];
      window.history[method] = function (...args) {
        const result = original.apply(this, args);
        sync();
        return result;
      };
      return original;
    };

    const originalPush = wrapHistory("pushState");
    const originalReplace = wrapHistory("replaceState");
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hub:category", sync);
    return () => {
      window.history.pushState = originalPush;
      window.history.replaceState = originalReplace;
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hub:category", sync);
    };
  }, []);

  const selectedCategory = categoryId ? getCategoryById(categoryId) : undefined;
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const categoryOk = selectedCategory
        ? post.category === selectedCategory.name
        : true;
      return categoryOk && matchesQuery(post, normalizedQuery);
    });
  }, [posts, selectedCategory, normalizedQuery]);

  function selectCategory(nextId: string | null) {
    setCategoryId(nextId);
    writeUrl(nextId, query);
  }

  function updateQuery(nextQuery: string) {
    setQuery(nextQuery);
    writeUrl(categoryId, nextQuery);
  }

  return (
    <>
      <section className="category-section" aria-labelledby="category-heading">
        <div className="wrap">
          <div className="section-head">
            <h2 id="category-heading">카테고리</h2>
            <p className="section-lead">
              세 가지 주제를 전체 이름으로 먼저 보여 드립니다.
            </p>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((item, index) => {
              const selected = categoryId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`category-card category-card-${item.tone}${selected ? " is-selected" : ""}`}
                  aria-pressed={selected}
                  onClick={() => selectCategory(selected ? null : item.id)}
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
        </div>
      </section>

      <div className="white-zone">
        <div className="wrap">
          <section className="filter-section" aria-label="글 필터">
            <div className="tabs">
              <button
                type="button"
                className={`tab${categoryId === null ? " active" : ""}`}
                onClick={() => selectCategory(null)}
              >
                전체 글
              </button>
              {CATEGORIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`tab${categoryId === item.id ? " active" : ""}`}
                  onClick={() =>
                    selectCategory(categoryId === item.id ? null : item.id)
                  }
                >
                  {item.shortName}
                </button>
              ))}
            </div>
            <label className="search-label" htmlFor="hub-search">
              글 검색
            </label>
            <input
              id="hub-search"
              className="search-input"
              type="search"
              name="q"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="예: 혜택, 제목, 심리 노트"
              autoComplete="off"
            />
          </section>

          <section className="article-section" aria-labelledby="latest-heading">
            <div className="section-head">
              <h2 id="latest-heading">최신 블로그 글</h2>
              <p className="result-count">
                {filtered.length}개의 글
                {selectedCategory ? ` · ${selectedCategory.name}` : ""}
                {normalizedQuery ? ` · “${query.trim()}”` : ""}
              </p>
            </div>
            {filtered.length === 0 ? (
              <p className="empty-state">
                조건에 맞는 글이 없습니다. 검색어를 줄이거나 카테고리를 다시
                선택해 보세요.
              </p>
            ) : (
              <ul className="article-list">
                {filtered.map((post) => {
                  const meta = getCategoryByName(post.category);
                  return (
                    <li key={post.slug}>
                      <article className="article-card">
                        <div className="article-card-body">
                          <p
                            className={`post-cat${meta?.tone === "ai" ? " ai" : ""}`}
                          >
                            {meta?.shortName ?? post.category}
                          </p>
                          <h3>
                            <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                          </h3>
                          <p>{post.summary}</p>
                          <p className="post-meta">
                            영란대표 ·{" "}
                            <time dateTime={post.publishedAt}>
                              {formatDotDate(post.publishedAt)}
                            </time>
                            {post.sample ? " · 샘플·템플릿" : ""}
                          </p>
                        </div>
                        <Link
                          href={`/posts/${post.slug}`}
                          className="article-thumb-link"
                        >
                          <ThumbnailSlot
                            title={post.title}
                            category={post.category}
                            src={post.thumbnail}
                          />
                        </Link>
                      </article>
                    </li>
                  );
                })}
              </ul>
            )}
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
        </div>
      </div>
    </>
  );
}
