# Frontend Mentor - Room Homepage solution

This is a solution to the [Room homepage challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/room-homepage-BtdBY_ENq). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

A responsive homepage built with **React + Vite** based on the Room design challenge.
The project features a hero section with an interactive image carousel, smooth slide transitions, mobile-adaptive layout with CSS Grid, and SCSS module styling.

## Live Demo

- **GitHub Pages:** https://p3lm3shka1.github.io/room-homepage-master/

---

## Tech Stack

- **React** (UI)
- **SCSS Modules** (component-scoped styling)
- **CSS Grid** (page layout)
- **JavaScript (ES6+)**
- **Vite** (build tool)

---

## Project Features

- Responsive design for desktop, tablet, and mobile screens
- Interactive hero carousel with smooth slide transitions
- Keyboard navigation support (← → arrow keys)
- Mobile hamburger menu with open/close toggle
- CSS Grid layout with `grid-template-areas` for clean structure
- Component-based architecture with isolated SCSS modules
- SCSS variables for consistent colors, fonts, and spacing
- `<picture>` element for adaptive hero images (desktop/mobile)

---

## Project Structure

```text
room-homepage-master/
├─ public/
├─ src/
│  ├─ assets/
│  │  └─ images/
|  |  |
│  ├─ components/
│  │  ├─ Navbar/
│  │  │  ├─ Navbar.jsx
│  │  │  └─ Navbar.module.scss
│  │  ├─ Hero/
│  │  |  ├─ Hero.jsx
│  │  │  └─ Hero.module.scss
│  │  └─ About/
│  │     ├─ About.jsx
│  │     └─ About.module.scss
│  ├─ styles/
│  │  └─ _variables.scss
│  ├─ App.jsx
│  ├─ App.scss
│  └─ main.jsx
├─ vite.config.js
├─ package.json
└─ README.md
```

---

## Main Components

- **Navbar** — top navigation with logo, links, and mobile hamburger menu toggle
- **Hero** — image carousel with `translateX` slide transitions, CTA text block, "Shop Now" link, and left/right navigation arrows
- **About** — "About our furniture" section with dark/light images and descriptive text

---

## Layout

The page uses **CSS Grid** with `grid-template-areas` for a clear, maintainable layout:

```
Desktop:                        Tablet/Mobile:
"slider  slider  cta    cta"    "slider"
"slider  slider  cta    cta"    "cta"
"dark    about   about  light"  "dark"
                                "about"
                                "light"
```

---

## Notes

- SCSS variables (colors, fonts, spacing, breakpoints) are centralized in `src/styles/_variables.scss`.
- Each component has its own `.module.scss` file for style isolation.
- Carousel supports both mouse click and keyboard arrow key navigation.
- Hero images switch between desktop and mobile versions via `<picture>` + `<source>`.

---

## Author

- GitHub: [p3lm3shka1](https://github.com/p3lm3shka1)
- Frontend Mentor: [p3lm3shka1](https://www.frontendmentor.io/profile/p3lm3shka1)
