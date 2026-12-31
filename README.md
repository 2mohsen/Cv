# Mohsen Terminal Portfolio

A responsive, terminal-inspired portfolio built with React, TypeScript, Vite and separate JSON content files. Navigation is button-based; visitors never need to type commands.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Update content

Edit the JSON files in `src/data/`:
- `profile.json`
- `skills.json`
- `projects.json`
- `certifications.json`
- `education.json`
- `languages.json`

Replace `public/images/profile-placeholder.svg` with your own photo. Keep the filename `profile-placeholder.svg` or update `photo` in `profile.json`.

Certificate `date` and `link` values are intentionally empty because they were not present in the supplied CV. Add the real values when available.

## Deploy

This is a static Vite site. Build it with `npm run build`; deploy the generated `dist/` directory to any static hosting provider. Configure the domain `2mohsen.ir` at your hosting provider.
