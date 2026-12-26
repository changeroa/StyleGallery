---
type: Domain Guide
title: Design Decision Sequence
description: Decide intent, information needs, and information hierarchy before interaction and visual hierarchy, then hand each production decision to its owner.
aliases: ["information hierarchy","visual hierarchy","정보 위계","시각 위계"]
questions: ["What should I decide before visual hierarchy?","정보 위계와 시각 위계는 어떤 순서로 정하나?"]
domain: product-design
lifecycle: experimental
provenance_kind: local
---

# Design Decision Sequence

Primary role: product design decision route from user intent to implementation handoff.

## Repository Boundary

This page connects decisions and names where each one is owned. It owns no layout rule, token value, component specification, or visual default. Where another document already covers a decision, this page gives only its place in the order and a link.

## Reusable Method

Decide information hierarchy before visual hierarchy. Size, spacing, and placement cannot repair a screen that has not decided what to say, why, and when.

Work through steps 1 to 5 and keep what each step leaves behind. When a premise from an earlier step changes, revisit the results that depended on it. A small change can redo only the decision it touches.

### 1. User Intent And Task

- **Look at:** user requests, the paths people actually use today, and support records. Mark anything that did not come from users as an assumption.
- **Decide:** who arrives, in what situation, to finish what.
- **Leaves behind:** a table of user, task, context, and success condition.

Ask: **Who is here, in what state, and what are they trying to do?**

### 2. Information Needs

- **Look at:** each judgment and action inside the task from step 1.
- **Decide:** which facts and evidence each judgment needs, and which can wait.
- **Leaves behind:** a table of question, needed information, source, and moment.

Ask: **What information does the next judgment or action require?** Then ask: **Is it needed now, or at a later step?**

### 3. Information Structure And Hierarchy

- **Look at:** the question table from step 2 and the order in which one answer raises the next question.
- **Decide:** grouping, priority, disclosure order, and what to leave out.
- **Leaves behind:** a content map and a chain of questions, one per section.

Each section answers one new question. Add a section only when you can say what the reader learned in the previous section and which doubt or resistance is still open. Put the result first, then a representative case, then the principle; keep the remaining detail one step behind.

### 4. Interaction

- **Look at:** what the reader has understood by now and what they can do about it.
- **Decide:** the user flow, the primary action, and the exception paths for cancelling, recovering, and undoing.
- **Leaves behind:** a user flow with the primary action and exception paths marked.

State ownership, requests, and component behavior belong to [Component Contract](../design-engineering/component-contract.md) and [State Management](../design-engineering/state-management/index.md).

### 5. Visual Expression And Hierarchy

- **Look at:** the question chain from step 3 and the evidence that actually exists.
- **Decide:** in this order, **question → fact → evidence → representation → visual hierarchy**.
- **Leaves behind:** a representation choice per question and a note of what is seen first, second, and later.

Give the largest visual weight to the element that proves the claim most directly, and move code, logs, and secondary detail behind it. Label real results and illustrative examples differently.

Choose a representative case on three criteria together: it is a real problem of the target user (representativeness), it demonstrates the core value (fit), and it can be understood at first sight (expressibility). A case that is hard to draw is not therefore unimportant.

Express the priority from step 3 with four levers:

| Lever | How it shows information priority |
| --- | --- |
| Size | The answer to the current question, or its evidence, is larger than the text that explains it. |
| Weight | Heavier type marks the few words needed for the judgment; if everything is heavy, nothing is ranked. |
| Color | A difference in color separates the item that needs attention or changed state from its surroundings, and is never the only signal. |
| Space | Less space binds items that answer one question; more space marks the start of the next question. |

### Review Questions

1. Does a section repeat information an earlier section already answered?
2. Is the evidence for the claim read before the prose that explains it?
3. What was kept so the screen reads at a glance, and what was left out on purpose?
4. Were the supporting evidence and states actually verified?
5. Does this procedure still apply when the service's purpose or the user's task is different?

## Production Decisions

These are not a second run of sequential steps. Pick only the ones the work needs; several can run in parallel, and any of them can send you back to an earlier step.

