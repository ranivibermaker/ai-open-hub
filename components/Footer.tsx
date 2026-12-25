import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-name">{SITE.name}</p>
          <p className="footer-meta">
            운영자 {SITE.operator} · 계획 도메인 hub.sallyymoon.com
          </p>
        </div>
        <nav className="footer-nav" aria-label="하단 메뉴">
          <Link href="/">홈</Link>
          <Link href="/about">영란대표 소개</Link>
          <Link href="/guide">사용·검증 가이드</Link>
          <Link href="/llms.txt">llms.txt</Link>
          <Link href="/sitemap.xml">sitemap.xml</Link>
        </nav>
      </div>
    </footer>
  );
}
