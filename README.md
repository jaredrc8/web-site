# Personal Portfolio

Plain HTML, CSS and JavaScript. No build step.

## Editing content
Everything lives in `js/data.js`:
- `SITE`: your name, role, email, resume path, headshot path and profile links
- `PROJECTS`: each project's card on the home page and its one-screen detail page (`project.html?id=...`)
- `TRAVELS`: each trip's card on the travel page and its blog-style page (`trip.html?id=...`)

The bio text is in `index.html`, and the travel intro is in `travel.html`.

## Images
Put photos in `images/` (for example `images/projects/rover/cad.jpg`) and set their paths in `data.js`.
If a path is wrong, the image shows the grey placeholder.
- Card covers are cropped to 4:3.
- Project step images are cropped to fit, so keep the subject centred.
- Clicking any photo on a detail page opens it full size.

Save your headshot as `images/headshot-web.jpg`. It is cropped to a 4:5 portrait.

Your resume is `JaredCrebo_Resume.pdf` in the root folder. To update it, replace the file and keep the same name.

## Previewing
Open `index.html` in a browser, or run `python3 -m http.server` and go to http://localhost:8000.

## Publishing
Upload the folder to any static host, such as GitHub Pages, Netlify or Cloudflare Pages.
