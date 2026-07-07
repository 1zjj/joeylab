# Joey's Lab Home Prototype Specification

> Version: v0.1  
> Project: Joey's Lab  
> Subtitle: Interactive Robotics Laboratory Portal  
> Goal: Build a clean, academic-minimal, single-page laboratory website prototype.  
> Current stage: content-light visual prototype; most information should remain as placeholders for future replacement.

---

## 1. Core Design Direction

This prototype is **not** a complex animated tech website.  
It should be a **minimal academic laboratory landing page** with strong readability and a clear top-to-bottom structure.

The page should feel close to:

- Yunzhou Li style profile section: photo + text introduction + external links.
- Wenlong Huang style News list: compact, high-density, academic update list.
- Wenlong Huang style Research list: left media, right text, paper/project information.

The final page should be:

- Minimal
- Academic
- Clean
- Readable
- Easy to extend
- Single-page vertical scroll
- No unnecessary dynamic effects

The only required interaction for v0.1:

> In the Research section, each project media block should show a static image by default, and when the mouse hovers over it, a short demo video plays for about 5–6 seconds.

---

## 2. Global Visual Rules

Use the following typography and color values globally.

```css
body {
  font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  font-size: 15px;
  line-height: 1.72; /* approximately 25.8px */
  color: #23262A; /* rgb(35, 38, 42) */
  background-color: #FBFBF9; /* rgb(251, 251, 249) */
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
}
```

Global layout recommendations:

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

Avoid:

- Heavy gradients
- Particle effects
- Complex transitions
- 3D effects
- Glassmorphism
- Large hero animations
- Excessive cards and shadows

Use:

- Text hierarchy
- Alignment
- Clean spacing
- Light borders
- Subtle hover states
- Academic blue links
- Red highlight only for important labels

---

## 3. Page Structure

The whole website currently contains only one page: **Home**.

The Home page has five sections from top to bottom:

```text
Home
│
├── 1. Lab / Professor Introduction
├── 2. News
├── 3. Research
├── 4. Mentoring
└── 5. Assets
```

There should be no multi-page routing in the first version unless the project scaffold already has a router. If using Vue, keep it as one Home page and componentize each section.

---

## 4. Section 1 — Lab / Professor Introduction

### Goal

Introduce Joey's Lab and the main principal investigator / professor.

### Layout

Reference: Yunzhou Li personal homepage profile style.  
But for this project, the photo should be on the **right**, and all text should be on the **left**.

Desktop layout:

```text
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  Joey's Lab / 陈铮一 博士                         [ Photo ]   │
│                                                              │
│  Interactive Robotics Laboratory Portal          [ Photo ]   │
│                                                              │
│  Main introduction text...                       [ Photo ]   │
│                                                              │
│  Research directions...                          [ Photo ]   │
│                                                              │
│  Email / GitHub / LinkedIn / Scholar / Lab        [ Photo ]   │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

Mobile layout:

```text
[ Photo ]

Joey's Lab / 陈铮一 博士
Interactive Robotics Laboratory Portal
Introduction text...
Links...
```

### Content requirements

Use the following current information, but keep it easy to edit later.

Main PI:

```text
陈铮一 博士
```

Research directions:

```text
1. 建筑机器人的自主导航与灵巧操作
2. 多智能体协同作业与调度优化
3. 大模型驱动的基础设施治理
```

Current projects:

```text
- Semantic Navigation
- KUKA 造楼机（18轴联动）
- 机械臂操作与控制
```

Suggested displayed copy:

```text
Joey's Lab explores intelligent robotics for future infrastructure, focusing on autonomous navigation, dexterous manipulation, multi-agent collaboration, and foundation-model-driven infrastructure intelligence.
```

### Typography

Name:

```css
font-family: inherit;
font-size: 34px;
font-weight: 800;
line-height: 1.2;
letter-spacing: -0.03em;
```

Subtitle:

```css
font-size: 15px;
font-weight: 500;
color: rgba(35, 38, 42, 0.72);
```

Body:

Use global body typography.

### Image

Use a placeholder image if no real portrait is provided.

Recommended placeholder file path:

```text
/public/placeholders/pi-placeholder.jpg
```

Or use a CSS placeholder block:

```text
Photo Placeholder
```

### Links

Add external links using icons or text labels:

```text
Email / GitHub / LinkedIn / Google Scholar / Lab
```

If real URLs are not provided, use `#` placeholders.

