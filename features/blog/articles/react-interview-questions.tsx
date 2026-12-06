import { readFileSync } from "node:fs"
import { join } from "node:path"

import {
  ArticleSection,
  ArticleTable,
  Callout,
  Code,
  CodeBlock,
  H3,
  InternalLink,
  OL,
  P,
  ReviewNote,
  SourceLink,
  Strong,
  UL,
  type ArticleTableRow,
  type TocItem,
} from "@/features/blog/components/article-elements"

// "React Interview Questions and Coding Challenges": the owner-approved article of 6 December 2026, from its
// public body. The publishing metadata lives in features/blog/data/posts.ts.
//
// An educational guide, not a sales page: the only links to /react-developer and /contact sit in the final
// checklist (and the page's closing CTA). It makes no traffic, virality, employer or hiring-outcome claims, and
// copies no LinkedIn post text.
//
// The two full coding challenges are real files in features/blog/examples/react-interview/ and are read here
// at build time, so the code readers see is exactly the code that is tested (see the article test). The cited
// React, MDN and W3C pages were checked on the technical review date; recheck them after a major React release
// and update the copy, `technicalReview` and the post's lastModified together.

export const technicalReview = { iso: "2026-12-06", label: "6 December 2026" } as const

export const reactDeveloperPath = "/react-developer"
const serviceCta = "view_react_developer_page"
const contactCta = "contact"

const exampleDir = join(process.cwd(), "features/blog/examples/react-interview")
const readExample = (file: string) => readFileSync(join(exampleDir, file), "utf8").trimEnd()
export const taskSearchSource = readExample("task-search.jsx")
export const projectTabsSource = readExample("project-tabs.jsx")

const docs = {
  sharingState: "https://react.dev/learn/sharing-state-between-components",
  snapshot: "https://react.dev/learn/state-as-a-snapshot",
  queueing: "https://react.dev/learn/queueing-a-series-of-state-updates",
  renderingLists: "https://react.dev/learn/rendering-lists",
  preservingState: "https://react.dev/learn/preserving-and-resetting-state",
  updatingArrays: "https://react.dev/learn/updating-arrays-in-state",
  rulesOfHooks: "https://react.dev/reference/rules/rules-of-hooks",
  noEffect: "https://react.dev/learn/you-might-not-need-an-effect",
  effectLifecycle: "https://react.dev/learn/lifecycle-of-reactive-effects",
  synchronizing: "https://react.dev/learn/synchronizing-with-effects",
  abortController: "https://developer.mozilla.org/en-US/docs/Web/API/AbortController",
  useRef: "https://react.dev/reference/react/useRef",
  memo: "https://react.dev/reference/react/memo",
  useMemo: "https://react.dev/reference/react/useMemo",
  useCallback: "https://react.dev/reference/react/useCallback",
  useContext: "https://react.dev/reference/react/useContext",
  useReducer: "https://react.dev/reference/react/useReducer",
  suspense: "https://react.dev/reference/react/Suspense",
  useTransition: "https://react.dev/reference/react/useTransition",
  component: "https://react.dev/reference/react/Component",
  testingLibrary: "https://testing-library.com/docs/react-testing-library/intro/",
  tabsPattern: "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/",
} as const

// Every page the article cites (all checked to load on the review date).
export const citedLinks: readonly string[] = Object.values(docs)

// The article's "Sources and further reading" list, as approved.
export const articleSources: readonly { href: string; title: string }[] = [
  { href: docs.snapshot, title: "React: State as a Snapshot" },
  { href: docs.queueing, title: "React: Queueing a Series of State Updates" },
  { href: docs.renderingLists, title: "React: Rendering Lists" },
  { href: docs.noEffect, title: "React: You Might Not Need an Effect" },
  { href: docs.rulesOfHooks, title: "React: Rules of Hooks" },
  { href: docs.tabsPattern, title: "W3C: Tabs Pattern" },
  { href: docs.abortController, title: "MDN: AbortController" },
]

