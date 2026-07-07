# Cursor Master Prompt — Joey's Lab Single-Page Website Prototype

Copy the prompt below into Cursor Agent.  
This prompt is designed for the first implementation attempt.

---

## Prompt

You are a senior frontend engineer and UI implementation specialist.

I want you to build a clean academic-minimal single-page laboratory website prototype called **Joey's Lab**.

The subtitle is:

> Interactive Robotics Laboratory Portal

This is only a first visual prototype. The lab is newly established, so most information, images, videos, members, projects, and links should remain as placeholders and be easy to replace later.

Do **not** build a flashy animated website.  
Do **not** add particle effects, 3D effects, complex transitions, GSAP, glassmorphism, or unnecessary movement.

The website should be a clean vertical scrolling page, inspired by academic personal/lab homepages such as Yunzhou Li's homepage and Wenlong Huang's homepage.

The page has exactly five main sections from top to bottom:

1. Lab / Professor Introduction
2. News
3. Research
4. Mentoring
5. Assets

The website should be implemented as a single-page frontend project.

Preferred stack:

- Vue 3
- Vite
- TypeScript
- Plain CSS or global CSS

Do not use heavy UI libraries.  
Do not use Tailwind unless the current project is already configured for Tailwind.  
Keep the implementation simple, readable, componentized, and easy to modify.

---

# 1. Global Style Requirements

Apply these global styles exactly:

```css
body {
  font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  font-size: 15px;
  line-height: 1.72;
  color: #23262A;
  background-color: #FBFBF9;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  margin: 0;
}
```

The calculated line height should be approximately:

```text
25.8px because 25.8 / 15 ≈ 1.72
```

Use these supporting styles:

```css
.page {
  max-width: 1180px;
  margin: 0 auto;
  padding: 32px 40px 80px;
}

section {
  margin-top: 56px;
}

.section-title {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
  border-bottom: 1px solid rgba(35, 38, 42, 0.12);
  padding-bottom: 8px;
  margin-bottom: 22px;
}

a {
  color: #1F5F9B;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
```

General visual rules:

- Background: #FBFBF9
- Main text: #23262A
- Link blue: #1F5F9B or #245E8F
- Important highlight red: #E53935
- Muted text: rgba(35, 38, 42, 0.68)
- Borders: rgba(35, 38, 42, 0.12)
- Avoid strong drop shadows.
- Use subtle borders and spacing instead of cards everywhere.
- Keep all content left-aligned except where layout requires otherwise.

---

# 2. Recommended Project Structure

Create or refactor the project into this structure:

```text
src/
├── components/
│   ├── ProfileIntro.vue
│   ├── NewsSection.vue
│   ├── ResearchSection.vue
│   ├── ResearchItem.vue
│   ├── MentoringSection.vue
│   └── AssetsSection.vue
│
├── data/
│   ├── profile.ts
│   ├── news.ts
│   ├── research.ts
│   ├── mentoring.ts
│   └── assets.ts
│
├── styles/
│   └── global.css
│
├── App.vue
└── main.ts
```

Put all placeholder content in the `src/data/` files, not hardcoded across many components.  
The goal is that I can later replace names, links, images, videos, and project descriptions only by editing the data files.

---

# 3. Section 1 — Lab / Professor Introduction

Build a top introduction section similar in structure to Yunzhou Li's homepage, but with the photo on the **right** and text on the **left**.

Desktop layout:

```text
Left side: name, subtitle, introduction, research directions, links
Right side: professor/lab image placeholder
```

Mobile layout:

```text
Image first or after name is acceptable, but it must stack cleanly.
```

Use this placeholder content:

```ts
export const profile = {
  name: "Joey's Lab / 陈铮一 博士",
  subtitle: "Interactive Robotics Laboratory Portal",
  description: "Joey's Lab explores intelligent robotics for future infrastructure, focusing on autonomous navigation, dexterous manipulation, multi-agent collaboration, and foundation-model-driven infrastructure intelligence.",
  researchDirections: [
    "建筑机器人的自主导航与灵巧操作",
    "多智能体协同作业与调度优化",
    "大模型驱动的基础设施治理"
  ],
  currentProjects: [
    "Semantic Navigation",
    "KUKA 造楼机（18轴联动）",
    "机械臂操作与控制"
  ],
  links: [
    { label: "Email", url: "#" },
    { label: "GitHub", url: "#" },
    { label: "LinkedIn", url: "#" },
    { label: "Google Scholar", url: "#" }
  ],
  image: "/placeholders/pi-placeholder.jpg"
}
```

