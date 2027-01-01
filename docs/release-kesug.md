# Releasing to kesug (ahmed-abdelhakeem.kesug.com)

kesug is free hosting with no build step and no git deploy, so the built `dist/` folder is uploaded by hand
through the file manager. Vercel deploys `main` on its own; do this after every merge that changes the site.

1. Build on `main`: `git pull`, `npm ci`, `npm run build`. The build ends with the content test; stop if it fails.
2. Open the file manager at `htdocs`. Select everything there and download it as a zip. This is the rollback copy.
3. Upload `dist/assets/` and every other file from `dist/` except `index.html`.
   Old hashed files in `assets/` do no harm while the old `index.html` is still live.
4. Upload `dist/index.html` last. From this moment the new site is live.
5. Delete the files in `htdocs/assets/` that are not in `dist/assets/` (old hashed bundles), and any file left
   from the old site that is not in `dist/`.
6. Check in a browser (kesug answers scripts with a cookie challenge, so `curl` does not show the page):
   the title is "Ahmed Abdelhakeem · Full-stack developer", the page shows "One developer. Every layer.",
   and "Download CV (PDF)" downloads the PDF.

Rollback: upload the files from the zip of step 2 again, `index.html` last.
