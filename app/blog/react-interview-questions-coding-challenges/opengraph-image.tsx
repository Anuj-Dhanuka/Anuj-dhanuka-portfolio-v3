import { reactInterviewQuestionsPost as post } from "@/features/blog/data/posts"
import { hireOgImage, hireOgSize } from "@/features/hire-pages/og-image"

export const alt = post.imageAlt
export const size = hireOgSize
export const contentType = "image/png"

// The article's representative image (also the BlogPosting image): the guide's subject and what it covers.
// No React logo, employer or client marks, and no traffic or result figures.
export default function ReactInterviewQuestionsImage() {
  return hireOgImage({
    kicker: "REACT INTERVIEW GUIDE",
    title: "React Interview Questions & Coding Challenges",
    subtitle: "State · Hooks · Effects · Keys · Performance · Accessible tabs",
    path: "/blog/react-interview-questions-coding-challenges",
  })
}
