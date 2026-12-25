import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { profileJsonLd } from "@/lib/jsonld";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "영란대표 소개",
  description:
    "샐리문 AI 개방형 정보 허브 운영자 영란대표 소개. 마케팅코어 진단부터 검색·AI 노출(GEO), 상담 전환 설계까지 연결하는 파트너입니다.",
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
            샐리문 AI 개방형 정보 허브를 운영합니다. 역할은{" "}
            <strong>{SITE.positioning}</strong>입니다.
          </p>

          <section>
            <h2>어떤 일을 연결하나요?</h2>
            <p>
              마케팅의 핵심을 먼저 진단하고, 검색엔진과 AI 검색에 정보가 읽히는
              구조를 맞춘 뒤, 상담으로 이어지는 흐름을 설계하는 일을 지향합니다.
            </p>
            <ul>
              <li>마케팅코어 진단: 무엇을 알리고, 누구에게, 어떤 근거로 말할지 정리합니다.</li>
              <li>검색·AI 노출(GEO): 출처, 날짜, 질문형 본문처럼 인용 가능한 문서 구조를 맞춥니다.</li>
              <li>상담 전환 설계: 정보를 읽은 사람이 다음 행동을 이해할 수 있게 안내 흐름을 정리합니다.</li>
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
