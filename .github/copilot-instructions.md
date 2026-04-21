# AI Coding Assistant Instructions

## Project Overview
This is a React TypeScript portfolio website using Vite, featuring a 3D character model with scroll-triggered animations. Key technologies: React, Three.js, GSAP, WebGL.

## Architecture
- **Main App Structure**: `App.tsx` wraps `MainContainer` (sections) and `Character` (3D model) in `LoadingProvider`.
- **Sections**: Landing, About, WhatIDo, Career, Work, Contact, TechStack (lazy-loaded on desktop).
- **3D Character**: Loaded from encrypted GLTF (`/models/character.enc`), decrypted with AES-CBC key "Character3D#@". Uses Draco compression.
- **Animations**: GSAP ScrollTrigger for camera/character poses per section (e.g., `.landing-section`, `.about-section`). Bone-based animations from `boneData.ts`.
- **Text Effects**: GSAP SplitText (trial) splits `.para` and `.title` elements into words/lines for scroll reveals.
- **Smooth Scrolling**: GSAP ScrollSmoother on `#smooth-wrapper`.

## Key Patterns
- **Lazy Loading**: Use `React.lazy` for heavy components like `Character` and `TechStack`.
- **Conditional Rendering**: Character only renders on desktop (`window.innerWidth > 1024`).
- **Asset Encryption**: 3D models encrypted; decrypt in `decrypt.ts` using Web Crypto API.
- **GSAP Timelines**: Create section-specific timelines in `GsapScroll.ts` with `ScrollTrigger` scrub.
- **Bone Animations**: Reference `boneData.ts` for typing/eyebrow animations; use `createBoneAction` in `animationUtils.ts`.
- **Resize Handling**: Call `setSplitText()` and `handleResize()` on window resize.
- **Loading Progress**: Use `useLoading` context; update via `setProgress` callback.

## Development Workflow
- **Start Dev Server**: `npm run dev` (Vite with `--host`).
- **Build**: `npm run build` (TypeScript compile + Vite build).
- **Lint**: `npm run lint` (ESLint).
- **Preview**: `npm run preview` (Vite preview).
- **GSAP Plugins**: Uses trial versions; for production, replace with official Club plugins.

## Conventions
- **File Structure**: Components in `src/components/`, utils in `src/components/utils/`, styles in `src/components/styles/`.
- **Naming**: PascalCase for components, camelCase for functions.
- **Shadows/Lighting**: Enable `castShadow`/`receiveShadow` on meshes; use ACES tone mapping.
- **Event Handling**: Debounce touch events; interpolate mouse positions for smooth head rotation.
- **Error Handling**: Log GLTF load errors; handle missing animations gracefully.

## Examples
- **Add Scroll Animation**: In `GsapScroll.ts`, add `gsap.timeline({ scrollTrigger: { trigger: '.new-section', scrub: true } }).to(camera.position, { z: 20 })`.
- **New Bone Animation**: In `animationUtils.ts`, use `createBoneAction(gltf, mixer, 'newAnim', customBoneNames)` from `boneData.ts`.
- **Text Split**: Apply `className="para"` to paragraphs; `setSplitText()` handles animation setup.</content>
<parameter name="filePath">/Users/dofix/Downloads/Portfolio-Website-main/.github/copilot-instructions.md