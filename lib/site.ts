export const SITE = {
  name: "샐리문 허브",
  nameEn: "Sallyymoon Hub",
  shortName: "샐리문 허브",
  url: "https://hub.sallyymoon.com",
  locale: "ko_KR",
  language: "ko",
  operator: "영란대표",
  description:
    "마음을 읽는 심리의 눈으로, 어르신·생활 혜택과 AI·마케팅, 심리 노트의 실마리를 정리하는 샐리문 허브입니다.",
  positioning: "생활·마케팅·마음의 실마리를 정리하는 편집 허브",
  placeholder: "[영란님 확인 후 기입 예정]",
} as const;

export const CATEGORIES = [
  {
    id: "senior-life",
    name: "몰라서 놓치는 어르신·생활 혜택",
    shortName: "어르신·생활 혜택",
    description: "놓치기 쉬운 생활 혜택과 공공 안내를, 확인할 순서대로 정리합니다.",
    tone: "warm",
  },
  {
    id: "ai-marketing",
    name: "홍보가 막막할 때, AI·마케팅",
    shortName: "AI·마케팅",
    description: "홍보와 검색 노출이 막막할 때, 바로 점검할 기준을 정리합니다.",
    tone: "ai",
  },
  {
    id: "psychology",
    name: "마음이 복잡할 때, 심리 노트",
    shortName: "심리 노트",
    description: "마음이 복잡할 때 스스로 적어 볼 질문과 정리 순서를 남깁니다.",
    tone: "warm",
  },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];
export type CategoryName = (typeof CATEGORIES)[number]["name"];
export type CategoryTone = (typeof CATEGORIES)[number]["tone"];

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
  { href: "/", label: "홈", match: "home" },
  {
    href: "/?category=senior-life",
    label: "어르신·생활 혜택",
    match: "senior-life",
  },
  {
    href: "/?category=ai-marketing",
    label: "AI·마케팅",
    match: "ai-marketing",
  },
  {
    href: "/?category=psychology",
    label: "심리 노트",
    match: "psychology",
  },
  { href: "/about", label: "소개", match: "about" },
] as const;

export function getCategoryById(id: string) {
  return CATEGORIES.find((category) => category.id === id);
}

export function getCategoryByName(name: string) {
  return CATEGORIES.find((category) => category.name === name);
}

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

export function formatDotDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) {
    return isoDate;
  }
  return `${year}.${month}.${day}`;
}
