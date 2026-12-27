# Manish Kumar, portfolio

Personal portfolio of a Technical Lead and Senior Full Stack Developer, built with **Angular 22**.

- Standalone components, signals and the new control flow (`@for`, `@if`, `@switch`)
- Prerendered at build time (`outputMode: "static"`), so the page arrives as finished HTML and then hydrates
- A hand-written WebGL scene (no 3D library) in `src/app/scene`, paused when off screen
- Small reusable directives for scroll entrances, count-up numbers and pointer tilt in `src/app/shared`
- Every animation respects `prefers-reduced-motion`

## Run it

```bash
npm ci
npm start          # dev server at http://localhost:4200
npm run build      # static site in dist/portfolio/browser
```

Pushes to `main` build and deploy to GitHub Pages through `.github/workflows/deploy.yml`.
