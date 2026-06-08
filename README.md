# Aqua Dive

Professional aquarium design & installation — landing page built with React + Vite.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Structure

```
index.html              Vite entry
src/
  main.jsx              React mount
  App.jsx               Page composition
  index.css            All styles
  data.js              Content (stats, services, projects, testimonials…)
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Services.jsx
    WhyChooseUs.jsx
    Projects.jsx
    Testimonials.jsx
    CallToAction.jsx
    Footer.jsx
```

Edit text and images in `src/data.js` — no need to touch the components.
