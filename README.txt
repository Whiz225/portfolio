# Portfolio update: PiiChat featured project

## Files
- `index.html`: updated page title, description, hero text, About section, and footer year.
- `projectData.js`: places PiiChat first, adds Google Play and Emeta website links, and retains the existing projects.
- `script.js`: renders projects responsively, fixes carousel bounds and disabled states, handles resize, and guards optional page elements.
- `skillsData.js`: adds a dedicated Mobile Development category and surfaces real-time technologies.

## Add the PiiChat project image
Add an image or screenshot of PiiChat to:
`images/projects/piichat.png`

The project card references this path. Use a screenshot or app image that you own or are permitted to use.

## Integration
Replace the corresponding files in your existing portfolio repository. Keep your current `styles.css` and `images/skills/` directory.

Your HTML already loads `script.js` as a module:
`<script src="script.js" type="module"></script>`

The carousel uses your existing classes. If you want a visual style for the featured label, add CSS for `.project-badge` in `styles.css`.

## Accuracy note
The PiiChat technology list reflects the technologies represented in your shared portfolio/resume context. Confirm the exact backend and real-time libraries used in the production build before publishing the technology labels.
