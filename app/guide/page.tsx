import type { Metadata } from "next";
import { CATEGORIES, SITE, VERIFICATION_PRINCIPLES } from "@/lib/site";

export const metadata: Metadata = {
  title: "사용·검증 가이드",
  description:
    "샐리문 허브의 공식 출처 표기, 날짜 정책, 수정 원칙, 이용약관과 개인정보처리방침 v1 기준입니다.",
  alternates: {
    canonical: `${SITE.url}/guide`,
  },
};

export default function GuidePage() {
  return (
    <main className="page-shell">
      <div className="wrap">
        <article className="page-card prose">
          <p className="eyebrow">편집·이용 기준</p>
          <h1>사용·검증 가이드</h1>
          <p className="page-lead">
            이 문서는 허브 글을 읽고, 인용하고, 고치는 기준입니다. 아래
            이용약관과 개인정보처리방침은 v1 기준이며, 확인되지 않은 운영 정보는
            자리표시로 남깁니다.
          </p>

          <section className="guide-block">
            <h2>카테고리는 어떻게 나누나요?</h2>
            <ul>
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  {category.name} · 상단 메뉴 표기 {category.shortName}
                </li>
              ))}
            </ul>
          </section>

          <section className="guide-block">
            <h2>공식 출처는 어떻게 표기하나요?</h2>
            <ul>
              <li>공공 안내, 법령, 서비스 원문, 표준 문서처럼 확인 가능한 1차 자료를 우선합니다.</li>
              <li>글 하단 공식 출처 상자에 자료 이름과 주소를 적습니다.</li>
              <li>내부 가이드를 근거로 쓸 때도 어느 페이지인지 밝힙니다.</li>
              <li>출처를 열 수 없거나 확인하지 못한 내용은 사실처럼 단정하지 않습니다.</li>
            </ul>
          </section>

          <section className="guide-block">
            <h2>작성일과 최종 수정일은 어떻게 관리하나요?</h2>
            <ul>
              <li>모든 글에 작성일과 최종 수정일을 표시합니다.</li>
              <li>본문, 요약, FAQ, 출처 중 하나라도 고치면 최종 수정일을 갱신합니다.</li>
              <li>날짜는 연-월-일 형식으로 기록하고, 화면에는 한국어 날짜로 보여 줍니다.</li>
              <li>샘플 글의 날짜는 템플릿 게시일이며, 외부 제도의 시행일을 뜻하지 않습니다.</li>
            </ul>
          </section>

          <section className="guide-block">
            <h2>수정과 정정은 어떤 원칙을 따르나요?</h2>
            <ul>
              <li>확인된 오류는 본문을 고치고, 무엇이 바뀌었는지 독자가 알 수 있게 합니다.</li>
              <li>의미가 달라지는 수정은 최종 수정일과 함께 반영합니다.</li>
              <li>단순 띄어쓰기처럼 뜻이 바뀌지 않는 교정은 날짜를 유지할 수 있습니다.</li>
              <li>
                정정 요청 창구: <strong>{SITE.placeholder}</strong>
              </li>
            </ul>
          </section>

          <section className="guide-block">
            <h2>확인된 사실과 일반 설명은 어떻게 구분하나요?</h2>
            <ul>
              <li>확인된 사실은 출처와 함께 적습니다.</li>
              <li>일반적인 읽기 방법, 점검 순서, 편집 원칙은 일반 설명으로 안내합니다.</li>
              <li>복지, 법률, 세무, 의료, 심리처럼 개인 상황에 따라 달라지는 주제는 일반 설명으로만 읽고, 공식 안내와 전문가 확인을 우선합니다.</li>
              <li>샘플·템플릿 기사는 구조 예시이며 외부 사실의 최종 근거가 아닙니다.</li>
            </ul>
          </section>

          <section className="guide-block">
            <h2>정보 검증 기준 4가지는 무엇인가요?</h2>
            <ul>
              {VERIFICATION_PRINCIPLES.map((principle) => (
                <li key={principle.id}>
                  {principle.name}: {principle.summary}
                </li>
              ))}
            </ul>
          </section>

          <section className="guide-block" id="terms">
            <h2>이용약관 (v1 기준)</h2>
            <p>
              이 이용약관은 샐리문 허브 v1의 기본 안내입니다. 세부 운영 정보가
              확인되면 이 문서를 갱신합니다.
            </p>
            <ul>
              <li>허브의 글은 일반적인 정보 제공을 목적으로 하며, 개별 법률·의료·세무·심리 자문을 대신하지 않습니다.</li>
              <li>이용자는 글의 날짜와 출처를 확인한 뒤 정보를 활용해야 합니다.</li>
              <li>샘플 글은 템플릿 예시로 표시되며, 실제 제도나 성과를 보증하지 않습니다.</li>
              <li>허브 문서를 인용할 때는 글 제목, 운영자 영란대표, 주소, 확인한 날짜를 함께 밝혀 주세요.</li>
              <li>확인되지 않은 연락처나 외부 링크를 허브가 제공한다고 가정하지 마세요.</li>
              <li>
                약관 관련 문의: <strong>{SITE.placeholder}</strong>
              </li>
            </ul>
          </section>

          <section className="guide-block" id="privacy">
            <h2>개인정보처리방침 (v1 기준)</h2>
            <p>
              이 개인정보처리방침은 허브 v1의 기본 안내입니다. 현재 허브는
              회원가입, 댓글, 결제, 문의 입력 폼을 제공하지 않습니다.
            </p>
            <ul>
              <li>홈 검색은 브라우저 안에서 목록을 거르는 기능이며, 검색어를 허브 서버에 저장하는 회원 기능을 두지 않습니다.</li>
              <li>v1은 이름, 전화번호, 이메일을 입력받는 양식을 운영하지 않습니다.</li>
              <li>호스팅 환경의 접속 기록 처리 방식: {SITE.placeholder}</li>
              <li>개인정보 보호 책임자와 연락 방법: {SITE.placeholder}</li>
              <li>방침이 바뀌면 이 페이지의 기준 문구와 함께 내용을 갱신합니다.</li>
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
