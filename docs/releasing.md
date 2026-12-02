---
type: Procedure
title: Releasing StyleGallery
description: How the stylegallery npm package is versioned and published through GitHub Actions.
---

[Back to README](../README.md) · Previous: [Governance, Lifecycle, And Docs-As-Code](../GOVERNANCE.md) · This is the last document in the reading order.

# Releasing

The npm package is published from GitHub Actions through [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers). The repository stores no npm token, and nothing is published from a local machine.

1. Open a pull request that bumps `version` in `package.json`, adds the `log.md` entry, and refreshes the search embeddings (`bun run generate:search-embeddings`, since `log.md` is embedded), the material registry, and the lifecycle hashes that the version change touches. Merge it after CI passes.
2. Create a GitHub Release from `main` whose tag is `v` plus the new version, for example `v0.1.11`.
3. Publishing the release runs [`.github/workflows/publish.yml`](../.github/workflows/publish.yml). The workflow checks that the tag matches `package.json`, runs the governance, lifecycle, reference-artifact, material, and Registrar checks, and runs `npm publish` with a short-lived OIDC credential. npm attaches provenance automatically.

The npm Trusted Publisher entry for `stylegallery` must name owner `changeroa`, repository `StyleGallery`, and workflow `publish.yml`, and must allow `npm publish`. A new entry expires unless its first publish succeeds within two days, so register it in the same sitting as a release.
