# Ali Raza Javed — Portfolio

A playful, scrapbook-style one-page portfolio built with React, Tailwind CSS
and framer-motion: warm paper background, hand-drawn underlines,
Polaroid photos and lots of small interactions.

## Sections

- **Intro screen** (`Loader.jsx`): avatar, a handwritten hello and a thin
  progress line. Shown once per visit.
- **Hero** (`Hero.jsx`): big name with a hand-drawn underline, stats,
  two buttons, and a cut-out portrait that leans toward the cursor on
  desktop while the shapes behind it move the other way.
- **About** (`About.jsx`): a stack of Polaroids; tap the front one to
  send it to the back. Bio and four info cards beside it.
- **Work** (`Projects.jsx`): project cards with small drawn previews.
- **Journey** (`Journey.jsx`): a winding line that draws itself as you
  scroll, with an avatar travelling along it past taped Polaroids.
- **Toolbox** (`Toolbox.jsx`): every skill as a draggable sticker, with a
  Shuffle button. Works with touch too.
- **Milestones** (`Milestones.jsx`), **By the numbers** (`Numbers.jsx`,
  odometer-style counters) and **Contact** (`Contact.jsx`, copy-email
  button and social links).

## Editing

- Facts (name, bio, skills, projects, experience, education,
  certificates, links): `src/data/portfolioData.js`
- Layout copy, photos, captions, journey entries and milestones:
  `src/data/siteContent.js`
- Colors: the CSS variables at the top of `src/index.css`. Change
  `--accent` to recolor every underline, button and the journey line.
- Photos: `public/images/`.

### Making the hero face actually turn

The portrait leans toward the cursor using one photo. To make the face
turn left and right, add two more photos in the same pose and
background, looking left and right, and set `images.portrait.left` and
`images.portrait.right` in `src/data/siteContent.js`. The hero fades
between them as the cursor moves.

## Performance

- Animations change only `transform` and `opacity`, and the shapes are
  plain CSS and SVG: no WebGL, no blur filters, no video.
- Photos are compressed WebP (the hero portrait is about 35 kB).
- Phones keep native scrolling; Lenis smooth scrolling only runs with a
  mouse or trackpad. The reduce-motion setting turns animations off.

## Run, test, build

```bash
npm install
npm start                       # http://localhost:3000
npm test -- --watchAll=false    # smoke test: every section renders
npm run build                   # static build in /build
```
