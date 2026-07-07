# Cursor Iteration Prompts — Joey's Lab

Use these smaller prompts after the first implementation is complete.

---

## 1. Replace Placeholder Content Prompt

Please update only the data files under `src/data/`.  
Do not change layout or CSS.

I will provide real content for:

- Profile introduction
- News
- Research items
- Mentoring members
- Assets

Keep the same data structure.  
If any field is missing, keep the existing placeholder.

---

## 2. Fix Typography Prompt

Please audit the entire website typography and make sure it exactly follows these global rules:

```css
font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
font-size: 15px;
line-height: 1.72;
color: #23262A;
background-color: #FBFBF9;
```

The whole site should use JetBrains Mono.  
Only the name/title can be larger and bold, but it must still inherit JetBrains Mono.

Do not introduce any new fonts.

---

## 3. Research Hover Video Prompt

Please improve the Research media hover behavior.

Requirements:

- Static poster image is visible by default.
- When mouse enters the media block, play the video from the beginning.
- Video should be muted, playsinline, and preload metadata.
- When mouse leaves, pause the video, reset currentTime to 0, and show the poster image again.
- If a research item has no video path, keep the poster image only.
- Do not autoplay videos outside hover.
- Do not add external animation libraries.

---

## 4. News Section Prompt

Please adjust the News section to look more like a compact academic update list.

Requirements:

- Each row starts with a small bullet.
- Date is bold, muted, and fixed width.
- Body text starts at the same horizontal position for every row.
- Use `[show more]` and `[show less]` as text links.
- Default visible count: 8.
- No cards, no shadows, no separate row backgrounds.

---

## 5. Profile Section Prompt

Please refine the top profile/lab introduction section.

Requirements:

- Text on the left, photo on the right on desktop.
- Name/title left aligned.
- Name should be larger, bold, and still use JetBrains Mono.
- Introduction paragraph should be readable and not too wide.
- Research directions and current projects should be shown clearly.
- Contact links should appear in a single line like:

```text
Email / GitHub / LinkedIn / Google Scholar
```

- On mobile, stack cleanly.

---

## 6. Mentoring Section Prompt

Please make the Mentoring section a clean two-column text list.

Requirements:

- Left column: name.
- Right column: title and research direction.
- Use dashed bottom borders between rows.
- No member photos.
- No card style.
- Mobile: stack name and description vertically.

---

## 7. Assets Section Prompt

Please refine the Assets section.

Requirements:

- Display 3–4 equipment/platform placeholders.
- Use a responsive image grid.
- Desktop: 4 columns.
- Tablet: 2 columns.
- Mobile: 1 column.
- Use light borders only.
- If an image is missing, show a clean placeholder block.
- Do not add heavy shadows or animations.

---

## 8. Responsive Audit Prompt

Please audit and improve responsive behavior.

Check:

- 1440px desktop
- 1024px tablet
- 768px tablet
- 430px mobile
- 390px mobile

Requirements:

- No horizontal scrolling.
- Profile image should not overflow.
- Research media should stack above text on mobile.
- News rows should remain readable.
- Assets should become one column on small screens.

---

## 9. Deployment Preparation Prompt

Please prepare this static Vue/Vite site for deployment.

Requirements:

- Ensure `npm run build` works.
- Fix any TypeScript errors.
- Add basic metadata in `index.html`:
  - title: Joey's Lab
  - description: Interactive Robotics Laboratory Portal
- Add clear README instructions:
  - install dependencies
  - run locally
  - build
  - where to replace content
- Do not add backend code.

---

## 10. Add a New Research Item Prompt

Please add a new research item to the Research section by editing only the data file.

New item:

```text
Title:
Authors:
Status:
Links:
Description:
Poster image:
Hover video:
```

Keep the same visual style and data structure.