| Decision | When it opens | Where it lives |
| --- | --- | --- |
| Wayfinding | The content spans more than one page or view. | [Below](#wayfinding), [Adaptive Navigation](../platform-guides/adaptive-navigation.md) |
| Content wording | Headings, labels, or result messages are being written. | [Below](#content-wording) |
| Evidence and representation | A claim needs proof or data needs a form. | [Below](#evidence-and-representation) |
| Spatial composition, density, and responsiveness | Information, representation, and actions are known well enough to need space. | [Layout Brief Template](../guides/layout-brief.md), [Layout Planning Guide](../GUIDE.md) |
| Art direction and visual language | The hierarchy is set and the page needs a character. | [Expression Direction Brief](../visual-design/direction-brief.md) |
| Tokens and reusable components | A visual decision repeats across screens. | [Token Semantics](../design-terminology/token-semantics.md), [Component Contract](../design-engineering/component-contract.md) |
| Motion and feedback over time | Something changes on screen as a result of step 4. | [Motion Decision Tree](motion/decision-tree.md), [Motion Brief](../design-engineering/motion/motion-brief.md), [Loading, Progress, And Feedback](../design-engineering/loading-and-feedback.md) |
| Accessibility and real content | At every step, from the first one. | [Accessibility Evidence](../quality/evidence/accessibility.md), [Preferences And Accessibility](../platform-guides/preferences-and-accessibility.md), [Text Input And Internationalization](../design-engineering/text-input-and-internationalization.md) |
| Prototype, verdict criteria, and handoff | An uncertainty remains that only a built form can expose. | [Interface Craft Decisions](../design-engineering/interface-craft.md), [Webpage Generation Workflow](../guides/webpage-generation-workflow.md), [UI Verification](../design-verification/index.md), [Usability Review](../design-verification/usability-review.md) |

### Wayfinding

- **Decide:** page or view boundaries, first entry, return and deep-link entry, and what menu and link names mean.
- **Why here:** paths can be chosen only after the task (step 1) and the information structure (step 3) exist.
- **Basis:** entry points people use now, their own vocabulary, and where they were before and go next.
- **Leaves behind:** a path map, the navigation units, and the meaning of each link and menu item.
- **If wrong:** the screen someone wants exists and they cannot find it.
- **Source:** research. [Apple design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) ask for a consistent structure that helps people understand where they are and what comes next; [GOV.UK on user needs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) asks what users are trying to do and through which services or channels they do it today. Applying these to page boundaries and deep links is this page's synthesis.

### Content Wording

- **Decide:** which titles, labels, examples, button text, and result messages the reader needs to understand and judge, and what to show when information is missing.
- **Why here:** words name the information from step 2 and the actions from step 4, so both come first.
- **Basis:** the information table, the meaning of each action, and words the users recognize.
- **Leaves behind:** a content specification and a term list.
- **If wrong:** unexplained jargon, two names for one action, or a promise read as an actual result.
- **Source:** research. [GOV.UK content guidance](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/identify-user-needs/) asks that every piece of published content meet a valid user need, and that user needs be based on tasks and written in language users would recognize and use. Applying this to labels, buttons, and result messages is this page's synthesis.

### Evidence And Representation

- **Decide:** whether the reader must see a comparison, a sequence, a relationship, or a change, and therefore a table, image, chart, product screen, or working demo.
- **Why here:** the form depends on the question (step 3) and on what evidence exists; choosing it before either produces decoration.
- **Basis:** the actual evidence and the shape of the data.
- **Leaves behind:** a question-to-evidence table with a sketch of each representation, marking fact and example.
- **If wrong:** a decorative image is read as proof of performance, or unequal comparison conditions hide the cause.
- **Source:** the order from question to visual hierarchy and the fact and example distinction come from a design call between the owner and a collaborator. Research: [ONS guidance on choosing a chart type](https://service-manual.ons.gov.uk/data-visualisation/chart-types/choosing-a-chart-type) picks the chart from the data type and the relationship to show; it covers quantitative charts only, and extending the idea to other media is this page's synthesis.

## Worked Example

This is an example from one product, a landing page for Skillar. Its section order (category and core promise, proof from a real result, the knowledge structure behind the result, how an agent uses it, connection and first value) is a decision for that case. The section order and layout are not a fixed template for other products, and this page prescribes no layout, color, or component system.

For a developer who keeps re-checking false positives from AI code review, step 1 names that task before any screen exists. The evidence is then a finding that looks plausible, the check that follows, and the changed verdict, shown from the same change under the same conditions, ahead of badges or unrelated defects.

## Opinionated Guidance

The five steps came out of one design call that practiced on a single landing page. Treat them as a working order to try, not a measured method.

## Platform-Specific Guidance

Navigation conventions, text scaling, and input methods differ by platform. Check [Platform Guides](../platform-guides/index.md) before carrying a path or control from one platform to another.

## Unsupported Absolutes

No step order, table, or external guideline here shows that people understand a screen. Without observing users, do not conclude that they do.

## Verification Contract

A use of this page succeeds when a reviewer can find, for each step taken, the input it used and the result it left, can see that information hierarchy was settled before visual hierarchy, and can answer the five review questions. Judge visual result, human understanding, and correctness of real states separately.

## Source, License, And Attribution

Locally authored. Steps 1 to 5 and the review questions record a design call between the repository owner and a collaborator, held in December 2026. The inputs and results named for each step and the table of four levers are this page's elaboration of that call. The wayfinding, content, and representation entries are research synthesis; their links support only the statements beside them.

## IA Navigation

Parent: [Product Design](index.md).
Next: [Design Engineering Decision Tree](../design-engineering/decision-tree.md).
