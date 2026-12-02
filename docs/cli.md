---
type: Reference
title: StyleGallery CLI
description: Install, search, read, governed-record, compiler, and evidence commands of the stylegallery CLI.
---

[Back to README](../README.md) · Next: [MCP server and agent setup](mcp.md)

# StyleGallery CLI

## Install And Run

StyleGallery requires Node.js 22 or newer. Run a command without installing anything globally:

```sh
npx stylegallery discover --format json
```

Or install the CLI globally:

```sh
npm install --global stylegallery
stylegallery discover --format json
```

The npm package includes the pinned `@chenglou/pretext@0.0.8` browser text-layout engine. StyleGallery uses it as a measurement and verification dependency for text-fit QA; the Node CLI and MCP servers do not execute browser Canvas APIs.

Common read-only commands:

```sh
stylegallery resolve sg:profile/editorial-reference-profile --format json
stylegallery claims sg:profile/editorial-reference-profile --format json
stylegallery context sg:profile/editorial-reference-profile --format json
stylegallery ops --format json
```

Check the gallery's own claims with the Registrar and the Conservator:

```sh
stylegallery registrar
stylegallery registrar --stale
stylegallery registrar --unverified
stylegallery conservator
stylegallery conservator --pattern sidebar,reel --controls
```

`stylegallery registrar` checks every claim record in `quality/claim-records/` against the [claim template and machine-field rules](../quality/claims.md). `--stale` lists records whose review date has passed, and `--unverified` lists records whose verdict is not fully automated. `stylegallery conservator` renders every Layout pattern's documented CSS in Chromium at 320, 768, and 1440 CSS pixels and measures the spatial behavior the pattern doc claims. `--controls` also removes a declaration each pattern depends on and requires the matching measurement to fail. Playwright is installed with the package, but its browser is not. If Chromium is missing, the command reports `browser_missing`; run `npx playwright install chromium`, add `--install-browser`, or use an installed Chrome with `--channel chrome`.

Every command writes JSON to stdout. Knowledge results retain their deterministic v1 payloads; `discover` and `ops` also report the local compiler installation. Invalid input returns an error object and a nonzero exit status. See [Agent-Native StyleGallery](../consumer-reference/agent-native/README.md) for the frozen knowledge contract, StableRef and VersionID model, MCP resources, and trust boundaries.

