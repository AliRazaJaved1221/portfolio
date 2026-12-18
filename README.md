# Ali Raza Javed — Portfolio

A clean, professional dark one-page portfolio built with React,
Tailwind CSS and framer-motion. It is tuned to stay smooth on mid-range
phones.

## Highlights

- **3D code card** in the hero (`Hero.jsx`): a layered card in real CSS 3D
  space that tilts toward the mouse on desktop. Pure CSS transforms, no
  WebGL.
- **3D tilt cards** (`src/components/TiltCard.jsx`) with a cursor-following
  glare, used for projects, skills, certificates and the about card.
  Phones get flat cards.
- **Calm background** (`src/components/Backdrop.jsx`): a faint grid and one
  soft light at the top of the page, drawn with static gradients.
- **Motion**: word-by-word headline reveal, scroll reveals, tech marquees,
  a scroll progress bar, and smooth scrolling with Lenis on mouse and
  trackpad.

## Performance

- No three.js or WebGL, so there is no large 3D bundle to download.
- No `backdrop-filter` blur on cards and no animated blur blobs, the two
  effects that slow phones down most.
- Icon animations play once when they come into view (and on hover)
  instead of looping forever.
- Skill bars animate with `transform`, not `width`, so they never trigger
  layout.
- Phones keep native scrolling; Lenis only runs with a mouse or trackpad.
- Visitors with the OS "reduce motion" setting get no animations.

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
    Backdrop.jsx           static grid + light at the top of the page
    TiltCard.jsx           3D tilt + glare glass card
    CustomCursor.jsx       custom cursor (mouse devices only)
    Navbar.jsx             sticky nav with scroll-spy and progress bar
    Hero.jsx  About.jsx  Skills.jsx  Projects.jsx  Experience.jsx
    Education.jsx  Certificates.jsx  Contact.jsx  Footer.jsx
    SectionHeading.jsx     shared numbered section heading
    AnimatedIcon.jsx       small looping icon animations
  data/portfolioData.js    <- your content
  lib/                     motion variants, smooth scroll, reduced-motion check, contact form
  App.js  index.js  index.css
```
