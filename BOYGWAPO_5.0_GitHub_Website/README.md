# BOYGWAPO 5.0

A three-page personal Mustang website. Plain HTML, CSS, and JavaScript. All photos are included; no installation, subscription, external fonts, or build step is needed.

## Preview on your computer

Extract the ZIP first, then double-click index.html. All three pages, hover effects, photo markers, and the full-screen photo viewer work locally in a modern browser.

## Publish to yourname.github.io

1. Sign in at https://github.com and create a public repository named YOURUSERNAME.github.io. Replace YOURUSERNAME with your actual GitHub username. If this repository already contains a site, back it up before replacing anything.
2. Open the repository. Use Add file > Upload files (or the upload link on a new repository).
3. Upload the extracted files AND the assets folder. Keep index.html at the root of the repository, not inside another folder. Do not upload the ZIP itself. Keep the assets folder structure intact.
4. Commit the upload to the main branch.
5. Open Settings > Pages. Under Build and deployment, set Source to Deploy from a branch, select main and /(root), then Save.
6. Wait for the deployment to finish. GitHub will show the website link in Settings > Pages: https://YOURUSERNAME.github.io/.

If you prefer a repository named boygwapo, the same files also work at https://YOURUSERNAME.github.io/boygwapo/ because all asset and navigation paths are relative.

Official guides:
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Page and photo order

| Page | File | Photo |
| --- | --- | --- |
| Home | index.html | Third uploaded photo: front three-quarter |
| The profile | profile.html | Second uploaded photo: side profile |
| From above | details.html | First uploaded photo: overhead |

## Customize

- Edit text directly in the three HTML files with a text editor.
- Replace assets/front.jpg, assets/profile.jpg, or assets/overhead.jpg to change a photo. Keep the same filenames; 16:9 photos fit best.
- Change --accent in styles.css to change the red accent color.
- Each photo marker stores its text in data-title and data-copy in the HTML.
- Motion can be paused with the header button. The design also respects the visitor's reduced-motion system setting.

The photo descriptions describe the supplied images. No unverified performance figures or modification brands are presented as installed equipment. This is a personal fan website, not an official Ford site.