export const articleToc: readonly TocItem[] = [
  { id: "what-to-prepare", label: "What to prepare" },
  { id: "fundamentals", label: "React fundamentals" },
  { id: "hooks-effects", label: "Hooks, effects and data" },
  { id: "performance", label: "Performance" },
  { id: "modern-react", label: "Modern React" },
  { id: "task-search-challenge", label: "Task search challenge" },
  { id: "tabs-challenge", label: "Accessible tabs challenge" },
  { id: "practise", label: "How to practise" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "final-checklist", label: "Final checklist" },
  { id: "sources", label: "Sources" },
]

const prepareRows: readonly ArticleTableRow[] = [
  { cells: ["State", "Explain why a setter does not change the value in the current render"] },
  { cells: ["Lists", "Choose stable keys and preserve the correct item state"] },
  { cells: ["Effects", "Synchronise with external systems and clean up stale work"] },
  { cells: ["Forms", "Keep an input and displayed results in sync"] },
  { cells: ["Accessibility", "Make interactive components work with a keyboard"] },
  { cells: ["Performance", "Identify an actual bottleneck before adding memoisation"] },
]

// The short snippets, shown verbatim.
export const snippets = {
  updater: "setCount(previous => previous + 1);",
  twoSetters: `function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
}`,
  twoUpdaters: `function handleClick() {
  setCount(previous => previous + 1);
  setCount(previous => previous + 1);
}`,
  keys: "{tasks.map(task => <TaskRow key={task.id} task={task} />)}",
  immutableUpdate: `setTasks(previous =>
  previous.map(task =>
    task.id === changedId ? { ...task, done: !task.done } : task
  )
);`,
  controlledInput: "<input value={query} onChange={event => setQuery(event.target.value)} />",
} as const