---

## 5. Section 2 — News

### Goal

Provide a compact academic update list.

### Layout

Reference: Wenlong Huang News section.

Use a clean unordered list with compact rows:

```text
News
────────────────────────────────────────
• Jul 2026  Joey's Lab website prototype started.
• Jul 2026  Semantic Navigation project placeholder added.
• Jul 2026  KUKA 18-DoF construction robot project placeholder added.
• Jun 2026  Robotic manipulation project placeholder added.
[show more]
```

### Row structure

Each news item contains:

```ts
{
  date: "Jul 2026",
  text: "Joey's Lab website prototype started.",
  links?: [],
  highlight?: []
}
```

### Styling

Date should be bold and muted:

```css
.news-date {
  font-weight: 700;
  color: #5C6670;
  min-width: 92px;
  display: inline-block;
}
```

Important text can be red:

```css
.highlight-red {
  color: #E53935;
  font-weight: 600;
}
```

Links use academic blue:

```css
.news a {
  color: #245E8F;
}
```

### Interaction

Add a simple `show more / show less` toggle.

Default: show 8 items.  
If there are fewer than 8 placeholder items, still implement the logic so future news can expand naturally.

---

## 6. Section 3 — Research

### Goal

Show current and future research/project items with visual media on the left and descriptions on the right.

Reference: Wenlong Huang Research section.

### Layout

Each research item:

```text
┌──────────────────────────────────────────────────────────────┐
│ [ image / hover video ]   Project Title                      │
│                           Authors / Team                     │
│                           Status / venue / tag               │
│                           Project Page / Paper / Code / Video │
│                           Short description                  │
└──────────────────────────────────────────────────────────────┘
```

### Required interaction

Left media area:

- Default: show a static image.
- On mouse hover: play a short muted demo video, about 5–6 seconds.
- On mouse leave: pause video and reset to the first frame.
- If no video is available, keep the static placeholder.

Recommended implementation:

```html
<div class="research-media" @mouseenter="playVideo" @mouseleave="resetVideo">
  <img class="poster" src="..." />
  <video class="demo-video" muted playsinline preload="metadata" src="..." />
</div>
```

Better implementation:

- Put poster image and video paths in `src/data/research.ts`.
- If `video` is empty or null, do not render video.

### Placeholder research items

Use these three items for v0.1:

1. Semantic Navigation

```text
Title: Semantic Navigation for Infrastructure Robots
Authors: Joey's Lab · Placeholder Team
Status: Project Prototype · 2026
Links: Project Page / Code / Video / Summary
Description: A placeholder project exploring semantic mapping, visual grounding, LiDAR-camera fusion, and navigation in complex construction-like environments.
```

2. KUKA 18-DoF Building Machine

```text
Title: 18-DoF Coordinated Construction Robot System
Authors: Joey's Lab · Placeholder Team
Status: Active Project · 2026
Links: Project Page / Simulation / Video / Summary
Description: A placeholder project for coordinated planning and control of a gantry-based dual-arm KUKA construction robot system with 18-axis motion.
```

3. Robotic Manipulation

```text
Title: Robotic Manipulation and Dexterous Operation
Authors: Joey's Lab · Placeholder Team
Status: Active Project · 2026
Links: Project Page / Demo / Code / Summary
Description: A placeholder project focusing on robotic arm control, manipulation primitives, task execution, and future integration with vision-language models.
```

### Styling

Research title:

```css
font-size: 17px;
font-weight: 800;
color: #245E8F;
line-height: 1.4;
```

Authors:

```css
font-size: 15px;
color: #23262A;
```

Status / awards / important labels:

```css
font-weight: 700;
color: #E53935;
```

