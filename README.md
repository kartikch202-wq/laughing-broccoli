# Kartik Chaudhary — Portfolio Website

A futuristic, lightweight, responsive personal portfolio built for an AI Engineer & Software Developer using React, TypeScript, Vite, and Tailwind CSS.

All personal information, skills, projects, internships, certifications, achievements, and social links are stored in centralized TypeScript data files under `src/data/` so updates require zero component edits.

---

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 4/5+ (with route-level `React.lazy` code splitting)
- **Styling:** Tailwind CSS + CSS custom properties (`#08090D` deep void dark theme)
- **Routing:** React Router v6
- **Animations:** Lightweight CSS keyframe animations + Framer Motion (`MotionConfig reducedMotion="user"`)
- **Icons:** Lucide React (tree-shaken)

---

## Installation & Development

```bash
npm install
npm run dev
```

### Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

---

## Centralized Data Editing Guide

### 1. Edit Personal Profile Information
Open `src/data/profile.ts` and update:
- `name`, `monogram`, `title`, `headline`, `animatedRoles`
- `email`, `phone`, `location`, `availability`
- `github`, `githubUsername`, `linkedin`, `portfolio`
- `education`, `bio`, `philosophy`, `careerGoals`, `exploring`

### 2. Replace Resume PDF
Replace `public/resume/Kartik-Chaudhary-Resume.pdf` with your actual PDF resume, or update `resume` in `src/data/profile.ts`.

### 3. Add or Edit Projects
Open `src/data/projects.ts` and add a new object to the `projects` array with a unique `slug`.
Each entry automatically generates a dedicated detail route at `/projects/<slug>`.

### 4. Add or Edit Internships / Experience
Open `src/data/experience.ts` and update or append items to the `experiences` array.

### 5. Add or Edit Skills
Open `src/data/skills.ts` to add/remove skill categories or individual skills without touching React components.

### 6. Add or Edit Certifications & Achievements
- Certifications & Courses: `src/data/certifications.ts`
- Hackathons, Awards & Publications: `src/data/achievements.ts`

---

## Customization

### Colors & Theme
Edit CSS variables in `src/styles/theme.css` and Tailwind color tokens in `tailwind.config.ts`:
- Primary background: `#08090D`
- Secondary background: `#10121A`
- Primary accent (Electric Purple): `#8B5CF6`
- Secondary accent (Cyan): `#00D9FF`
- Highlight (Neon Green): `#B6FF5C`

### GitHub Integration
Set `githubUsername` and `github` inside `src/data/profile.ts`.
`src/services/githubService.ts` caches responses in `sessionStorage` for 15 minutes and gracefully falls back to a static preview if offline or rate-limited.

### Contact Form Configuration
Copy `.env.example` to `.env`:

```env
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

- When `VITE_CONTACT_ENDPOINT` is set, form submissions POST securely to that endpoint.
- When omitted, the form validates inputs and falls back gracefully to a pre-filled `mailto:` draft using `profile.email`.
- Never commit private API keys to `.env` or frontend code.

---

## Deployment

Build the production bundle with `npm run build` and deploy the `dist/` folder to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**.
Note: Ensure SPA fallback routing is enabled (rewriting unknown paths to `/index.html`) for React Router deep links.
