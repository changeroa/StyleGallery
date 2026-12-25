---
type: Repository Guide
title: StyleGallery (한국어)
description: 도메인별로 관리하는 이식 가능한 인터페이스 지식 모음의 한국어 안내.
---

[English README](README.md) · 다음: [Layout Planning Guide](GUIDE.md)

# StyleGallery

<p align="center">
  <img width="1774" height="887" alt="ChatGPT Image 2026년 9월 17일 오후 04_28_00" src="https://github.com/user-attachments/assets/a5ce35c0-546a-4e19-9d79-751a51c5e103" />
</p>

코딩 에이전트를 위한 인터페이스 지식 모음입니다. 레이아웃 패턴, 레시피, 모션, 디자인 엔지니어링, 플랫폼 가이드, 디자인 용어, 표현(Expression), UI 검증(UI Verification), 이미지 생성 디자인 시스템(Design System Generation)을 도메인별로 관리하고, CLI나 MCP 서버로 검색해 읽을 수 있습니다.

[English](README.md) · [Guide](GUIDE.md) · [Catalog](CATALOG.md) · [CLI reference](docs/cli.md) · [MCP server](docs/mcp.md) · [Contributing](CONTRIBUTING.md)

## 얻는 것

- **레이아웃 패턴과 레시피**: 공간 문제 하나를 푸는 최소한의 이식 가능한 HTML/CSS 패턴과, 그 패턴을 조합한 화면 레시피.
- **제품 계층 가이드**: 모션, 디자인 엔지니어링, 플랫폼 관례, 디자인 용어, 아트 디렉션. 도메인마다 근거의 범위를 따로 밝힙니다.
- **에이전트 연결**: `stylegallery` CLI나 `stylegallery-mcp` 서버로 전체 Markdown 문서를 `search`·`read` 하고, 명령 하나로 Claude Code, Codex, OmO에 연결합니다.
- **검증된 주장**: 검증 스크립트와 Chromium 측정이 패턴의 주장, 링크, 생성 파일이 서로 어긋나지 않게 지킵니다.

## 빠른 시작

Node.js 22 이상이 필요합니다.

```sh
npx stylegallery setup --dry-run                             # 미리 보기: 검색 스킬 설치, stylegallery-mcp 등록
npx stylegallery setup                                       # 설치된 Claude Code, Codex, OmO에 연결
npx stylegallery search "헤더 고정" --query-en "sticky header"  # 후보 찾기
npx stylegallery read sg:layout/sticky-header --section css  # 필요한 섹션만 읽기
```

모든 명령은 JSON을 출력합니다. 전체 명령과 옵션은 [CLI reference](docs/cli.md)에, `setup`이 바꾸는 내용은 [MCP server and agent setup](docs/mcp.md)에 있습니다. 한국어로 검색할 때는 `--query-en`(MCP는 `query_en`)에 영어 표현을 함께 넘기세요.

## 여기서 시작하세요

| 하려는 일 | 처음 열 문서 |
| --- | --- |
| 에이전트에 StyleGallery 연결하기 | [MCP server and agent setup](docs/mcp.md) |
| 화면에 맞는 패턴 찾기 | [Layout Planning Guide](GUIDE.md) |
| 에이전트에게 화면 작업 맡기기 | [에이전트에게 StyleGallery 맡기는 법](docs/agent-handoff.md) |
| 패턴이나 문서 기여하기 | [Contributing](CONTRIBUTING.md) |

## 도메인

| 도메인 | 맡는 것 |
| --- | --- |
| [Layout](layout/index.md) | 의미 있는 공간 구조, 흐름, 크기, 정렬, 포함 관계, 스크롤, 조합. |
| [Motion](motion/index.md) | 모션 용어, 검토 절차, 근거 범위를 밝힌 실무 가이드. |
| [Design Engineering](design-engineering/index.md) | 제품 계층의 구현 판단과 검증 질문. |
| [Platform Guides](platform-guides/index.md) | 이름 있는 플랫폼 관례와의 범위를 정한 비교. |
| [Design Terminology](design-terminology/index.md) | 디자인 시스템별 용어 정의, 용어군, 시스템 간 충돌 사례 비교. |
| [Expression](expression/index.md) | 완성된 페이지의 아트 디렉션: 디렉션 브리프, 값이 있는 디렉션, 시각 기법 레시피, 브랜드 연구 정책. |
| [UI Verification](ui-verification/index.md) | UI 검증: 상태별 안내, 클라이언트 실행 결함 리뷰, 흐름 테스트, 브라우저 증거, 전이 중 유지, 탐색형 QA, 사용성 리뷰를 하나의 판정·증거 규칙으로 묶음. |
| [Design System Generation](design-system-generation/index.md) | 이미지 생성 디자인 시스템: 견본 이미지를 뽑아 고르고, 코드에서 쓰는 값으로 정리해, 다음 화면의 기준으로 쓰는 방법. |

