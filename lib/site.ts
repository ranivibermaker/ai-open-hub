export const SITE = {
  name: "샐리문 AI 개방형 정보 허브",
  nameEn: "Sallyymoon AI-Open Information Hub",
  shortName: "샐리문 허브",
  url: "https://hub.sallyymoon.com",
  locale: "ko_KR",
  language: "ko",
  operator: "영란대표",
  description:
    "생활정보부터 AI 마케팅까지, 공식 출처와 검증 기준으로 정리한 한국어 개방형 정보 허브입니다. 검색엔진과 AI 검색이 인용하기 쉬운 구조로 글을 제공합니다.",
  positioning:
    "마케팅코어 진단 → 검색·AI 노출(GEO) → 상담 전환 설계 파트너",
  placeholder: "[영란님 확인 후 기입 예정]",
} as const;

export const CATEGORIES = [
  {
    id: "life-public",
    name: "생활정보·공공업무",
    description: "일상과 공공 절차를 공식 안내 기준으로 정리합니다.",
  },
  {
    id: "apps-services",
    name: "앱·서비스 사용법",
    description: "앱과 온라인 서비스의 사용 순서를 짧게 안내합니다.",
  },
  {
    id: "shopping-finance",
    name: "쇼핑·재테크",
    description: "구매와 돈 관리에서 확인할 기준을 설명합니다.",
  },
  {
    id: "travel-transport",
    name: "여행·이동·교통",
    description: "이동, 교통, 여행 준비에 필요한 확인 항목을 모읍니다.",
  },
  {
    id: "wellness",
    name: "웰니스·체질",
    description: "생활 습관과 웰니스 정보를 일반 설명과 구분해 안내합니다.",
  },
  {
    id: "ai-smb",
    name: "AI 마케팅·소상공인",
    description: "검색·AI 노출과 소상공인 정보 설계를 다룹니다.",
  },
  {
    id: "insights",
    name: "영란대표 인사이트",
    description: "허브 운영 원칙과 정보 설계에 대한 편집 관점을 남깁니다.",
  },
] as const;

export type CategoryName = (typeof CATEGORIES)[number]["name"];

export const VERIFICATION_PRINCIPLES = [
  {
    id: "reliability",
    name: "신뢰성",
    summary: "공식 기관, 원문 안내, 확인 가능한 1차 자료를 우선합니다.",
  },
  {
    id: "clarity",
    name: "명확성",
    summary: "한 문장에 한 가지 뜻을 담고, 확인된 사실과 일반 설명을 나눕니다.",
  },
  {
    id: "practicality",
    name: "실용성",
    summary: "독자가 바로 확인할 순서, 준비물, 주의점을 앞에 둡니다.",
  },
  {
    id: "freshness",
    name: "최신성",
    summary: "작성일과 최종 수정일을 밝히고, 바뀐 안내는 수정 기록과 함께 고칩니다.",
  },
] as const;

export const NAV_ITEMS = [
  { href: "/", label: "홈" },
  { href: "/about", label: "영란대표 소개" },
  { href: "/guide", label: "사용·검증 가이드" },
] as const;

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalized}`;
}

export function formatKoreanDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) {
    return isoDate;
  }
  return `${year}년 ${month}월 ${day}일`;
}
