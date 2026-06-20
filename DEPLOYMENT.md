# Deployment Guide

## 1. Run Locally

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## 2. Build Locally

```bash
npm run build
npm run start
```

## 3. Deploy to Vercel

1. Create a GitHub repository.
2. Push this project to GitHub.
3. Open Vercel.
4. Click **Add New Project**.
5. Import the GitHub repository.
6. Framework preset should be **Next.js**.
7. Deploy.

## 4. Environment Variable

Optional but recommended after deployment:

```txt
NEXT_PUBLIC_SITE_URL=https://your-vercel-url.vercel.app
```

If you connect a custom domain later, update it to:

```txt
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 5. Edit Portfolio Content

Profile:

```txt
data/profile.js
```

Projects and project detail pages:

```txt
data/projects.js
```

Skills:

```txt
data/skills.js
```

Experience:

```txt
data/experience.js
```
