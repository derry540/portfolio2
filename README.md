# Badr Eddine Portfolio

A cinematic video editor portfolio showcasing edits, motion work, and storytelling.

Live: https://www.prathamm.codes

---

## Overview

This portfolio presents Badr Eddine's work as a video editor:

* Editor Section → showreel, selected work (Explainers, Shorts, Client Work, Long Format), trusted clients, results

---

## Features

* Cloudinary-powered video streaming (no lag)
* YouTube + external + local video handling
* Cinematic editor portfolio layout
* Real client work showcase, filterable by category (All / Explainers / Shorts / Client Work / Long Format)
* Responsive across devices
* Smooth UI transitions and interactions

---

## Tech Stack

* React (Vite)
* TypeScript
* Tailwind CSS
* Cloudinary (video CDN)
* YouTube Embed API

---

## Project Structure

```
src/
  components/
    Hero.tsx
    Editor.tsx
    Contact.tsx
    Footer.tsx
    Navigation.tsx
    Preloader.tsx
    ...

  data/
    editorProjects.ts   <- Selected Work video entries live here

public/
  images/
```

---

## Video Handling (Important)

Videos are NOT stored in the repository.

Large video assets are hosted on Cloudinary for:

* faster load times
* reduced bundle size
* smoother playback

Example format:

```
https://res.cloudinary.com/<cloud-name>/video/upload/f_auto,q_auto/<video>.mp4
```

Shorter promotional or highlight clips can instead be linked directly as YouTube videos.

---

## Getting Started

Clone the repo:

```
git clone https://github.com/isthatpratham/pratham-folio.git
cd pratham-folio
```

Install dependencies:

```
npm install
```

Run development server:

```
npm run dev
```

Build:

```
npm run build
```

---

## Deployment

Deployed on Vercel.

* `main` branch → production

---

## Key Design Decisions

* Thumbnail-first video loading for performance
* Minimal text, visual-first editor portfolio
* CDN-based media delivery instead of local assets

---

## Contact

If you're looking to collaborate or work together:

* Portfolio: https://www.prathamm.codes

---

## License

MIT License
