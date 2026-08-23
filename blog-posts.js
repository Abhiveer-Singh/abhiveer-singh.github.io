/* ============================================================
   ✏️ THIS IS THE ONLY FILE YOU NEED TO EDIT TO ADD A BLOG POST.

   To add a new post:
   1. Copy one of the objects below (the { ... } block), paste it
      at the TOP of the "posts" array (so newest shows first).
   2. Change slug, title, date, excerpt, and content.
      - "slug" must be unique, no spaces (used in the post's URL).
      - "content" can contain multiple paragraphs — just add more
        <p>...</p> lines inside the backticks.
   3. Save this file and re-upload it to GitHub (same as index.html).
      That's it — no other file needs to change.
   ============================================================ */

const posts = [
  {
    slug: "onboarding-flow",
    title: "Why your onboarding flow is lying to your users",
    date: "Aug 2026",
    excerpt: "Most onboarding isn't designed to help people — it's designed to look finished. Here's the difference.",
    content: `
      <p>Most onboarding isn't designed to help people. It's designed to look finished — a checklist the product team can point to and say "done."</p>
      <p>Replace the placeholder text in this content field with your real post, written as plain HTML paragraphs.</p>
    `
  },
  {
    slug: "modular-synth-weekend",
    title: "A weekend with a modular synth (and no plan)",
    date: "Jun 2026",
    excerpt: "What patching cables taught me about designing systems with too many knobs.",
    content: `
      <p>This is placeholder content. Edit blog-posts.js to replace it with your own writing.</p>
    `
  }
];
