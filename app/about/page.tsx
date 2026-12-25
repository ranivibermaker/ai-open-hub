import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { profileJsonLd } from "@/lib/jsonld";
import { CATEGORIES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "소개",
  description:
    "샐리문 허브 운영자 영란대표 소개. 어르신·생활 혜택, AI·마케팅, 심리 노트를 정리하는 편집 허브입니다.",
  alternates: {
    canonical: `${SITE.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <main className="page-shell">
      <JsonLd data={profileJsonLd()} />
      <div className="wrap">
        <article className="page-card prose">
          <p className="eyebrow">운영자 소개</p>
          <h1>영란대표</h1>
          <p className="page-lead">
            샐리문 허브를 운영합니다. 이 허브는 {SITE.positioning}입니다.
          </p>

          <section>
            <h2>이 허브는 어떤 글을 정리하나요?</h2>
            <p>
              마음을 읽는 심리의 눈으로, 생활·마케팅·마음의 실마리를 나눠
              정리합니다. 확인되지 않은 경력, 자격, 통계는 적지 않습니다.
            </p>
            <ul>
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  {category.name}: {category.description}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>허브에서 지키는 표기 원칙은 무엇인가요?</h2>
            <p>
              운영자 이름은 영란대표로만 표기합니다. 확인되지 않은 학위, 자격,
              통계, 매출, 고객 수, 전화번호, 이메일은 만들지 않습니다.
            </p>
            <p>
              아직 확인되지 않은 항목은 아래처럼 자리표시로 남겨 두고, 확인된
              뒤에만 본문을 고칩니다.
            </p>
          </section>

          <section className="placeholder-box">
            <h2>확인 후 기입할 항목</h2>
            <ul>
              <li>
                경력 및 이력: <strong>{SITE.placeholder}</strong>
              </li>
              <li>
                사례 연구와 성과 지표: <strong>{SITE.placeholder}</strong>
              </li>
              <li>
                연락 방법: <strong>{SITE.placeholder}</strong>
              </li>
              <li>
                이메일: <strong>{SITE.placeholder}</strong>
              </li>
              <li>
                전화번호: <strong>{SITE.placeholder}</strong>
              </li>
              <li>
                외부 프로필 링크: <strong>{SITE.placeholder}</strong>
              </li>
            </ul>
          </section>

          <section>
            <h2>이 소개 페이지는 어떻게 읽으면 되나요?</h2>
            <p>
              이 페이지는 운영 주체와 편집 방향을 밝히기 위한 문서입니다. 자리표시가
              남아 있는 동안에는 해당 항목을 사실로 인용하지 말아 주세요.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
