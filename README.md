# Kasinadh S - Portfolio Website

## Folder structure
    portfolio/
    ├── index.html
    ├── css/style.css
    ├── js/script.js
    ├── assets/profile.svg   (photo placeholder)
    ├── assets/resume.pdf    (resume placeholder)
    └── README.md

To create it by hand: make a folder named `portfolio`, create `css`, `js` and `assets`
inside it, and put each file where shown above.

## How to run
1. Unzip the folder (do not open files from inside the zip).
2. Double-click `index.html`. No installation or internet is needed.

## How to customise
Save the file, then refresh the browser.

| What | Where |
|---|---|
| GitHub, LinkedIn, email, location | `CONFIG` at the top of `js/script.js` |
| Typing phrases | `TYPING_PHRASES` |
| Skills (delete what you have not learned; level 1-3) | `SKILLS` |
| Achievements | `ACHIEVEMENTS` |
| Projects | `PROJECTS` |
| Certificates | `CERTIFICATES` |
| Workshops and activities | `ACTIVITIES` and the list builder below it |
| Name, intro, About, Education | `index.html` |
| Photo | put `profile.jpg` in `assets`, change `src` in `index.html` |
| Resume | replace `assets/resume.pdf` |
| Colours | `:root` at the top of `css/style.css` |
| Cover year and tagline | `folder-year`, `folder-roles` in `index.html` |
| Font | `assets/fonts` (Bricolage Grotesque, licence included) |

Text in [square brackets] is waiting for your details.

### Adding a real achievement
Replace one sample line with:

    { category: "Programming", title: "Your title", description: "What you did",
      date: "March 2027", image: "assets/proof1.jpg", link: "", sample: false },

Certificates work the same way:

    { title: "Course name", issuer: "Organisation", date: "March 2027",
      image: "assets/cert1.jpg", link: "" },

Images must be JPG, PNG or SVG (screenshot a PDF certificate first).
For a finished project set `status`, `github` and `demo`, for example:

    Object.assign(project("Title", ["Python"], "Description", "Completed"),
      { github: "https://github.com/yourname/repo" }),

### Activity dates
Every activity shows a SAMPLE tag and `[Month Year]`. Once you have entered real
events, edit the `#activity-timeline` code in `js/script.js`: remove the SAMPLE
span and type your dates (or add a fourth value to each entry).
Also remove the matching "sample" notes in `index.html`.
