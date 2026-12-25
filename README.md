# 샐리문 허브

Sallyymoon Hub. 계획 도메인은 `hub.sallyymoon.com`입니다.

어르신·생활 혜택, AI·마케팅, 심리 노트를 정리하는 한국어 편집형 허브입니다. 검색엔진과 AI 검색이 읽을 수 있는 HTML, `robots.txt`, `llms.txt`, `sitemap.xml`, JSON-LD를 제공합니다.

## 실행

```bash
npm install
npm run dev
```

프로덕션 확인:

```bash
npm run build
```

정적 결과물은 `out/`에 생성됩니다.

## 주요 경로

- `/` 홈
- `/about` 영란대표 소개
- `/guide` 사용·검증 가이드
- `/posts/[slug]` 글 상세
- `/robots.txt`
- `/llms.txt`
- `/sitemap.xml`

## 글 추가

`content/posts/`에 JSON 파일을 추가합니다. 자세한 규칙은 `content/posts/README.md`를 참고하세요.

## 표기 원칙

- 운영자 이름은 `영란대표`만 사용합니다.
- 확인되지 않은 경력, 수치, 연락처는 `[영란님 확인 후 기입 예정]`으로 남깁니다.
- v1 샘플 글은 템플릿 예시입니다.
