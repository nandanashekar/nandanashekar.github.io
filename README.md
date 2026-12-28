# Nandana Haranahally Shekar

Professional portfolio hosted at https://nandanashekar.github.io/.

## Run locally

Install Node.js and Python 3, then run `npm ci` and `npm start`. Open http://127.0.0.1:8000. React and TypeScript generate static HTML at build time. The deployed page works without JavaScript.

## Project structure

- `portfolio.tsx` contains the React components and portfolio content.
- `style.css` controls the responsive layout and print-independent site styling.
- `index.html` is the generated GitHub Pages entry point.
- `Nandana-Shekar-CV.pdf` is the public CV. Replace it with a public-ready PDF under the same name.
- `portrait.jpg` is optional. Add the professional portrait beside index.html and rebuild. Without it, the hero shows an original conceptual water resources illustration.
- `package.json` and `package-lock.json` define the build and dependencies.

After editing, run `npm run build` and commit the updated source, generated HTML and public assets to main. GitHub Pages serves the repository root.
