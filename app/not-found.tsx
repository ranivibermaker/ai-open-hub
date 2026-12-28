import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="page-shell">
      <div className="wrap">
        <article className="page-card">
          <h1>페이지를 찾을 수 없습니다</h1>
          <p>주소가 바뀌었거나 아직 게시되지 않은 글일 수 있습니다.</p>
          <p>
            <Link href="/">홈으로 돌아가기</Link>
          </p>
        </article>
      </div>
    </main>
  );
}
