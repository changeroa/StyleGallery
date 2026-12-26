---
type: Domain Guide
title: Transition Stability Test Methods
description: Choose test layers and Playwright example code for position, focus, scroll, and layout-shift checks while a response is held pending.
aliases: ["playwright boundingBox", "hold response pending", "layout shift observer", "응답 보류", "Layout Shift 기록"]
questions: ["How do I test that a toolbar does not move while a request is pending?"]
domain: design-verification
lifecycle: experimental
provenance_kind: local
reviewed_on: 2026-12-19
---

# Transition Stability Test Methods

Primary role: test method and example code reference.

This page assumes the common verdict and evidence rules in [UI Verification](index.md) (scope and expected values, counting only executed checks as verification, the four verdicts, severity, and reporting) and does not repeat them. Do not judge from this page alone.

## Repository Boundary

This page holds only methods and example code for checking the conditions defined in [Transition Stability Conditions](transition-stability.md). Replace the example routes, selectors, and tolerances after checking the actual project. This page covers verification methods for product UI work and does not change reusable Layout pattern CSS or the StyleGallery repository's evidence-admission rules.

## Reusable Method

This document is used to choose methods and example code for checking the conditions defined in [Transition Stability Conditions](transition-stability.md). Choose the kind of test by the behavior to prove rather than by the framework in use.

### 1. Choosing a method: which check fits this question?

| Question to verify | Method to consider first | Evidence to confirm |
| --- | --- | --- |
| Which states are allowed after a given event? | State-transition unit and component tests | State, output, allowed and forbidden transitions |
| Do the existing selection and input stay during a refetch? | Component tests and browser E2E | Selected item, input value, displayed content |
| Does the toolbar or a core area move before and after loading? | Playwright element position and size measurement | `boundingBox()` compared per state |
| Do focus and scroll position stay after an update? | Measure the active element and scroll values in the browser | `document.activeElement`, `scrollTop` |
| Does the screen move during the transition and come back? | Measurement during the transition, or Layout Shift observation | Position change over time and shift records |
| Did previous messages disappear after completion? | Absence checks in browser E2E | Previous loading, error, and completion messages hidden |
| Did the screen composition or visual presentation change? | Screenshot regression checks on the needed regions | Baseline images from a fixed environment and their diff |
| On narrow screens, do elements overlap, overflow horizontally, or clip text? | Per-viewport E2E and layout-condition checks plus capture review | Bounds of key elements, reachability, captures |

Rather than stacking several tests on one preservation condition, verify first at the fastest stable layer and keep browser tests only for conditions that need real browser rendering.

### 2. Reproducing asynchronous state: how do you catch the pending moment?

Finish preparing network response control before starting the request. Confirm that the request actually happened, check the loading UI and layout conditions while holding the response, then complete the response or return an error and verify the following state. When accessibility information exposes the state, wait on it; use a stable test ID if needed.

#### Position preservation example

The code below shows the structure for checking that the editing toolbar's vertical position stays the same during a refetch and that the refetch indicator disappears afterward. Replace the route, response format, accessible names, and tolerance after checking the actual project.

```ts
import { test, expect } from '@playwright/test';

test('editor toolbar keeps its position during a refetch', async ({ page }) => {
  await page.goto('/posts');

  const toolbar = page.getByTestId('editor-toolbar');
  await expect(toolbar).toBeVisible();
  const before = await toolbar.boundingBox();
  expect(before).not.toBeNull();

  let release!: () => void;
  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });

  let markIntercepted!: () => void;
  const intercepted = new Promise<void>((resolve) => {
    markIntercepted = resolve;
  });

  await page.route('**/api/posts**', async (route) => {
    markIntercepted();
    await pending;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([{ id: 'post-1', title: 'Document' }]),
    });
  });

  try {
    await page.getByRole('button', { name: 'Refresh' }).click();
    await intercepted;
    await expect(page.getByTestId('posts-refreshing')).toBeVisible();

    const during = await toolbar.boundingBox();
    expect(during).not.toBeNull();

    // 2px is an example value. Set the real tolerance from the screen's preservation condition.
    expect(Math.abs(during!.y - before!.y)).toBeLessThanOrEqual(2);
  } finally {
    release();
  }

  await expect(page.getByTestId('posts-refreshing')).toBeHidden();
  const after = await toolbar.boundingBox();
  expect(after).not.toBeNull();
  expect(Math.abs(after!.y - before!.y)).toBeLessThanOrEqual(2);
});
```