Compile a website directly through SG after [installing the compiler](../scripts/compiler/README.md#setup):

```sh
export SG_COMPILER_ROOT=/absolute/path/to/site-compiler
stylegallery compile --url https://example.com --out ./captures/example
stylegallery timeline --url https://example.com --out ./captures/example --step 500
stylegallery workflow
```

`compile`, `timeline`, `transcribe`, `sale`, `gate`, and `build` are direct SG commands and MCP tool names. See [SG Website Compilation](../scripts/compiler/README.md) for all commands, configuration, output ownership, and verification.

Start with `stylegallery workflow` to select the stages for reconstruction, adaptation, or sale-package production. For a faithful clone, use available original media and fill document gaps by inspecting the source. The automatic `build` command is a sale-edition preview with restricted source access; it is not the general clone builder.

`search` ranks the admitted Markdown corpus and returns JSON (schema 3.0) without a format flag. The default `hybrid` mode fuses BM25F (over title, aliases, description, questions, path, headings, and body) with the similarity of a small English embedding model, so everyday wording such as "sidebar layout that collapses on mobile" finds documents that use different words; `--mode lexical` ranks with BM25F alone. The result's `mode` field says which ranking ran. Each result carries a readable id such as `sg:layout/sticky-header`, a verbatim snippet, and the next `read` command:

```sh
npx stylegallery search "sticky header"
npx stylegallery search "헤더 고정" --query-en "sticky header"
npx stylegallery search "sticky layout" --paths-only --limit 5
npx stylegallery read sg:layout/sticky-header --outline
npx stylegallery read sg:layout/sticky-header --section css
npx stylegallery context --query "responsive sidebar" --budget-tokens 4096
npx stylegallery --help
```

Search modes and the embedding model:

- The model ([bge-small-en-v1.5](https://huggingface.co/Xenova/bge-small-en-v1.5), quantized ONNX, 34 MB) is not part of the npm package. The first hybrid search downloads it into `~/.cache/stylegallery/models/` (or `$STYLEGALLERY_CACHE_DIR`, or `$XDG_CACHE_HOME/stylegallery`) from a pinned revision and checks its SHA-256; later searches run offline. Document vectors are precomputed and shipped with the package.
- It runs with `onnxruntime-web` (WebAssembly), an optional dependency. When that dependency is missing, the download fails or is disabled with `STYLEGALLERY_OFFLINE=1`, or the query is Korean without `--query-en`, search falls back to BM25F, sets `mode` to `lexical` with a `mode_reason`, and the CLI prints one warning to stderr. Results are then identical to `--mode lexical`.
- Ranking is deterministic: the same query and corpus give the same order. On an Apple M4 a CLI search takes about 0.4 s in hybrid mode (about 0.15 s lexical), most of it process and model start; inside the running MCP server a query takes about 0.1 s, of which ranking is about 25 ms.
- Maintainers regenerate the vectors with `bun run generate:search-embeddings` after editing documents; CI fails when they are stale.

Agents asking in another language should pass `--query-en` (MCP: `query_en`) with an English rewrite; Korean words match only documents that declare Korean `aliases`. The old `sg` alias is gone (it collided with ast-grep); `sg-material`, `stylegallery-material`, and `stylegallery-material-mcp` still work in 0.1.12 with a rename notice and are removed in the next release.

For a coding agent with repository filesystem access, local guided traversal is the default: read `AGENTS.md` and the README, follow the narrowest relevant [task route](../GUIDE.md#task-routes) or domain index, and inspect the selected Markdown files directly. Use `search --paths-only` only when the path is unclear; it returns a deterministic `paths` array of repository-relative candidates without full result metadata. Reserve `context` for environments that cannot read repository files or for transferring a bounded, provenance-linked package.

## CLI reference

Run `stylegallery --help` for the same list. Every command prints JSON to stdout; invalid input prints an error object and exits nonzero.

Typical agent loop:

```sh
stylegallery search "sticky header"                          # 1. find candidates
stylegallery read sg:layout/sticky-header --outline          # 2. list sections
stylegallery read sg:layout/sticky-header --section css      # 3. read only what you need
```

Find and read documents (offline, deterministic):

| Command | Options | Purpose |
| --- | --- | --- |
| `search <query...>` | `--limit <n>` (1-50, default 5), `--paths-only`, `--detailed`, `--query-en <text>`, `--mode <hybrid\|lexical>` (default `hybrid`) | Rank the Markdown corpus; JSON schema 3.0 with id, snippet, and next `read` command |
| `read <id\|path>` | `--outline`, `--section <slug>` | Read one document by id (`sg:layout/sticky-header`), repository path, or StableRef |
| `context --query <text>` | `--budget-tokens <n>` (256-32768, default 8192) | Build a bounded, provenance-linked context package |

Governed records:

| Command | Purpose |
| --- | --- |
| `discover` | List interfaces, domains, and operations |
| `resolve <ref>` | Read one governed record |
| `claims <ref>` | List claims and evidence for a record |
| `context <ref>` | Build a governed record context package |
| `retrieve <query>` | Search governed records (v1 registry) |
| `ops` | List operations |
| `registrar` | Check claim records (`--stale`, `--unverified`) |
| `conservator` | Measure Layout patterns in Chromium (`--pattern <a,b>`, `--controls`, `--install-browser`) |

Connect your agents:

| Command | Options | Purpose |
| --- | --- | --- |
| `setup` | `--agent <claude\|codex\|omo\|all>`, `--only <skill\|mcp>`, `--dry-run`, `--uninstall`, `--force` | Install the search skill and register `stylegallery-mcp` for Claude Code, Codex, and OmO ([Connect your agent](mcp.md#connect-your-agent)) |

Site compilation (requires `SG_COMPILER_ROOT`): `compile`, `timeline`, `transcribe`, `sale`, `gate`, `build`, `shots`, `probe`, `workflow`. Start with `stylegallery workflow`.

Before/after PR evidence (local Chromium, no compiler):

| Command | Options | Purpose |
| --- | --- | --- |
| `shots --before <ref\|url> --after <ref\|url>` | `--page <path>` (default `index.html`), `--out <dir>` (default `stylegallery-shots-compare` in the system temp directory), `--selector <css>`, `--threshold <0-1>` (default 0.05), `--full-page`, `--wait <ms>`, `--violations <ids>` | Capture 390 and 1440 widths x light/dark (x focus/hover with `--selector`) for a Git ref, `.` (working tree), or URL on each side; write before/after/diff PNGs, `report.json` with visual-qa `image-diff` fields, and `pr-body.md` ([Before/After PR Evidence](../quality/evidence/before-after-pr-evidence.md)) |

Other: `help` / `--help`, `version` / `--version`. The MCP server `stylegallery-mcp` exposes `search` and `read` with the same JSON, plus the governed and compiler tools.
