# Miguel Oliveira · Engineering Portfolio

A static engineering portfolio built with HTML, CSS and JavaScript. Open `index.html` to preview the site. The same files can be published on GitHub Pages from a repository root or from its `docs` folder. The site uses relative paths and has no build or runtime dependencies.

## Find the files

| File or folder | What to edit |
| --- | --- |
| `index.html` | Profile, contact links, skills, experience, CV links and project cards |
| `projects/` | One HTML file per case study |
| `assets/css/site.css` | Colours, typography and responsive layout |
| `assets/fonts/` | Self-hosted WOFF2 fonts and their licenses |
| `assets/js/site.js` | Mobile menu, project filters and copy-email button |
| `assets/js/drawings.js` | Decorative illustrations for project cards and pages |
| `assets/media/` | Home image and project photographs |
| `assets/documents/` | Public CV and project documents |
| `.nojekyll` | Marker that lets Pages serve this directory as a static site |

Use a plain-text editor such as VS Code or GitHub’s file editor. Save your changes as UTF-8. Replace the text inside tags such as `<p>…</p>` and leave the opening and closing tags intact. Use `&amp;` for an ampersand in HTML.

## Update a project

Open the relevant file in `projects/`. Find the heading you want to edit. Replace an entire `<p class="placeholder">…</p>` with a normal paragraph when you have information to share. For example, a confirmed outcome belongs inside `<p>…</p>` under **Results**. Keep the existing section IDs so the “On this page” links continue to work. All canvas drawings are decorative illustrations.

### Add photographs, CAD, diagrams and documents

1. Make a folder such as `assets/media/dac-challenge/` for the project’s images. Put downloadable CAD, PDFs and other supporting files in `assets/documents/dac-challenge/`. Use short lowercase names with hyphens and match the exact case in each link.
2. Under **Project assets**, replace the placeholder paragraph in the relevant asset card with the markup below. Use any regular browser image format such as WebP, JPEG or PNG. Add meaningful alternative text for images.

```html
<figure>
  <img src="../assets/media/dac-challenge/airframe.webp"
       alt="Describe the photograph or diagram here" loading="lazy">
  <figcaption>Add the revision or context here.</figcaption>
</figure>
```

```html
<a href="../assets/documents/dac-challenge/airframe.step" download>Download the airframe model (STEP)</a>
<a href="../assets/documents/dac-challenge/design-report.pdf">Open the design report (PDF)</a>
```

To replace a decorative project card drawing on the homepage, edit the card’s `project-art` div. Replace its canvas with an image and remove `aria-hidden="true"` from the div if the image’s description matters. An image path in `index.html` starts with `assets/`. In a project page it starts with `../assets/`.

### Add another project page

1. Duplicate one of the files in `projects/` and rename it, for example `new-project.html`.
2. Update the browser `<title>`, description, project heading, intro, illustration caption and case study text. Replace or remove the decorative illustration if you have actual project media.
3. In `index.html`, search for `NEW PROJECT` and duplicate one complete project card. Update its title, category, description and link to `projects/new-project.html`. Set the heading’s `id` and the link’s `aria-labelledby` to the same unique value, such as `project-new-project`. Set the card’s `data-category` to an existing filter value (`avionics`, `electronics` or `aircraft`). To add a filter, duplicate a button and give its `data-filter` the same value as the new category.

### Change the homepage image

The hero in `index.html` uses the full-resolution 2100 × 1500 archive photograph on desktop. Its `<source>` element lets smaller screens choose a matching 768-pixel version. To change the photo, update the paths in `src` and `srcset`. If you have one version of the new photograph, update `src` and remove the `<source>` element. Update the alternative text, caption and dimensions to match. Wide screens crop the image using `object-position`. Portrait screens show the full width so the complete aircraft is visible.

Cover photograph by Capt. Dana Potts, U.S. Navy, 8 August 2002. The desktop file is the [original public-domain photograph](https://commons.wikimedia.org/wiki/File:US_Navy_020808-N-1955P-001_An_F-14_Tomcat_figter_jet_in-flight_over_Afghanistan.jpg).

### Replace the CV or contact details

Put your CV at `assets/documents/miguel-oliveira-cv.pdf` to keep both buttons working. The included PDF is the supplied CV. In the **Contact** section of `index.html`, update both the visible email address and its `mailto:` link at the same time. The copy button reads the address from the link. Update the LinkedIn link there as needed.

## Test locally

Double-click `index.html` or drag it into your browser. You can also serve the files locally with Python. From the directory containing `index.html`, run:

```sh
python -m http.server 8000
```

Open [the local site](http://localhost:8000/) and stop the server with Ctrl+C. On Windows, use `py -m http.server 8000` if Python is installed through the `py` launcher.

Check desktop and narrow mobile widths. Open the mobile menu, try each project filter, follow the four project links and try the case study contents links. Open and download the CV. Tab through links and buttons to check visible focus. If a link works locally but breaks after posting, check the exact filename, including uppercase letters, and verify that the URL is relative to the HTML file you edited.

## Publish on GitHub Pages

1. Create a public GitHub repository. Copy **the contents of this folder** into its root, including `.nojekyll`, and push to the `main` branch. `index.html` should sit at the repository root.
2. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/(root)**, then click **Save**. If you placed the entire site in the repository’s `docs/` folder, select **/docs**.
3. Open the published URL shown in **Settings → Pages** after deployment. Check the homepage, project pages and CV on the live site. Subsequent commits to your publishing source will trigger a new deployment.

GitHub Pages is public. Review the contact details and any team-owned photographs, CAD or documents you plan to upload. See [GitHub’s instructions for choosing a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).
