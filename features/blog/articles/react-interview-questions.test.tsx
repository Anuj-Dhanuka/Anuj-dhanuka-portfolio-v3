import { readFileSync } from "node:fs"
import { join } from "node:path"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { site } from "@/config/site"
import {
  articleSources,
  articleToc,
  citedLinks,
  projectTabsSource,
  ReactInterviewQuestionsArticle,
  snippets,
  taskSearchSource,
  technicalReview,
} from "@/features/blog/articles/react-interview-questions"
import ProjectTabs from "@/features/blog/examples/react-interview/project-tabs.jsx"
import TaskSearch from "@/features/blog/examples/react-interview/task-search.jsx"
import { blogIndex, blogPosts, reactInterviewQuestionsPost as post } from "@/features/blog/data/posts"
import { blogIndexJsonLd, blogPostJsonLd, blogPostMetadata, blogPostUrl } from "@/features/blog/seo"

const html = renderToStaticMarkup(<ReactInterviewQuestionsArticle />)
const decode = (value: string) =>
  value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
// Visible reading text (code included): without the phone-only table labels and the screen-reader
// "(opens in a new tab)" notes.
const text = decode(
  html
    .replace(/<span[^>]*aria-hidden="true"[^>]*>[^<]*<\/span>/g, " ")
    .replace(/<span class="sr-only">[^<]*<\/span>/g, " ")
    .replace(/<[^>]+>/g, " "),
)
  .replace(/\s+/g, " ")
  .trim()
const codeBlocks = [...html.matchAll(/<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/g)].map((match) =>
  decode(match[1]),
)
const example = (file: string) =>
  readFileSync(join(process.cwd(), "features/blog/examples/react-interview", file), "utf8").trimEnd()

