---
type: Guide
title: 에이전트에게 StyleGallery 맡기는 법
description: 디자이너가 아닌 사람이 StyleGallery 기반 화면 작업을 에이전트에게 요청하고, 에이전트가 고른 문서와 결과의 일관성을 확인하는 방법.
---

[Back to README](../README.md) · Next: [MCP server and agent setup](mcp.md)

# 에이전트에게 StyleGallery 맡기는 법

이 문서는 디자이너가 아닌 사람이 Claude Code, Codex, OmO 같은 코딩 에이전트에게 "StyleGallery 참고해서 화면 만들어 줘"라고 맡길 때 무엇을 함께 넘기면 되는지 정리합니다. 요청 유형별 예시 프롬프트를 그대로 복사해 쓸 수 있고, 에이전트가 어떤 문서를 골랐는지 확인하는 방법과 같은 요청이 매번 같은 결과 구조로 나오게 하는 기준도 함께 적었습니다.

## 먼저 알아 둘 것

에이전트는 StyleGallery를 통째로 읽지 않습니다. 요청에 맞는 문서를 검색해서 몇 개 골라 읽고, 그 문서를 근거로 화면을 만듭니다. 그래서 결과가 흔들리는 가장 큰 이유는 에이전트가 요청마다 다른 문서를 고르기 때문입니다.

"도메인만 주면 알아서 하나요?"에 대한 답은 "절반은 그렇다"입니다. "대시보드"처럼 화면 종류가 분명하면 에이전트는 대개 같은 레시피를 찾아냅니다. 하지만 분위기, 색, 레퍼런스처럼 정해진 답이 없는 부분은 요청할 때마다 다른 문서를 고르기 쉽습니다. 같은 결과를 원하면 아래 세 가지를 요청에 직접 적어 주세요.

1. **출발 문서**: 화면 뼈대를 정하는 레시피 하나. 아래 표에서 고릅니다.
2. **분위기 문서**: Expression 디렉션 하나, 또는 외부 레퍼런스와 그 레퍼런스에서 가져올 점.
3. **보고 요청**: 만들기 전에 "읽은 문서 목록과 고른 패턴 묶음"을 먼저 보여 달라는 한 줄.

## 한 번만 하는 준비

에이전트가 StyleGallery를 검색할 수 있게 연결합니다. 터미널에서 한 번 실행하면 됩니다.

```sh
npx stylegallery setup --dry-run   # 무엇이 바뀌는지 미리 보기
npx stylegallery setup             # 설치된 Claude Code, Codex, OmO에 연결
```

연결이 되면 에이전트는 `stylegallery search`와 `stylegallery read`(MCP에서는 `search`, `read` 도구)로 문서를 찾아 읽습니다. 자세한 내용은 [MCP server and agent setup](mcp.md)에 있습니다.

## 요청 유형별로 넘길 문서

| 만들려는 화면 | 출발 문서(레시피) | 레시피가 정한 패턴 묶음 | 같이 넘기면 좋은 문서 |
| --- | --- | --- | --- |
| 대시보드, 관리자 화면 | [Dashboard](../recipes/dashboard.md) | page-grid, card-grid, cluster | 숫자가 많으면 [Fintech Clarity](../visual-design/directions/fintech-clarity.md), 개발 도구면 [Developer Tool](../visual-design/directions/developer-tool.md) |
| 랜딩 페이지, 제품 홈 | [Homepage](../recipes/homepage.md) | cover, content-limiter, stack, cluster, ram-grid, frame | [Webpage Generation Workflow](../guides/webpage-generation-workflow.md), [Expression Direction Brief](../visual-design/direction-brief.md) |
| 신청서, 가입, 결제 같은 폼 | [Form Flow](../recipes/form-flow.md) | content-limiter, stack, cluster | 저장·임시저장·되돌리기가 있으면 [State Management](../design-engineering/state-management/index.md) |
| 설정 화면 | [SaaS Settings](../recipes/saas-settings.md) | 레시피 문서 참고 | [Design Engineering Decision Tree](../design-engineering/decision-tree.md) |
| 글, 문서, 블로그 페이지 | [Article Page](../recipes/article-page.md) | 레시피 문서 참고 | [Warm Print](../visual-design/directions/warm-print.md) 또는 [Nocturne Editorial](../visual-design/directions/nocturne-editorial.md) |
| 목록과 상세가 나란한 화면 | [List Detail](../recipes/list-detail.md) | 레시피 문서 참고 | [Layout Pattern Catalog](../CATALOG.md) |

