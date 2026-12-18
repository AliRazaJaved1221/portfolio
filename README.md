# Ali Raza Javed — Portfolio (3D Edition)

A dark, cinematic one-page portfolio built with React, Tailwind CSS,
framer-motion and three.js (via React Three Fiber).

## Highlights

- **3D knowledge core** (`src/components/three/Scene.jsx`): one fixed WebGL
  canvas behind the whole page. A morphing glass orb sits inside a rotating
  knowledge-graph network with orbit rings, beside the hero headline. As
  you scroll, the camera glides down through a star field and floating
  shapes, and the core drifts to the edge of the screen so it never covers
  the content. It reacts to the mouse on desktop.
- **Smooth scrolling** with Lenis (`src/lib/useSmoothScroll.js`), including
  smooth in-page anchor jumps that land clear of the fixed navbar.
- **3D tilt cards** (`src/components/TiltCard.jsx`) with a cursor-following
  glare, used for projects, skills, certificates and the about card.
- **Motion**: masked word-by-word headline reveal, blur-in entrances,
  springy scroll reveals, animated tech marquees and a scroll progress bar.
- **Typography**: Space Grotesk (display), Inter (body), JetBrains Mono
  (labels), loaded from Google Fonts in `public/index.html`.

## Performance and accessibility

- three.js is lazy-loaded in its own chunk, so the page paints first and
  the 3D scene fades in once it is ready.
- Pixel ratio is capped and drops automatically on slower devices; phones
  get fewer particles and lighter geometry.
- Devices without WebGL, and visitors with the OS "reduce motion" setting,
  keep a calm CSS backdrop (`src/components/Backdrop.jsx`) instead of the
  3D scene. Smooth scrolling and the custom cursor are skipped for them too.
- The custom cursor only runs on devices with a mouse.

## Editing content

All content (name, bio, skills, projects, experience, education,
certificates, email and social links) lives in:

```
src/data/portfolioData.js
```

Colors, fonts and animation keyframes are in `tailwind.config.js`.

## Run it

```bash
npm install
npm start
```

Then open http://localhost:3000.

## Test and build

```bash
npm test -- --watchAll=false   # smoke test: every section renders
npm run build                  # static build in /build
```

## Structure

```
src/
  components/
    three/Scene.jsx        3D canvas: knowledge core, stars, floating shapes
    Backdrop.jsx           CSS background under (or instead of) the canvas
    TiltCard.jsx           3D tilt + glare glass card
    CustomCursor.jsx       custom cursor (mouse devices only)
    Navbar.jsx             sticky nav with scroll-spy and progress bar
    Hero.jsx  About.jsx  Skills.jsx  Projects.jsx  Experience.jsx
    Education.jsx  Certificates.jsx  Contact.jsx  Footer.jsx
    SectionHeading.jsx     shared numbered section heading
    AnimatedIcon.jsx       small looping icon animations
  data/portfolioData.js    <- your content
  lib/                     motion variants, smooth scroll, WebGL check, contact form
  App.js  index.js  index.css
```