If the placeholder image does not exist, create a CSS placeholder box instead of breaking the page.

Name styling:

```css
.profile-name {
  font-family: inherit;
  font-size: 34px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  margin: 0 0 12px;
}
```

Subtitle:

```css
.profile-subtitle {
  font-size: 15px;
  color: rgba(35, 38, 42, 0.72);
  margin-bottom: 18px;
}
```

Image block:

```css
.profile-image {
  width: 320px;
  max-width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border: 1px solid rgba(35, 38, 42, 0.24);
}
```

Links should be displayed in one line if possible:

```text
Email / GitHub / LinkedIn / Google Scholar
```

Use text labels first. Icons are optional. If adding icons, keep them black/simple and accessible.

---

# 4. Section 2 — News

Build a compact academic-style news list inspired by Wenlong Huang's News section.

Section title:

```text
News
```

Default placeholder data:

```ts
export const news = [
  { date: "Jul 2026", text: "Joey's Lab website prototype started." },
  { date: "Jul 2026", text: "Semantic Navigation project placeholder added." },
  { date: "Jul 2026", text: "KUKA 18-DoF construction robot project placeholder added." },
  { date: "Jun 2026", text: "Robotic manipulation project placeholder added." },
  { date: "Jun 2026", text: "Mentoring section placeholder added." },
  { date: "May 2026", text: "Assets section placeholder added for future lab equipment." },
  { date: "May 2026", text: "Foundation-model-driven infrastructure intelligence direction placeholder added." },
  { date: "Apr 2026", text: "Multi-agent collaboration and scheduling direction placeholder added." },
  { date: "Apr 2026", text: "Autonomous navigation and dexterous manipulation direction placeholder added." }
]
```

Display format:

```text
• Jul 2026  Joey's Lab website prototype started.
```

Style date bold and muted:

```css
.news-date {
  font-weight: 700;
  color: #5C6670;
  min-width: 92px;
  display: inline-block;
}
```

Implement `show more / show less`:

- Show 8 items by default.
- If clicked, show all items.
- If clicked again, collapse back.
- Keep the link text as `[show more]` and `[show less]`.

Do not use cards for news.  
Do not add background blocks for each row.  
Keep it text-based.

---

# 5. Section 3 — Research

Build a research/project list inspired by Wenlong Huang's Research section.

Each research item has:

- Left: static image by default; video plays on hover if video exists.
- Right: project title, authors/team, status/tag, links, description.

Use this placeholder data:

```ts
export const research = [
  {
    title: "Semantic Navigation for Infrastructure Robots",
    authors: "Joey's Lab · Placeholder Team",
    status: "Project Prototype · 2026",
    links: [
      { label: "Project Page", url: "#" },
      { label: "Code", url: "#" },
      { label: "Video", url: "#" },
      { label: "Summary", url: "#" }
    ],
    description: "A placeholder project exploring semantic mapping, visual grounding, LiDAR-camera fusion, and navigation in complex construction-like environments.",
    poster: "/placeholders/research-semantic.jpg",
    video: ""
  },
  {
    title: "18-DoF Coordinated Construction Robot System",
    authors: "Joey's Lab · Placeholder Team",
    status: "Active Project · 2026",
    links: [
      { label: "Project Page", url: "#" },
      { label: "Simulation", url: "#" },
      { label: "Video", url: "#" },
      { label: "Summary", url: "#" }
    ],
    description: "A placeholder project for coordinated planning and control of a gantry-based dual-arm KUKA construction robot system with 18-axis motion.",
    poster: "/placeholders/research-kuka.jpg",
    video: ""
  },
  {
    title: "Robotic Manipulation and Dexterous Operation",
    authors: "Joey's Lab · Placeholder Team",
    status: "Active Project · 2026",
    links: [
      { label: "Project Page", url: "#" },
      { label: "Demo", url: "#" },
      { label: "Code", url: "#" },
      { label: "Summary", url: "#" }
    ],
    description: "A placeholder project focusing on robotic arm control, manipulation primitives, task execution, and future integration with vision-language models.",
    poster: "/placeholders/research-arm.jpg",
    video: ""
  }
]
```

Research item layout:

```css
.research-item {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 28px;
  margin-bottom: 44px;
  align-items: start;
}
```

Media block:

```css
.research-media {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: rgba(35, 38, 42, 0.06);
  border: 1px solid rgba(35, 38, 42, 0.12);
  position: relative;
}

.research-media img,
.research-media video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```

Title:

