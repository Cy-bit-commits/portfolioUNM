# Cyrus Dale C. Bahinting — Portfolio

A personal portfolio website for Cyrus Dale C. Bahinting, a student and aspiring web developer at the University of Northwestern Mindanao. It introduces Cyrus, shows selected web projects and skills, and includes a photo journal with an optional expandable gallery.

The site is built with Next.js, React, TypeScript, and Tailwind CSS. It is designed to deploy from GitHub to Vercel.

## Contents

- [What the site includes](#what-the-site-includes)
- [Technology](#technology)
- [Project structure](#project-structure)
- [Run the project locally](#run-the-project-locally)
- [Update the content](#update-the-content)
- [Publish changes to GitHub](#publish-changes-to-github)
- [Deploy on Vercel](#deploy-on-vercel)
- [Privacy note](#privacy-note)

## What the site includes

- A homepage introduction with a profile photo and links to GitHub and LinkedIn.
- An about section describing Cyrus's studies and interest in web development.
- A photo journal featuring family and friends.
- A disclosure control labeled "Curious about me?" that visitors can open to see more photos.
- A skills list and project showcase with project images, descriptions, technologies, live links, and repository links.
- A contact section.

## Technology

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint
- Vercel for hosting and deployment

## Project structure

```text
app/
  globals.css       Tailwind CSS import and global styles
  layout.tsx        Root layout, fonts, and page metadata
  page.tsx          Homepage, navigation, photo journal, skills, and contact
components/
  ProjectCard.tsx   Project card component
  RetroShowcase.tsx Project showcase
  StackBadge.tsx    Technology badge component
data/
  projects.ts       Project descriptions, images, technologies, and links
public/
  *.jpg, *.jpeg     Profile and personal photos served as static assets
  projects/        Project preview images
```

Files in `public/` are available from the site root. For example, `public/family.jpeg` is displayed in the page using `/family.jpeg`.

## Run the project locally

Install the dependencies with npm:

```bash
npm ci
```

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser. Changes to the source files will appear during development.

To check the project before publishing, run:

```bash
npm run lint
npm run build
```

To serve a production build locally:

```bash
npm run build
npm run start
```

## Update the content

### Homepage and photo journal

Edit [`app/page.tsx`](./app/page.tsx) to update the introduction, about text, navigation, photo journal, skills, and contact details.

Personal photos are stored in `public/`. To add a photo:

1. Copy the image into `public/`, preferably using a short filename without spaces, such as `trip.jpg`.
2. Add an image entry in the Photo Journal section of `app/page.tsx`.
3. Use the public URL path in the image source, such as `src="/trip.jpg"`.
4. Provide a meaningful `alt` description and update the width and height to match the image.
5. Add a caption that describes the photo without assuming details that are not known.

The extra gallery is inside an HTML `<details>` element. Photos placed inside that element remain hidden until a visitor opens "Curious about me?". Add more entries within its gallery grid to make additional photos available on expansion.

### Projects

Edit [`data/projects.ts`](./data/projects.ts) to add or change a project. Each project can include:

- `id`: unique identifier for the project
- `title`: project name
- `year`: year associated with the project
- `vibeBadge`: short category label
- `summary` and `details`: short and longer descriptions
- `image`: image path under `public/`
- `stack`: technologies used
- `liveUrl` and `repoUrl`: optional links to the live project and source repository

Put project preview images in `public/projects/` and reference them with paths such as `/projects/my-project.png`.

### Page title and description

Edit the `metadata` object in [`app/layout.tsx`](./app/layout.tsx) to change the browser title and search/social description.

### Contact information

The contact link is currently in `app/page.tsx`. Replace its email address with the address you want visitors to use before publishing.

## Publish changes to GitHub

The project is stored in the GitHub repository [Cy-bit-commits/portfolioUNM](https://github.com/Cy-bit-commits/portfolioUNM). After editing files, review the changes in VS Code Source Control or use the terminal:

```bash
git status
git add README.md
git commit -m "Describe your change"
git push
```

For another change, replace `README.md` with the path you edited. If you have reviewed all changed files and want to stage them together, use `git add -A` instead.

Git requires a commit name and email. Configure them once on your computer, replacing the example values with your own:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Use an email associated with your GitHub account, or a GitHub-provided noreply address if you prefer not to publish your personal email in commit history.

If this local project has not yet been connected to the existing GitHub repository, add it as the `origin` remote:

```bash
git remote add origin https://github.com/Cy-bit-commits/portfolioUNM.git
git push -u origin HEAD
```

If `git remote -v` already lists the correct repository, skip `git remote add origin` and just push. Do not force-push if GitHub rejects a push; inspect the error and reconcile the repository histories safely.

To recreate the project on another computer, clone the repository and install its dependencies:

```bash
git clone https://github.com/Cy-bit-commits/portfolioUNM.git
cd portfolioUNM
npm ci
npm run dev
```

## Deploy on Vercel

The repository can be connected to Vercel for a public website:

1. Sign in to Vercel and choose **Add New → Project**.
2. Import the `Cy-bit-commits/portfolioUNM` GitHub repository. Authorize access to the repository if Vercel requests it.
3. Keep the root directory as `./` and use the detected Next.js preset and default build settings.
4. Choose **Deploy** and wait for the build to complete.
5. Open the Vercel `*.vercel.app` URL to view the published site.

Once connected, Vercel automatically builds and deploys new commits pushed to the production branch. No custom domain is required to use the Vercel URL.

## Privacy note

The website is intended to be public. Images stored in `public/` and used by the site can be viewed by visitors, including photos in the expandable gallery. Before deploying, make sure people shown in the photos are comfortable with them being shared publicly. Do not commit passwords, API keys, or other private information.
