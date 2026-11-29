# Portfolio website

A one-page portfolio and resume. Plain HTML, CSS and JavaScript: nothing to
install, no build step.

## Add your details

1. Open **`js/data.js`**. It is the only file you need to edit.
2. Replace the sample text with your own: name, role, about, projects,
   experience, skills, education, certificates, email and social links.
3. Put your photo, project screenshots and resume PDF in the **`images/`**
   folder, then write their paths in `data.js`
   (for example `photo: "images/me.jpg"`).
4. Save and refresh the browser.

Leave a value as `""` or a list as `[]` to hide it. An empty list hides the
whole section and its menu link.

## Open it

Double-click `index.html`, or open it from any local web server.

## Features

- Light and dark theme (follows the system, with a toggle that is remembered)
- Works on phones, tablets and desktops
- Sticky menu that highlights the section you are reading
- **Print résumé** button: printing the page gives a clean one-column resume
  (choose "Save as PDF"). Set `resumePdf` in `data.js` to offer your own PDF
  instead.
- Copy-email button and smooth scroll

## Animations

- Hero: name letters rise in one by one, the rest fades up in sequence,
  roles from `rotatingRoles` are typed and deleted in turn, coloured blobs
  drift behind, the portrait floats with a light sweep, and an
  "Available for work" badge spins (it links to Contact)
- Stats count up from zero when they scroll into view
- A strip of your skills scrolls sideways (pauses on hover)
- Sections, cards and skill chips fade in one after another as you scroll
- Project cards tilt toward the mouse with a soft light under the cursor
- Buttons lean toward the mouse; the Contact glow follows it
- A progress bar fills at the top, and a pill slides to the current menu link

All of it switches off for visitors whose device is set to reduce motion,
and none of it shows up when you print the resume.

## Change the look

The colours and fonts are at the top of `css/style.css`. Change `--accent` to
re-colour the whole site.

## Put it online (free)

- **Netlify Drop**: drag this `portfolio` folder onto app.netlify.com/drop.
- **GitHub Pages**: push the folder to a GitHub repository, then turn on
  Pages in the repository settings.
- **Vercel**: import the repository at vercel.com.

You can connect your own domain (for example `yourname.dev`) on any of them.
