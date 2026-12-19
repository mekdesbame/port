# Mekdes Nigatu: Personal Portfolio Website

Individual assignment for **INSY3061 Internet Programming I**, Department of Information Systems, College of Informatics, Wollo University, Kombolcha Institute of Technology.

A responsive personal website that presents my background, skills, projects, education, achievements, and contact details. It is built with plain HTML5, CSS3, and JavaScript. No frameworks or build tools are used.

## Technologies used

| Technology | Used for |
|---|---|
| HTML5 | Semantic structure: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `dialog`, `form` |
| CSS3 | Design tokens (custom properties), Grid and Flexbox layout, responsive breakpoints, dark and light themes |
| JavaScript (ES5 style, no libraries) | All interactions listed below |
| Google Fonts | *Bodoni Moda* (headings) and *Figtree* (body text). Loaded from the internet; system fonts are the fallback. |
| Git and GitHub | Version control |

## Features

- **Responsive layout** for phones, tablets, and desktops, with a mobile menu
- **Navigation** linking every section, with the current section highlighted while scrolling
- **Dynamic greeting** on the home page based on the visitor's local time
- **Dark and light mode** that remembers the choice (`localStorage`) and follows the device setting the first time
- **Animated skill bars** that fill when scrolled into view
- **Project filtering** (All, Web, Academic)
- **Project details modal** using the native `<dialog>` element
- **Contact form** with HTML validation attributes plus JavaScript checks and clear error messages
- **Message draft saved** in `localStorage` so text is not lost on refresh
- **Hero spotlight** that follows the mouse on desktop (turned off when the visitor prefers reduced motion)
- **Accessibility**: skip link, labelled form fields, `alt` text, visible keyboard focus, `aria` attributes, reduced-motion support

## Folder structure

```
.
├── index.html        Page structure and content
├── css/style.css     All styling and themes
├── js/main.js        All interactivity
├── images/mekdes.jpg Profile photo
└── README.md
```

## How to run

1. Download or clone the repository.
2. Open `index.html` in any modern browser (double-click it). No server or install is needed.
3. An internet connection is only needed to load the Google Fonts.

## How the contact form works

This project has no back-end server. When the form passes validation, JavaScript opens the visitor's email app with the message prefilled, addressed to my email. A back-end or a form service would be the next step to send messages directly.

## Customizing

- **Text and links:** edit `index.html` (each section is marked with a comment).
- **Skill levels:** change the `data-level` number on each `.bar-fill` and the percentage text beside it.
- **Project details in the pop-up:** edit the `DETAILS` object at the top of the modal section in `js/main.js`.
- **Colors:** change the variables in the `:root` and `[data-theme="dark"]` blocks at the top of `css/style.css`.
- **CV download (optional):** put `cv.pdf` in the project folder and add `<a href="cv.pdf" download>Download CV</a>` next to the hero buttons.

## Testing

Checked in Chrome (headless) at 390 px (phone) and 1366 px (desktop): no console errors, no horizontal scrolling, and the mobile menu, theme switch, project filter, modal, and form validation all work.

Still to do before submission (tick when done):

- [ ] Run each page through the W3C HTML validator (https://validator.w3.org) and fix any errors
- [ ] Test in a second browser (Firefox, Edge, or Safari)
- [ ] Check the layout at tablet width (about 768 px) with Developer Tools (F12)

## Privacy note

The page shows an email address, phone number, and Telegram handle. If this repository is public, remove the phone number from `index.html` if you do not want it public. No passwords, API keys, or other secrets are stored in this project.

## Acknowledgements

- Fonts: Bodoni Moda and Figtree through Google Fonts (open license)
- Built with AI assistance (Claude by Anthropic) and reviewed by me. I am responsible for the submitted code and can explain it. *(Keep or edit this line according to your instructor's policy.)*