```css
.research-title {
  font-size: 17px;
  font-weight: 800;
  line-height: 1.4;
  color: #245E8F;
  margin: 0 0 2px;
}
```

Status:

```css
.research-status {
  color: #E53935;
  font-weight: 700;
}
```

Links:

```text
Project Page / Code / Video / Summary
```

Hover video behavior:

- If `video` is not empty:
  - Show poster image by default.
  - On hover, hide/fade poster and play video muted.
  - On mouse leave, pause video, reset `currentTime = 0`, show poster again.
- If `video` is empty:
  - Show image only.
- Videos must be `muted`, `playsinline`, and `preload="metadata"`.

Do not autoplay videos globally.

---

# 6. Section 4 — Mentoring

Build a pure text mentoring/member section.

No photos.  
No cards.  
Just clean rows.

Placeholder data:

```ts
export const mentoring = [
  {
    name: "陈铮一",
    title: "Principal Investigator",
    direction: "建筑机器人、自主导航、多智能体协同、大模型驱动基础设施治理"
  },
  {
    name: "Placeholder Student A",
    title: "PhD Student",
    direction: "Semantic Navigation"
  },
  {
    name: "Placeholder Student B",
    title: "Master Student",
    direction: "Robotic Manipulation and Control"
  },
  {
    name: "Placeholder Student C",
    title: "Research Assistant",
    direction: "Digital Twin and Simulation"
  }
]
```

Layout:

```text
Name                     Title / Research Direction
陈铮一                    Principal Investigator · 建筑机器人...
Placeholder Student A     PhD Student · Semantic Navigation
```

CSS:

```css
.mentoring-row {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 20px;
  padding: 8px 0;
  border-bottom: 1px dashed rgba(35, 38, 42, 0.16);
}

.mentoring-name {
  font-weight: 700;
}
```

---

# 7. Section 5 — Assets

Build a simple asset/equipment image grid.

Placeholder assets:

```ts
export const assets = [
  {
    name: "KUKA Construction Robot System",
    description: "Placeholder for the 18-DoF building machine platform.",
    image: "/placeholders/asset-kuka.jpg"
  },
  {
    name: "Semantic Navigation Platform",
    description: "Placeholder for mobile robot navigation and mapping assets.",
    image: "/placeholders/asset-navigation.jpg"
  },
  {
    name: "Robotic Arm Platform",
    description: "Placeholder for manipulation experiments and control demos.",
    image: "/placeholders/asset-arm.jpg"
  },
  {
    name: "Sensors and Computing",
    description: "Placeholder for LiDAR, camera, GPU, and simulation assets.",
    image: "/placeholders/asset-sensors.jpg"
  }
]
```

Layout:

```css
.assets-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.asset-card {
  border: 1px solid rgba(35, 38, 42, 0.12);
  background: rgba(255, 255, 255, 0.48);
  padding: 12px;
}

.asset-image {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: rgba(35, 38, 42, 0.06);
  border: 1px solid rgba(35, 38, 42, 0.10);
}
```

If images do not exist, show a clean placeholder block with text:

```text
Image Placeholder
```

---

# 8. Responsive Requirements

Desktop:

- Page max width around 1180px.
- Profile section uses two columns: text left, image right.
- Research section uses two columns: media left, text right.
- Assets section uses four columns.

Tablet:

- Reduce page padding.
- Assets grid becomes two columns.

Mobile:

- Page padding: 20px.
- Profile stacks vertically.
- Research items stack vertically.
- Mentoring rows stack vertically.
- Assets grid becomes one column.

Use CSS media queries.

---

# 9. Accessibility and Code Quality

- Use semantic HTML: `main`, `section`, `h1`, `h2`, `ul`, `li`.
- All images need meaningful `alt` text.
- Links should be keyboard accessible.
- Do not use empty anchor tags without labels.
- Keep components small and readable.
- Put all content in data files.
- Avoid duplicated CSS.
- Add comments only where necessary.

---

# 10. Final Deliverable

When finished, the website should look like a clean academic lab homepage with:

- JetBrains Mono used across the whole site.
- 15px body font size.
- 1.72 line height.
- #23262A text color.
- #FBFBF9 background.
- A top professor/lab intro with photo on the right.
- A compact News section.
- A Research section with left media and right text.
- Hover-to-play video behavior for research media.
- A pure text Mentoring section.
- An Assets section with 3–4 equipment placeholders.
- No unnecessary dynamic effects.
- Placeholder content wherever real materials are not provided.

After implementing, tell me:

1. Which files you created or modified.
2. How to run the site locally.
3. Where I should replace the placeholder images/videos/text later.