어느 레시피인지 모르겠으면 [Layout Recipes](../recipes/index.md)에서 화면과 가장 비슷한 것을 고르거나, 에이전트에게 "[Decision Tree](../guides/decision-tree.md)로 레시피를 먼저 골라서 알려 줘"라고 맡기세요. 한국 서비스·커머스 느낌이 필요하면 어떤 화면이든 [Korean Service](../visual-design/directions/korean-service.md) 디렉션을 분위기 문서로 넘기면 됩니다.

## 예시 프롬프트

아래 프롬프트는 그대로 복사해서 `[ ]` 안만 바꿔 쓰면 됩니다. 모든 예시가 같은 뼈대(만들 것 → 출발 문서 → 분위기 → 먼저 보고)를 따릅니다.

### 1. 대시보드

```text
StyleGallery를 참고해서 [쇼핑몰 판매 현황] 대시보드를 HTML/CSS 한 파일로 만들어 줘.

- 화면 뼈대: StyleGallery의 recipes/dashboard.md(Dashboard 레시피)를 출발 문서로 쓰고, 레시피의 패턴 묶음(page-grid, card-grid, cluster)을 그대로 써.
- 들어갈 내용: [오늘 매출, 주문 수, 반품률 지표 3개 / 기간 필터 / 최근 주문 표 / 상품별 순위].
- 분위기: [expression/directions/developer-tool.md의 어두운 버전]. 외부 레퍼런스는 [드리블의 네온 대시보드]인데, 거기서는 [어두운 배경 위 형광 포인트 색 한 가지]만 가져와.
- 만들기 전에 먼저 보고해 줘: 읽은 StyleGallery 문서 경로 목록, 고른 패턴 묶음, 화면 영역 순서(위에서 아래로).
```

### 2. 랜딩 페이지

```text
StyleGallery를 참고해서 [가계부 앱] 랜딩 페이지를 만들어 줘.

- 진행 순서: guides/webpage-generation-workflow.md(Webpage Generation Workflow)를 따라 쓰임새를 먼저 분류하고, 화면 뼈대는 recipes/homepage.md(Homepage 레시피)의 패턴 묶음을 써.
- 들어갈 내용: [한 줄 소개, 핵심 기능 3개, 사용 화면 캡처, 요금, 가입 버튼].
- 분위기: visual-design/direction-brief.md 양식을 채워서 정해. 디렉션은 [visual-design/directions/fintech-clarity.md]. 외부 레퍼런스 [토스 홈페이지]에서는 [큰 숫자와 넓은 여백]만 가져오고 문구나 로고는 쓰지 마.
- 만들기 전에 먼저 보고해 줘: 읽은 문서 경로 목록, 고른 패턴 묶음, 채운 디렉션 브리프, 섹션 순서.
```

### 3. 폼

```text
StyleGallery를 참고해서 [모임 참가 신청] 폼 화면을 만들어 줘.

- 화면 뼈대: recipes/form-flow.md(Form Flow 레시피)를 출발 문서로 쓰고, 패턴 묶음(content-limiter, stack, cluster)을 그대로 써.
- 들어갈 내용: [이름, 연락처, 참가 날짜 선택, 동의 체크, 제출 버튼]. 입력 중간에 나가도 [임시 저장]되게 해 줘.
- 상태 처리: 저장·오류·재시도는 design-engineering/state-management/index.md를 읽고 정해.
- 분위기: [visual-design/directions/korean-service.md].
- 만들기 전에 먼저 보고해 줘: 읽은 문서 경로 목록, 고른 패턴 묶음, 입력 항목 순서와 오류 메시지 위치.
```