export function ReactInterviewQuestionsArticle() {
  return (
    <>
      <ReviewNote>
        <Strong>
          Technical review: <time dateTime={technicalReview.iso}>{technicalReview.label}</time>.
        </Strong>{" "}
        Answers checked against the current React documentation; both coding challenges were run with React
        19.
      </ReviewNote>

      <ArticleSection id="what-to-prepare" title="What should you prepare for a React interview?">
        <P>
          Prepare to explain <Strong>how React updates the UI</Strong>, then demonstrate that understanding in
          a small working feature. In practice, that means being comfortable with state snapshots, list keys,
          controlled inputs, effects, data loading, accessibility and the tradeoffs behind performance
          changes. Memorising Hook names alone will not help much when a task asks you to build a searchable
          list or fix a component that shows stale data.
        </P>
        <P>
          This guide gives concise answers to common React interview questions, followed by two coding
          exercises you can run in a React project. The examples use function components and current React
          documentation. Interview formats vary by company and role; this is a preparation guide, not a claim
          that every employer asks these questions.
        </P>
        <Callout label="Quick practice route">
          <p>
            Read the questions without the answers, explain each answer aloud, build the two exercises from
            the prompts, then compare your code with the solutions.
          </p>
        </Callout>
        <ArticleTable
          caption="What to demonstrate in each area"
          columns={[{ label: "Area" }, { label: "What to demonstrate" }]}
          rows={prepareRows}
        />
      </ArticleSection>

      <ArticleSection id="fundamentals" title="React fundamentals: questions and answers">
        <H3>1. What is the difference between props and state?</H3>
        <P>
          <Strong>Props are inputs from a parent; state is data a component retains between renders.</Strong>{" "}
          A child should not mutate either. If two siblings need the same changing value, move that state to
          their nearest common parent and pass it down. That is called lifting state up.{" "}
          <SourceLink href={docs.sharingState}>React’s guide to sharing state</SourceLink> demonstrates the
          pattern.
        </P>
        <P>
          An interview answer gets stronger when you add the design decision: keep state as close as practical
          to where it is used, then lift it only when another part of the UI needs to coordinate with it.
        </P>

        <H3>2. Why does logging state immediately after calling its setter show the old value?</H3>
        <P>
          Each render receives a <Strong>snapshot</Strong> of state. Calling a setter requests another render;
          it does not rewrite the variable captured by the event handler already running. If the next value
          depends on the previous one, use an updater function:
        </P>
        <CodeBlock code={snippets.updater} />
        <P>
          That explanation is more accurate than saying “React state is asynchronous” without qualification.
          See <SourceLink href={docs.snapshot}>State as a Snapshot</SourceLink>.
        </P>

        <H3>
          3. What happens if you call <Code>setCount(count + 1)</Code> twice in one click handler?
        </H3>
        <P>
          Starting from <Code>count === 0</Code>, this handler produces <Strong>1</Strong>, because both calls
          calculate from the same render’s <Code>count</Code>:
        </P>
        <CodeBlock code={snippets.twoSetters} />
        <P>To add two, queue two updater functions:</P>
        <CodeBlock code={snippets.twoUpdaters} />
        <P>
          React processes those queued updates in order. This is an application of{" "}
          <SourceLink href={docs.queueing}>React’s state batching explanation</SourceLink>, not a rule that
          every setter always causes an independent render.
        </P>

        <H3>4. Why do list items need keys?</H3>
        <P>
          Keys help React identify which item a rendered child corresponds to when a list changes. A stable ID
          from the data is usually the right choice:
        </P>
        <CodeBlock code={snippets.keys} />
        <P>
          An array index can cause an item to inherit the wrong local state when items are inserted, removed
          or reordered. A random key generated during render has the opposite problem: it can force a child to
          be recreated unnecessarily. See <SourceLink href={docs.renderingLists}>Rendering Lists</SourceLink>{" "}
          and <SourceLink href={docs.preservingState}>Preserving and Resetting State</SourceLink>.
        </P>

        <H3>5. Why should React state be updated without mutating an array?</H3>
        <P>
          React treats arrays and objects in state as read-only snapshots. Create a new array for a change:
        </P>
        <CodeBlock code={snippets.immutableUpdate} />
        <P>
          Mutating an existing array and passing the same reference back can make changes hard to track and
          can prevent an expected update.{" "}
          <SourceLink href={docs.updatingArrays}>React’s array-state guide</SourceLink> shows add, remove and
          update patterns.
        </P>

        <H3>6. What is a controlled input?</H3>
        <P>
          A controlled input takes its current value from React state and reports edits through a handler:
        </P>
        <CodeBlock code={snippets.controlledInput} />
        <P>
          That makes the input’s value available to other rendering logic, such as filtering a list or
          validating a form. An uncontrolled input can also be appropriate when React does not need to manage
          each edit. Choose based on the feature, not a blanket rule.{" "}
          <SourceLink href={docs.sharingState}>React’s state-sharing guide</SourceLink> introduces the
          distinction.
        </P>
      </ArticleSection>

      <ArticleSection id="hooks-effects" title="Hooks, effects and data">
        <H3>7. What are the Rules of Hooks?</H3>
        <P>
          Call Hooks at the top level of a React function component or custom Hook. Do not call them in a
          loop, condition, nested callback or after a conditional early return. React relies on a consistent
          call order across renders. The <SourceLink href={docs.rulesOfHooks}>Rules of Hooks</SourceLink>{" "}
          provide the exact constraints.
        </P>

        <H3>
          8. When do you need <Code>useEffect</Code>?
        </H3>
        <P>
          Use an Effect to synchronise with something <Strong>outside React</Strong>, such as a network
          connection, browser API or third-party widget. If you can calculate a value from props and state
          during render, calculate it there instead of creating another state value and Effect. That avoids an
          extra synchronisation path.{" "}
          <SourceLink href={docs.noEffect}>React explains when an Effect is unnecessary</SourceLink>.
        </P>
        <P>
          For the searchable list later in this guide, filtering can happen during render. It does not need{" "}
          <Code>useEffect</Code>.
        </P>

        <H3>9. Why does an Effect run again, and what belongs in its dependency array?</H3>
        <P>
          An Effect starts synchronising after a render and can stop and restart when the reactive values it
          uses change. Its dependency array should include those values. Omitting a dependency to suppress a
          rerun can leave the Effect using stale data. If the Effect seems to rerun too often, reconsider the
          surrounding design or stabilise the specific dependency that needs it; do not silence the linter
          without understanding why. See{" "}
          <SourceLink href={docs.effectLifecycle}>Lifecycle of Reactive Effects</SourceLink>.
        </P>

        <H3>10. Why might an Effect appear to run twice in development?</H3>
        <P>
          With Strict Mode, React may run an extra setup and cleanup cycle in development to expose missing
          cleanup. The fix is to make the Effect safe to set up, stop and set up again, rather than to assume
          the development cycle is a production duplicate.{" "}
          <SourceLink href={docs.synchronizing}>React’s Effects guide</SourceLink> explains this behaviour.
        </P>

        <H3>11. How do you stop an older API response from replacing newer data?</H3>
        <P>
          If the selected ID or search term changes while a request is in flight, the older request can finish
          last. Arrange cleanup so its result no longer updates the current view. For <Code>fetch</Code>, an{" "}
          <SourceLink href={docs.abortController}>
            <Code>AbortController</Code>
          </SourceLink>{" "}
          can cancel the old request; still handle cancellation and other errors separately. React’s{" "}
          <SourceLink href={docs.synchronizing}>Effect data-fetching guidance</SourceLink> also shows why
          cleanup matters. A framework’s data-loading or caching layer can be a better fit for a larger
          application.
        </P>

        <H3>
          12. What is the difference between <Code>useRef</Code> and <Code>useState</Code>?
        </H3>
        <P>
          <Code>useState</Code> stores data that should trigger a new render when it changes.{" "}
          <Code>useRef</Code> stores a mutable value that does <Strong>not</Strong> trigger a render when{" "}
          <Code>.current</Code> changes. A DOM element reference or timer ID can belong in a ref; visible UI
          data usually belongs in state. See <SourceLink href={docs.useRef}>useRef</SourceLink>.
        </P>
      </ArticleSection>

      <ArticleSection id="performance" title="Performance questions">
        <H3>
          13. What do <Code>memo</Code>, <Code>useMemo</Code> and <Code>useCallback</Code> do?
        </H3>
        <P>
          <Code>memo</Code> can skip a child render when its props are unchanged. <Code>useMemo</Code> caches
          the result of a calculation. <Code>useCallback</Code> caches a function definition. None is a
          substitute for choosing sensible state boundaries and measuring the actual slow interaction. Current
          React documentation also notes that the React Compiler can reduce the need for manual memoisation
          where it is enabled. See <SourceLink href={docs.memo}>memo</SourceLink>,{" "}
          <SourceLink href={docs.useMemo}>useMemo</SourceLink> and{" "}
          <SourceLink href={docs.useCallback}>useCallback</SourceLink>.
        </P>
        <P>
          An interview-worthy example: if filtering 40,000 records is slow, first confirm the bottleneck.
          Consider server-side filtering, pagination or list virtualisation as the data and UI require. Adding{" "}
          <Code>useMemo</Code> around the entire page is not an automatic solution.
        </P>

        <H3>14. How would you explain a React performance improvement?</H3>
        <P>
          Name the slow user action, measure it, change one cause, then measure again. Explain whether the
          bottleneck was rendering too many rows, expensive calculation, network work or layout. A claim such
          as “I used <Code>useCallback</Code> so the app became faster” is incomplete without showing what
          rerender it avoided and whether that mattered.
        </P>
      </ArticleSection>

      <ArticleSection id="modern-react" title="Architecture and modern React">
        <H3>15. When would you use Context?</H3>
        <P>
          Context lets components read a value supplied higher in the tree without passing it through every
          intermediate component. It works well for values such as a theme or locale shared by many
          descendants. Consumers re-render when the context value they use changes, so think about provider
          placement and value shape for frequently changing data. Context is a delivery mechanism; it does not
          automatically replace every feature of a data-fetching cache or a dedicated state library. See{" "}
          <SourceLink href={docs.useContext}>useContext</SourceLink>.
        </P>

        <H3>
          16. When is <Code>useReducer</Code> preferable to several <Code>useState</Code> calls?
        </H3>
        <P>
          When related state changes form a set of named actions, a reducer can make transitions easier to
          inspect. For example, a multi-step form may have <Code>edit</Code>, <Code>submit</Code>,{" "}
          <Code>success</Code> and <Code>failure</Code> actions. A few independent booleans do not
          automatically need a reducer. The choice is about clarity of state transitions, not a claim that
          reducers are inherently faster. See <SourceLink href={docs.useReducer}>useReducer</SourceLink>.
        </P>

        <H3>
          17. What does <Code>Suspense</Code> do?
        </H3>
        <P>
          <Code>{"<Suspense>"}</Code> displays a fallback while a supported child suspends during loading. It
          does <Strong>not</Strong> automatically detect a <Code>fetch</Code> call placed inside an ordinary
          Effect. Explain which framework, lazy component or Suspense-enabled data source is providing the
          loading integration. See <SourceLink href={docs.suspense}>React’s Suspense reference</SourceLink>.
        </P>

        <H3>
          18. What does <Code>useTransition</Code> do?
        </H3>
        <P>
          <Code>useTransition</Code> can mark an update as non-urgent so React can keep the interface
          responsive while rendering part of the UI in the background. It is not a replacement for debouncing
          network requests, and controlled text input updates themselves should not be put in a Transition.
          See <SourceLink href={docs.useTransition}>useTransition</SourceLink>.
        </P>

        <H3>19. How do you handle an unexpected rendering error?</H3>
        <P>
          An <Strong>error boundary</Strong> can show fallback UI when a descendant fails during rendering. It
          does not catch every error, such as an event-handler error. React currently documents error
          boundaries through class component APIs, even though ordinary new components are generally written
          as functions. Put boundaries around meaningful sections so one failure does not unnecessarily
          replace the whole interface. See{" "}
          <SourceLink href={docs.component}>React’s Component reference</SourceLink>.
        </P>

        <H3>20. How would you test a React search or tabs component?</H3>
        <P>
          Test what a person can see and operate: find the search input by its label, type a query, check the
          filtered result and empty state. For tabs, activate with a pointer and keyboard, then check focus,
          selected state and visible panel. The{" "}
          <SourceLink href={docs.testingLibrary}>React Testing Library approach</SourceLink> prioritises
          behaviour over internal implementation details. Unit tests cannot replace a real keyboard pass for
          the final interface.
        </P>
      </ArticleSection>

      <ArticleSection id="task-search-challenge" title="Coding challenge 1: build a searchable task list">
        <P>
          <Strong>Prompt:</Strong> Render a list of tasks. Add a search field and a “show incomplete only”
          checkbox. Search should ignore case. Show a useful empty state. Keep the source list intact.
        </P>
        <P>
          This is a good interview exercise because it tests controlled inputs, derived data, stable keys and
          accessible labels in one small component.
        </P>
        <CodeBlock code={taskSearchSource} title="TaskSearch.jsx" />
        <P>
          <Strong>Why this works:</Strong> <Code>visibleTasks</Code> is derived from the current inputs on
          each render. There is no second copy of filtered data to keep in sync, and no Effect is necessary.
          The IDs are stable list keys. Labels make both controls understandable to assistive technology. For
          a genuinely large list, measure before introducing memoisation, pagination or virtualisation.
        </P>
        <P>
          <Strong>Try these follow-ups:</Strong> What happens with leading spaces? What if the list comes from
          props and changes? How would you support a server-side search? Which behaviour would you test using
          the controls’ accessible names?
        </P>
      </ArticleSection>

      <ArticleSection id="tabs-challenge" title="Coding challenge 2: build keyboard-accessible tabs">
        <P>
          <Strong>Prompt:</Strong> Show three panels with tabs. Mouse clicks should change panels. The left
          and right arrow keys should move focus and select a tab; Home and End should jump to the first and
          last tab. Only the active tab should be in the normal Tab sequence.
        </P>
        <P>
          The <SourceLink href={docs.tabsPattern}>W3C tabs pattern</SourceLink> describes tab roles, selected
          state, panel relationships and keyboard behaviour. For a small panel whose content is immediately
          available, automatic activation on focus is appropriate.
        </P>
        <CodeBlock code={projectTabsSource} title="ProjectTabs.jsx" />
        <P>
          <Strong>Why this works:</Strong> Each button exposes whether it is selected and which panel it
          controls. Arrow keys move through the tab set, while Tab moves into the active panel. In this
          example all panels have simple, instantly available content. If changing tabs triggers network
          loading, manual activation with Enter/Space may be more usable than selecting on every arrow press.
        </P>
        <P>
          <Strong>Try these follow-ups:</Strong> What should happen when the tab list becomes vertical? How
          would you test focus and selected state with a keyboard? How would you keep useful panel text
          available to search crawlers in a production implementation while presenting one panel at a time?
        </P>
      </ArticleSection>

      <ArticleSection id="practise" title="How to practise without memorising answers">
        <OL>
          <li>
            <Strong>Predict before running.</Strong> For the two-setter example, write down the result and
            explain which render supplied <Code>count</Code>.
          </li>
          <li>
            <Strong>Build from the prompt.</Strong> Give yourself a short time limit for the search and tabs
            tasks, then compare behaviour rather than line count.
          </li>
          <li>
            <Strong>Test the user journey.</Strong> Use a keyboard, try an empty search, reorder list data and
            check that the UI still behaves correctly.
          </li>
          <li>
            <Strong>Explain a tradeoff.</Strong> Say why you derived filtered data during render, why IDs are
            keys and when you would choose a different data-loading approach.
          </li>
          <li>
            <Strong>Review current documentation.</Strong> React and framework behaviour evolves. Check the
            version used in the job or project rather than relying on an old interview cheat sheet.
          </li>
        </OL>
      </ArticleSection>

      <ArticleSection id="faq" title="Frequently asked React interview questions">
        <H3>Are React interview questions only about Hooks?</H3>
        <P>
          No. Hooks matter, but interview tasks may also require JavaScript fundamentals, component structure,
          data loading, styling, testing and accessible interaction. The exact mix depends on the role.
        </P>
        <H3>
          Should I use <Code>useMemo</Code> for every filtered list?
        </H3>
        <P>
          No. Start with clear code. Measure if the calculation or rerenders are costly, then apply an
          optimisation to the specific bottleneck.{" "}
          <SourceLink href={docs.useMemo}>
            React’s <Code>useMemo</Code> reference
          </SourceLink>{" "}
          describes it as a performance optimisation.
        </P>
        <H3>
          Should I put every calculation in <Code>useEffect</Code>?
        </H3>
        <P>
          No. If a value follows directly from current props and state, calculate it during render. Use an
          Effect when synchronising with an external system.{" "}
          <SourceLink href={docs.noEffect}>React’s guidance</SourceLink> provides examples.
        </P>
        <H3>What makes a strong answer to a coding exercise?</H3>
        <P>
          A working feature, clear state ownership, sensible empty and error states, keyboard support when
          relevant, and an explanation of tradeoffs. You do not need to claim the code is “production ready”
          when the exercise leaves requirements unspecified.
        </P>
      </ArticleSection>

      <ArticleSection id="final-checklist" title="Final checklist">
        <P>
          Before an interview, be able to explain state snapshots, updater functions, stable keys, immutable
          updates, controlled inputs, Effect cleanup, refs and measured performance. For more advanced roles,
          be ready to justify state architecture, loading boundaries, errors and tests. Then practise building
          a feature from an unfamiliar prompt. Being able to diagnose and improve a real interface is more
          persuasive than reciting a long list of definitions.
        </P>
        <P>
          I work on React interfaces and design-to-code implementation. If you are evaluating someone to build
          or improve a product, see my{" "}
          <InternalLink href={reactDeveloperPath} cta={serviceCta}>
            React development work
          </InternalLink>{" "}
          or{" "}
          <InternalLink href="/contact" cta={contactCta}>
            contact me
          </InternalLink>
          .
        </P>
      </ArticleSection>

      <ArticleSection id="sources" title="Sources and further reading">
        <UL>
          {articleSources.map((source) => (
            <li key={source.href}>
              <SourceLink href={source.href}>{source.title}</SourceLink>
            </li>
          ))}
        </UL>
      </ArticleSection>
    </>
  )
}