This example compares the position at three points in time. To also verify brief movement between two measurements, add frame-level observation or the Layout Shift recording below. `page.route()` may fail to intercept requests made through mechanisms such as a service worker, so confirm that it actually intercepted the request.

#### Focus and scroll preservation example

The code below assumes the same response-holding setup as the example above and shows only the part that measures whether input focus and the list's inner scroll position stay the same before and after an update. Replace the selectors and tolerance to fit the actual project.

```ts
const list = page.getByTestId('post-list');
const titleInput = page.getByRole('textbox', { name: 'Title' });

await list.evaluate((el) => { el.scrollTop = 600; });
await titleInput.focus();
const scrollBefore = await list.evaluate((el) => el.scrollTop);

// Trigger the update while the response is held, then release it and measure.
await expect(page.getByTestId('posts-refreshing')).toBeHidden();

await expect(titleInput).toBeFocused();
const scrollAfter = await list.evaluate((el) => el.scrollTop);
expect(Math.abs(scrollAfter - scrollBefore)).toBeLessThanOrEqual(1);
```

#### Layout Shift recording example

Collecting `layout-shift` entries with the browser's `PerformanceObserver` shows when movement happened during rendering and which elements were affected. Check support, then register the observer before the transition starts. CLS calculation excludes shifts right after recent user input, but a UI test that must also catch unexpected movement right after a click should collect entries where `hadRecentInput` is true and judge them by the test's own tolerance.

```ts
await page.evaluate(() => {
  (window as any).__shifts = [];
  if (!PerformanceObserver.supportedEntryTypes.includes('layout-shift')) return;
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries() as any[]) {
      (window as any).__shifts.push({
        value: entry.value,
        hadRecentInput: entry.hadRecentInput,
        nodes: (entry.sources ?? []).map((s: any) => s.node?.nodeName ?? null),
      });
    }
  }).observe({ type: 'layout-shift', buffered: false });
});

// Trigger the transition, wait until it finishes, then read the records.
const shifts = await page.evaluate(() => (window as any).__shifts);
```

Support for this API differs by browser, and some changes are not recorded, such as a change that only resizes without moving other elements, or visual transforms. Use `layout-shift` as supporting evidence for finding causes; it does not replace verifying the size, position, and state of key elements. An empty record from an unsupported browser does not mean there was no movement.

### 3. Recording failures: what do you keep?

When a test fails, keep the state transition, the reproduction input, the expected preservation condition, and the observed difference. Do not record an intermediate state you could not observe as verified.

### References

- [Playwright network interception](https://playwright.dev/docs/network)
- [Playwright screenshot comparison](https://playwright.dev/docs/test-snapshots)
- [MDN LayoutShift](https://developer.mozilla.org/en-US/docs/Web/API/LayoutShift)
- [web.dev CLS](https://web.dev/articles/cls)

## Opinionated Guidance

The question order, tables, and example values on this page are this domain's practical proposals. Take the actual pass criteria from requirements, existing decisions, and agreed product behavior; when they conflict with these proposals, follow the product decision and note the difference in the report.

## Platform-Specific Guidance

The default target is web UI running in a browser. The default responsive range (1440×900 and 390×844 CSS px, plus light and dark pairs when supported) follows the common rules in [UI Verification](index.md). When a comparison with native platform conventions is needed, also read [Platform Guides](../platform-guides/index.md), and do not use a mobile-size check as proof of real-device keyboard or touch behavior.

## Unsupported Absolutes

The 2px and 1px tolerances in the examples are example values. An empty `layout-shift` record from an unsupported browser does not mean there was no movement.

## Verification Contract

Record each required check item from applying this page as pass, fail, unverified, or not applicable, and keep source-traced results separate from executed and observed results. Accept only verdict evidence produced after the target source was last modified. `scripts/validate-domains.mjs` checks this page's structure and membership.

## Source, License, And Attribution

Locally authored. Adapted to the repository's document conventions and translated into English from `references/transition-stability-tests.md` (2026-11-23 revision) of the `ui-verification` verification bundle maintained by the StyleGallery owner, written in Korean; the judgment criteria in the body are unchanged. External literature is summarized, not copied; per-source applicability is in [UI Verification Sources And Scope](sources.md). Documentation is licensed under [CC BY 4.0](../docs/LICENSE-CC-BY-4.0.txt).

## IA Navigation

Parent: [UI Verification](index.md).
Next: [Exploratory UX QA And HAR Reports](exploratory-qa.md).