### 4. 출발 문서를 모를 때

```text
[사내 공지 게시판]을 만들고 싶어. StyleGallery의 guides/decision-tree.md로 어떤 레시피가 맞는지 먼저 골라서,
레시피 이름, 그 레시피의 패턴 묶음, 그렇게 고른 이유를 세 줄로 알려 줘. 내가 확인하면 그 레시피로 만들어 줘.
```

## 외부 레퍼런스(드리블 등)와 함께 줄 때

StyleGallery와 외부 레퍼런스는 맡는 부분이 다릅니다. 이렇게 나눠서 말하면 결과가 섞이지 않습니다.

- **StyleGallery가 정하는 것**: 화면 뼈대, 영역 순서, 반응형, 스크롤, 접근성. 레시피와 패턴 문서가 이 부분을 맡습니다.
- **레퍼런스가 정하는 것**: 색, 글꼴 느낌, 질감, 빛, 분위기. [Expression Direction Brief](../visual-design/direction-brief.md)의 `reference` 칸에 "어떤 사이트에서 무엇을 가져오는지"를 적는 방식으로 넘깁니다.

레퍼런스를 줄 때는 "드리블 네온 느낌"처럼 넓게 말하지 말고, 가져올 점을 하나나 둘로 좁혀 주세요. 예를 들어 "어두운 배경 위 형광 포인트 색 한 가지와 카드 가장자리의 은은한 빛"처럼 적습니다. 빛·그라데이션 효과는 [Gradient Atmosphere](../visual-design/techniques/gradient-atmosphere.md)에 구체적인 방법이 있습니다.

레퍼런스의 레이아웃을 그대로 따라 하라고 하면 레시피와 충돌합니다. 레이아웃은 레시피를 따르고, 레퍼런스에서는 겉모습만 가져오라고 적으세요. 실제 브랜드를 다시 해석하는 작업이라면 [Brand Studies](../visual-design/brand-studies.md) 규칙(비공식 표시, 문구·로고 복사 금지)을 따르라고 덧붙입니다.

## 결과가 일관된지 확인하는 법

### 에이전트가 고른 문서 확인하기

예시 프롬프트 마지막 줄("만들기 전에 먼저 보고해 줘")이 이 확인을 위한 것입니다. 보고를 받으면 세 가지만 보세요.

1. 출발 문서로 지정한 레시피 경로가 목록에 있는가.
2. 고른 패턴 묶음이 위 표의 "레시피가 정한 패턴 묶음"과 같은가. 빠지거나 바뀐 패턴이 있으면 이유를 물어보세요.
3. 분위기 문서로 지정한 디렉션 한 개만 쓰였는가. 다른 디렉션이 섞였으면 하나로 줄이라고 하세요.

### 같은 요청의 결과 비교하기

같은 요청을 다시 맡기거나 다른 사람이 맡길 때는 프롬프트를 글자 그대로 재사용하고, 결과를 다음 기준으로 비교합니다.

| 같아야 하는 것 | 달라도 되는 것 |
| --- | --- |
| 출발 레시피와 패턴 묶음 | 문구, 예시 숫자, 아이콘 |
| 영역 종류와 위에서 아래로의 순서(예: 머리글 → 필터 → 지표 카드 → 표) | 카드 개수, 세부 간격 값 |
| 사용한 디렉션 | 같은 디렉션 안에서의 세부 색 조합 |

"같아야 하는 것"이 다르게 나오면 프롬프트에서 해당 부분을 더 구체적으로 적어야 한다는 신호입니다. 출발 문서가 바뀌었다면 레시피 경로를, 영역 순서가 바뀌었다면 들어갈 내용을 순서대로 적어 주세요.

### 화면 품질 자동 확인

완성된 화면 파일이나 주소가 있으면 에이전트에게 `npx stylegallery audit check <파일 또는 주소>`를 돌리게 하세요. 빈 화면, 반응 없는 요소, 흔한 AI 디자인 버릇 같은 기계로 잡을 수 있는 문제를 JSON으로 보고합니다.