describe("React interview article", () => {
  it("shows both coding challenges exactly as the tested example files", () => {
    expect(taskSearchSource).toBe(example("task-search.jsx"))
    expect(projectTabsSource).toBe(example("project-tabs.jsx"))
    expect(codeBlocks).toContain(taskSearchSource)
    expect(codeBlocks).toContain(projectTabsSource)
    // Every short snippet is shown verbatim, whitespace included.
    for (const snippet of Object.values(snippets)) expect(codeBlocks).toContain(snippet)
    expect(codeBlocks).toHaveLength(Object.keys(snippets).length + 2)
    // Code blocks keep their line breaks and are keyboard-scrollable on narrow screens.
    expect(html.match(/<pre tabindex="0"/gi)).toHaveLength(codeBlocks.length)
  })

  it("renders the search challenge with labelled controls, every task and no empty state at first", () => {
    const search = renderToStaticMarkup(<TaskSearch />)
    expect(search).toContain('<label for="task-query">Search tasks</label>')
    expect(search).toMatch(/<input id="task-query" type="search" value=""/)
    expect(search).toMatch(/<label><input type="checkbox"\/>Show incomplete only<\/label>/)
    expect(search.match(/<li>/g)).toHaveLength(3)
    expect(search).toContain("Review the design (done)")
    expect(search).toContain("Test keyboard navigation (incomplete)")
    expect(search).not.toContain("No tasks match these filters.")
  })

  it("renders the tabs challenge with one tab in the Tab sequence and only its panel visible", () => {
    const tabs = renderToStaticMarkup(<ProjectTabs />)
    expect(tabs).toContain('<div role="tablist" aria-label="Project sections">')
    const tabButtons = [...tabs.matchAll(/<button [^>]*role="tab"[^>]*>/g)].map((match) => match[0])
    expect(tabButtons).toHaveLength(3)
    expect(tabButtons.map((tab) => tab.match(/aria-selected="(\w+)"/)?.[1])).toEqual([
      "true",
      "false",
      "false",
    ])
    expect(tabButtons.map((tab) => tab.match(/tabindex="(-?\d)"/i)?.[1])).toEqual(["0", "-1", "-1"])
    for (const id of ["overview", "work", "results"]) {
      expect(tabs).toContain(`id="tab-${id}" type="button" role="tab" aria-controls="panel-${id}"`)
      expect(tabs).toContain(`id="panel-${id}" role="tabpanel" aria-labelledby="tab-${id}"`)
    }
    expect(tabs.match(/role="tabpanel"[^>]*hidden=""/g)).toHaveLength(2)
    expect(tabs).toMatch(/aria-labelledby="tab-overview" tabindex="0"><p>Project summary\.<\/p>/i)
  })

  it("keeps the approved answers in the server-rendered text", () => {
    for (const phrase of [
      "Props are inputs from a parent; state is data a component retains between renders.",
      "Starting from count === 0 , this handler produces 1",
      "React processes those queued updates in order.",
      "A random key generated during render has the opposite problem",
      "React treats arrays and objects in state as read-only snapshots.",
      "Use an Effect to synchronise with something outside React",
      "With Strict Mode, React may run an extra setup and cleanup cycle in development",
      "does not trigger a render when .current changes",
      "the React Compiler can reduce the need for manual memoisation where it is enabled",
      "It does not automatically detect a fetch call placed inside an ordinary Effect.",
      "controlled text input updates themselves should not be put in a Transition",
      "React currently documents error boundaries through class component APIs",
      "Only the active tab should be in the normal Tab sequence.",
      "Being able to diagnose and improve a real interface is more persuasive than reciting a long list of definitions.",
    ]) {
      expect(text).toContain(phrase)
    }
  })

  it("makes no traffic, virality, outcome or guarantee claims, and quotes no LinkedIn posts", () => {
    expect(text).not.toMatch(
      /10,000|monthly (?:users|visitors)|viral|linkedin|guaranteed?|get (?:you )?hired/i,
    )
    expect(text).toContain("not a claim that every employer asks these questions")
  })

  it("keeps the technical review date separate from the publication date", () => {
    expect(text).toContain(`Technical review: ${technicalReview.label}`)
    expect(html).toContain(`<time dateTime="${technicalReview.iso}">`)
    expect(post.published).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it("has no H1 of its own, and every table-of-contents entry points at a section heading", () => {
    expect(html).not.toMatch(/<h1/)
    for (const item of articleToc) {
      expect(html).toContain(`<section id="${item.id}" aria-labelledby="${item.id}-title"`)
      expect(html).toContain(`<h2 id="${item.id}-title"`)
    }
    expect(html.match(/<h2 /g)).toHaveLength(articleToc.length)
    // Twenty numbered questions plus four FAQ questions.
    expect(html.match(/<h3 /g)).toHaveLength(24)
  })

  it("links every cited source in a new tab, and the hiring links only in the final checklist", () => {
    for (const href of [...citedLinks, ...articleSources.map((source) => source.href)]) {
      expect(href).toMatch(/^https:\/\//)
      expect(html).toContain(`href="${href}" target="_blank" rel="noopener noreferrer"`)
    }
    expect(articleSources).toHaveLength(7)
    const checklist = html.slice(html.indexOf('<section id="final-checklist"'))
    expect(html.match(/href="\/react-developer"/g)).toHaveLength(1)
    expect(html.match(/href="\/contact"/g)).toHaveLength(1)
    expect(checklist).toContain('data-cta="view_react_developer_page" href="/react-developer"')
    expect(checklist).toContain('data-cta="contact" href="/contact"')
  })

  it("states a reading time that matches the rendered article", () => {
    const words = text.split(" ").length
    expect(Math.ceil(words / 230)).toBe(post.readingMinutes)
  })

  it("uses one canonical URL across metadata and structured data, with the visible dates and author", () => {
    const url = `${site.url}/blog/react-interview-questions-coding-challenges`
    expect(blogPostUrl(post)).toBe(url)
    const metadata = blogPostMetadata(post)
    expect(metadata.title).toBe("React Interview Questions & Coding Challenges | Anuj Dhanuka")
    expect(metadata.description).toBe(
      "Prepare for React interviews with clear answers on state, Hooks, effects, keys and performance, plus practical coding tasks with working solutions.",
    )
    expect(metadata.alternates?.canonical).toBe(url)
    expect(metadata.openGraph).toMatchObject({
      url,
      type: "article",
      publishedTime: post.published,
      section: "React development",
    })
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image", title: post.seoTitle })

    const graph = blogPostJsonLd(post)["@graph"]
    const article = graph.find((node) => node["@type"] === "BlogPosting")!
    expect(article).toMatchObject({
      headline: "React Interview Questions and Coding Challenges: Practical Answers for Frontend Developers",
      url,
      datePublished: post.published,
      dateModified: post.lastModified,
      image: `${url}/opengraph-image`,
      articleSection: "React development",
      author: { "@id": `${site.url}/#person`, name: site.author },
    })
    expect(graph.find((node) => node["@type"] === "BreadcrumbList")).toMatchObject({
      itemListElement: [
        { name: "Home" },
        { name: "Blog", item: `${site.url}/blog` },
        { name: "React Interview Guide", item: url },
      ],
    })
    expect(graph.some((node) => node["@type"] === "FAQPage")).toBe(false)
  })

  it("highlights a phrase of each post headline exactly once, without changing its words", () => {
    for (const listed of blogPosts) {
      expect(listed.headline.split(listed.headlineAccent)).toHaveLength(2)
    }
  })

  it("is listed on the blog, which now covers React and frontend as well as Shopify", () => {
    expect(blogPosts).toContain(post)
    expect(blogIndex.title).toMatch(/React.*Frontend.*Shopify/)
    expect(blogIndex.description).toMatch(/React/)
    expect(blogIndex.quickContact.whatsappMessage).not.toMatch(/store/i)
    const listed = blogIndexJsonLd()["@graph"].find((node) => node["@type"] === "Blog") as {
      blogPost: { url: string }[]
    }
    expect(listed.blogPost.map((entry) => entry.url)).toContain(blogPostUrl(post))
  })
})