Description:

```css
margin-top: 6px;
line-height: 1.72;
```

Item spacing:

```css
.research-item {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 28px;
  margin-bottom: 44px;
}
```

On mobile:

```css
.research-item {
  grid-template-columns: 1fr;
}
```

---

## 7. Section 4 — Mentoring

### Goal

Provide a simple text-based member / student / mentoring list.

### Layout

Pure text. No photos required.

```text
Mentoring
────────────────────────────────────────
Name                  Title / Research Direction
陈铮一                 Principal Investigator · Construction Robotics, Multi-Agent Systems
Placeholder Student A  PhD Student · Semantic Navigation
Placeholder Student B  Master Student · Manipulation and Control
Placeholder Student C  Research Assistant · Digital Twin and Simulation
```

### Row structure

```ts
{
  name: "Placeholder Student A",
  title: "PhD Student",
  direction: "Semantic Navigation"
}
```

### Styling

Use two-column layout:

```css
.mentoring-row {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 20px;
  padding: 8px 0;
  border-bottom: 1px dashed rgba(35, 38, 42, 0.16);
}
```

Mobile:

```css
.mentoring-row {
  grid-template-columns: 1fr;
  gap: 2px;
}
```

---

## 8. Section 5 — Assets

### Goal

Show 3–4 equipment / platform assets with image placeholders.

### Suggested assets

```text
- KUKA Construction Robot System
- Semantic Navigation Platform
- Robotic Arm Platform
- Sensors / Computing / Digital Twin Setup
```

### Layout

Grid of 3 or 4 cards:

```text
Assets
────────────────────────────────────────
[ image ]  [ image ]  [ image ]  [ image ]
KUKA       Navigation Arm        Sensors
```

### Styling

Keep cards minimal:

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
```

Avoid heavy shadows. Use light borders.

---

## 9. Recommended File Structure

For a Vue 3 + Vite project:

```text
joeys-lab/
│
├── public/
│   └── placeholders/
│       ├── pi-placeholder.jpg
│       ├── research-semantic.jpg
│       ├── research-kuka.jpg
│       ├── research-arm.jpg
│       ├── asset-kuka.jpg
│       ├── asset-navigation.jpg
│       ├── asset-arm.jpg
│       └── asset-sensors.jpg
│
├── src/
│   ├── components/
│   │   ├── ProfileIntro.vue
│   │   ├── NewsSection.vue
│   │   ├── ResearchSection.vue
│   │   ├── ResearchItem.vue
│   │   ├── MentoringSection.vue
│   │   └── AssetsSection.vue
│   │
│   ├── data/
│   │   ├── profile.ts
│   │   ├── news.ts
│   │   ├── research.ts
│   │   ├── mentoring.ts
│   │   └── assets.ts
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   ├── App.vue
│   └── main.ts
│
├── package.json
└── vite.config.ts
```

If using plain HTML/CSS/JS, keep the same data structure concept but implement it statically.

---

## 10. Implementation Priorities

Priority 1:

- Single page layout
- Exact global typography
- Exact background and text color
- Five sections
- Responsive layout

Priority 2:

- News show more / show less
- Research hover video behavior
- Data-driven content files

Priority 3:

- Replace placeholders with real lab content
- Replace placeholder images/videos with real media
- Add SEO metadata
- Deploy to GitHub Pages / Vercel

---

## 11. Acceptance Criteria

The prototype is considered successful if:

- The entire page uses JetBrains Mono.
- Body font size is 15px.
- Line height is 1.72 / approximately 25.8px.
- Text color is #23262A.
- Background color is #FBFBF9.
- The page scrolls vertically from top to bottom.
- There are exactly five main content blocks.
- The first block has text on the left and photo on the right on desktop.
- The News section is compact and list-based.
- The Research section has media on the left and text on the right.
- Research media can play video on hover when a video exists.
- Mentoring is text-based, with name left and title/research direction right.
- Assets section has 3–4 image placeholders.
- No unnecessary dynamic effects are added.
- All missing content remains as clear placeholders.
