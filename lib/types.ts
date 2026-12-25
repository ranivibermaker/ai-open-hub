import type { CategoryName } from "./site";

export type FaqItem = {
  question: string;
  answer: string;
};

export type SourceItem = {
  title: string;
  url: string;
  note?: string;
};

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  takeaway?: string;
};

export type Post = {
  slug: string;
  title: string;
  summary: string;
  category: CategoryName;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  sample: boolean;
  thumbnail: string | null;
  tenSecondSummary: string[];
  sections: ArticleSection[];
  faq: FaqItem[];
  sources: SourceItem[];
};