도메인마다 맡지 않는 것과 출처 정책은 [StyleGallery Domains](DOMAINS.md)에 있습니다.

[Consumer Reference](consumer-reference/index.md)는 도메인이 아닌 공용 기반으로, 소비자 쪽 레퍼런스를 넘길 때 쓰는 스키마·경로·출처·근거 메타데이터를 담습니다. 프로필, 시각 값, 컴포넌트를 소유하지 않고 일곱 번째 도메인도 아닙니다.

## 문서

처음 읽을 때는 이 순서로 읽으세요.

1. [Layout Planning Guide](GUIDE.md): 가장 먼저 읽습니다. 패턴을 고르기 전에 화면을 분류하는 방법과 저장소 진입점, 작업 경로, 도메인 워크플로, 예제가 있습니다.
2. [Layout Pattern Catalog](CATALOG.md)와 [StyleGallery Domains](DOMAINS.md): 공간 문제를 이미 알 때(Catalog), 어느 도메인이 맡는 질문인지 알아야 할 때(Domains) 읽습니다.
3. 도메인별 README: 한 도메인 안에서 작업할 때 읽습니다. 각 문서가 그 도메인의 모든 문서를 나열합니다.
   - [Layout](layout/index.md)
   - [Motion](motion/index.md)
   - [Design Engineering](design-engineering/index.md)
   - [Platform Guides](platform-guides/index.md)
   - [Design Terminology](design-terminology/index.md)
   - [Expression](expression/index.md)
   - [UI Verification](ui-verification/index.md)
   - [Design System Generation](design-system-generation/index.md)
4. [CLI reference](docs/cli.md)와 [MCP server and agent setup](docs/mcp.md): 터미널에서 실행하거나 에이전트에 연결할 때 읽습니다.
5. [Contributing](CONTRIBUTING.md)과 [Governance, Lifecycle, And Docs-As-Code](GOVERNANCE.md): 패턴, 문서, 생성기, 검증 스크립트를 바꾸기 전에 읽습니다.

나머지 문서는 아래 목록 문서에서 한 번에 찾을 수 있습니다.

- [Pattern Categories](patterns/index.md)
- [Layout Recipes](recipes/index.md)
- [Decision Tree](guides/decision-tree.md)
- [Layout Brief Template](guides/layout-brief.md)
- [Webpage Generation Workflow](guides/webpage-generation-workflow.md)
- [Controlled vocabulary](guides/vocabulary.md)
- [Documentation Mode Taxonomy](guides/documentation-mode-taxonomy.md)
- [Quality Gates](quality/index.md)
- [Showcase](showcase/README.md)
- [Reference Profiles](design-engineering/reference-profiles/index.md)
- [Governed Local Profiles](design-engineering/reference-profiles/governed-local/index.md)
- [Quality gate list](quality/gates/index.md)
- [Evidence references](quality/evidence/index.md)
- [Claim records](quality/claim-records/index.md)
- [Audit kit](quality/audit/README.md)
- [Examples](examples/index.md)
- [stylegallery-search skill](skills/stylegallery-search/SKILL.md)
- [Consumer Migration Readiness](design-engineering/consumer-migration-readiness.md)
- [Agent-Native StyleGallery](consumer-reference/agent-native/README.md)
- [SG Website Compilation](scripts/compiler/README.md)
- [Agent instructions](AGENTS.md)
- [Releasing](docs/releasing.md)
- [Update log](log.md)
- [OKF index](index.md): 전체 문서 지도

## 기여

작성 정책, 패턴 계약, 검증 매트릭스, 로컬 검사는 [Contributing](CONTRIBUTING.md)에서, 소유권과 생성 파일 규칙은 [Governance, Lifecycle, And Docs-As-Code](GOVERNANCE.md)에서 시작하세요.

## 라이선스

소스 코드는 MIT License([LICENSE](LICENSE))를 따릅니다. 문서는 Creative Commons Attribution 4.0 International([CC BY 4.0](docs/LICENSE-CC-BY-4.0.txt))을 따릅니다. 외부 출처에서 가져온 자료는 원래 권리를 유지합니다. [NOTICE](NOTICE)와 [External Adaptation Contract](DOMAINS.md#external-adaptation-contract)를 참고하세요.
