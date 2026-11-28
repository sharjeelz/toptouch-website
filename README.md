# Top Touch Consulting website

Static site for https://toptouchconsulting.com, hosted on Netlify.

- `site/` is the website (published folder). All page text, English and Arabic, is in `site/i18n.js`.
- `brand/` holds logo files and the social preview source.
- Local preview: `docker compose up -d`, then open http://localhost:8090

Netlify builds from this repo: base directory `site`, no build command.
Every push to `main` goes live automatically.
