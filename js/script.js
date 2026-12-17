/* =====================================================================
   PART 1: YOUR DETAILS. This is the part you edit.
   Leave a link as "" until you have a real one.
   ===================================================================== */
const CONFIG = {
  github: "",    // e.g. "https://github.com/yourname"
  linkedin: "",  // e.g. "https://www.linkedin.com/in/yourname"
  email: "",     // e.g. "yourname@gmail.com"
  location: ""   // optional, e.g. "Bengaluru, Karnataka"
};

// Text for the typing animation
const TYPING_PHRASES = ["Learning to code", "Building small projects", "Solving problems step by step", "Exploring computer science"];

// Skills: level 1 = Exploring, 2 = Learning, 3 = Practising.
// DELETE any skill you have not started.
const SKILLS = {
  "Programming Languages": [["C", 2], ["Python", 2], ["Java", 1], ["JavaScript", 1]],
  "Web Development": [["HTML", 2], ["CSS", 2], ["JavaScript", 1]],
  "CS Fundamentals": [["Data Structures and Algorithms", 1], ["Object-Oriented Programming", 1], ["Database Management Systems", 1], ["Computer Networks", 1], ["Operating Systems", 1]],
  "Tools and Platforms": [["Git and GitHub", 1], ["VS Code", 2], ["MySQL", 1], ["Linux basics", 1]]
};

// Achievements. For a REAL one: fill in the details and set sample: false.
// image: path such as "assets/proof1.jpg"    link: full web address
function achievement(category, title, description) {
  return { category, title, description, date: "[Month Year]", image: "", link: "", sample: true };
}
const ACHIEVEMENTS = [
  achievement("Academic", "Semester Result", "Add your SGPA, rank or a subject in which you topped."),
  achievement("Academic", "Academic Award / Recognition", "Name the award and who gave it, such as your department."),
  achievement("Programming", "HackerRank Practice", "State how many problems you solved and in which topics."),
  achievement("Programming", "Coding Competition", "Name the contest, your role and your actual result."),
  achievement("Projects", "Portfolio Website", "Describe the site you built and what you learned from it."),
  achievement("Projects", "Mini Project Milestone", "A calculator, Python program or database app you finished."),
  achievement("Technical Events", "Hackathon / Workshop", "Say what you attended and what you made or learned."),
  achievement("Technical Events", "Project or Paper Presentation", "Give the topic, event and organiser."),
  achievement("Learning", "Online Course Completed", "Course name and platform, for example NPTEL."),
  achievement("Learning", "Learning Challenge", "A new language or a multi-day challenge you completed."),
  achievement("Leadership", "Event Volunteer / Organiser", "Your responsibility in a college event or workshop."),
  achievement("Leadership", "Peer Learning / Coding Club", "A session you led or a community you contributed to.")
];

// Projects. status: "Idea", "In progress" or "Completed"
function project(title, tech, description, status = "Idea") {
  return { title, tech, description, status, image: "", github: "", demo: "" };
}
const PROJECTS = [
  project("Personal Portfolio Website", ["HTML", "CSS", "JavaScript"], "A responsive site to record my learning, projects and achievements.", "In progress"),
  project("Simple Calculator", ["HTML", "CSS", "JavaScript"], "Basic arithmetic with buttons, keyboard input and error handling."),
  project("Student Record Management System", ["Python"], "Add, search, update and delete student records from a menu."),
  project("To-Do List Application", ["JavaScript"], "Add, complete and remove tasks, saved in the browser."),
  project("Library Management System", ["Python", "MySQL"], "Track books, members, issues and returns in a database."),
  project("Number Guessing Game", ["Python"], "Guess a random number with hints and an attempt counter."),
  project("Tic-Tac-Toe Game", ["HTML", "CSS", "JavaScript"], "A two-player game with win and draw detection.")
];

// Certificates: replace the text in [brackets]. image is a picture of the certificate.
function certificate(title) {
  return { title, issuer: "[Issuing organisation]", date: "[Completion date]", image: "", link: "" };
}
const CERTIFICATES = [
  certificate("Programming Certificate"), certificate("Python Certification"),
  certificate("Web Development Certification"), certificate("Database Certification"),
  certificate("Technical Workshop Certificate"), certificate("Online Course Completion")
];

// Activities: newest first. [type, title, description]
const ACTIVITIES = [
  ["College Workshop", "[Workshop name]", "What was covered and what you tried yourself."],
  ["Technical Seminar", "[Seminar topic]", "One thing you took away from it."],
  ["Coding Bootcamp", "[Bootcamp name]", "Duration and what you practised."],
  ["Hackathon", "[Hackathon name]", "Your team, idea and your part in it."],
  ["Department Activity", "[Activity name]", "How you took part."],
  ["Tech Fest", "[Fest name]", "Events you joined."],
  ["Volunteering", "[Event name]", "Your responsibility."],
  ["Peer Learning", "[Session topic]", "What you explained or learned with classmates."]
];

/* =====================================================================
   PART 2: HOW THE PAGE WORKS
   ===================================================================== */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
document.documentElement.classList.add("js");

// Draws a placeholder picture, used when an item has no image yet
function placeholder(label) {
  const safe = label.replace(/&/g, "and").replace(/</g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#1b1b1b"/><circle cx="540" cy="60" r="130" fill="#e0481f" opacity=".3"/><g font-family="sans-serif" text-anchor="middle"><text x="320" y="175" fill="#fff" font-size="28">${safe}</text><text x="320" y="220" fill="#e09a2f" font-size="20">Image placeholder</text></g></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

// Short message at the bottom of the screen
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

// A button that opens a link, or explains that the link is missing
function linkButton(text, url, style) {
  if (url) return `<a class="btn btn-small ${style}" href="${url}" target="_blank" rel="noopener">${text}</a>`;
  return `<button type="button" class="btn btn-small ${style}" data-missing="${text}">${text}</button>`;
}

/* ---------- Build the cards ---------- */
const LEVELS = ["", "Exploring", "Learning", "Practising"];
// Short text shown inside each ring
const SHORT = { "Python": "Py", "Java": "Jv", "JavaScript": "JS", "HTML": "H5", "CSS": "CSS", "C": "C",
  "Data Structures and Algorithms": "DSA", "Object-Oriented Programming": "OOP", "Database Management Systems": "DB",
  "Computer Networks": "CN", "Operating Systems": "OS", "Git and GitHub": "Git", "VS Code": "VS", "MySQL": "SQL", "Linux basics": "Lx" };
$("#skills-grid").innerHTML = Object.entries(SKILLS).map(([group, list]) => `
  <div class="skill-group"><h3>${group}</h3>
    <ul class="rings">
      ${list.map(([name, level]) => `
        <li><span class="ring" style="--level:${level}" aria-hidden="true"><b>${SHORT[name] || name.slice(0, 2)}</b></span>
          ${name}<small>${LEVELS[level]}</small></li>`).join("")}
    </ul>
  </div>`).join("");

function showAchievements(category) {
  $("#achievements-grid").innerHTML = ACHIEVEMENTS
    .filter(a => category === "All" || a.category === category)
    .map(a => `
      <article class="card media-card">
        <button type="button" class="thumb" data-preview="${a.title}" data-image="${a.image}" data-text="${a.date}" aria-label="Preview proof for ${a.title}">
          <img src="${a.image || placeholder("Certificate / Proof")}" alt="Proof for ${a.title}">
        </button>
        <div class="card-body">
          <div><span class="tag">${a.category}</span>${a.sample ? '<span class="tag tag-sample">SAMPLE</span>' : ""}</div>
          <h3>${a.title}</h3>
          <p>${a.description}</p>
          <p class="meta">📅 ${a.date}</p>
          <div class="btn-row">${linkButton("View Link", a.link, "btn-outline")}</div>
        </div>
      </article>`).join("");
}

const categories = ["All", ...new Set(ACHIEVEMENTS.map(a => a.category))];
$("#achievement-filters").innerHTML = categories
  .map(c => `<button type="button" aria-pressed="${c === "All"}">${c}</button>`).join("");
$("#achievement-filters").addEventListener("click", (event) => {
  const clicked = event.target.closest("button");
  if (!clicked) return;
  $$("#achievement-filters button").forEach(b => b.setAttribute("aria-pressed", b === clicked));
  showAchievements(clicked.textContent);
});
showAchievements("All");

$("#projects-grid").innerHTML = PROJECTS.map(p => `
  <article class="card media-card">
    <div class="thumb"><img src="${p.image || placeholder(p.title)}" alt="Preview of ${p.title}"></div>
    <div class="card-body">
      <span class="tag tag-sample">${p.status}</span>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div>${p.tech.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="btn-row">${linkButton("GitHub", p.github, "btn-outline")}${linkButton("Live Demo", p.demo, "btn-primary")}</div>
    </div>
  </article>`).join("");

$("#certificates-grid").innerHTML = CERTIFICATES.map(c => `
  <article class="card media-card">
    <div class="thumb"><img src="${c.image || placeholder(c.title)}" alt="${c.title}"></div>
    <div class="card-body">
      <h3>${c.title}</h3>
      <p>${c.issuer}<br>${c.date}</p>
      <div class="btn-row">
        <button type="button" class="btn btn-small btn-primary" data-preview="${c.title}" data-image="${c.image}" data-text="${c.issuer} · ${c.date}">View Certificate</button>
        ${c.link ? linkButton("Verify", c.link, "btn-outline") : ""}
      </div>
    </div>
  </article>`).join("");

$("#activity-timeline").innerHTML = ACTIVITIES.map(([type, title, text]) => `
  <li class="card"><span class="tag">${type}</span><span class="tag tag-sample">SAMPLE</span>
    <h3>${title}</h3><p>${text}</p><p class="meta">📅 [Month Year]</p></li>`).join("");

/* ---------- Personal links ---------- */
$$("[data-social]").forEach(link => {
  const url = CONFIG[link.dataset.social];
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(`Add your ${link.dataset.social} link in js/script.js (CONFIG)`);
    });
  }
});
if (CONFIG.email) {
  $("#email-link").href = "mailto:" + CONFIG.email;
  $("#email-link").textContent = CONFIG.email;
} else {
  $("#email-link").addEventListener("click", (event) => {
    event.preventDefault();
    showToast("Add your email in js/script.js (CONFIG)");
  });
}
if (CONFIG.location) $("#location-text").textContent = CONFIG.location;
$("#year").textContent = new Date().getFullYear();

/* ---------- Clicks on card buttons (preview and missing links) ---------- */
const preview = $("#preview");
document.addEventListener("click", (event) => {
  const missing = event.target.closest("[data-missing]");
  if (missing) showToast(`${missing.dataset.missing}: no link added yet (edit js/script.js)`);

  const item = event.target.closest("[data-preview]");
  if (item) {
    $("#preview-title").textContent = item.dataset.preview;
    $("#preview-text").textContent = item.dataset.text;
    $("#preview-image").src = item.dataset.image || placeholder("Certificate / Proof");
    $("#preview-image").alt = item.dataset.preview;
    preview.showModal();
  }
});
$("#preview-close").addEventListener("click", () => preview.close());
preview.addEventListener("click", (event) => {
  if (event.target === preview) preview.close(); // click outside closes it
});

/* ---------- Mobile menu ---------- */
const menuButton = $("#menu-toggle");
const navLinks = $("#nav-links");
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuButton.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", (event) => { if (event.target.tagName === "A") setMenu(false); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

/* ---------- Dark / light mode ---------- */
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("#theme-toggle").textContent = theme === "light" ? "☾" : "☀";
  $("#theme-toggle").setAttribute("aria-label", "Switch to " + (theme === "light" ? "dark" : "light") + " mode");
  try { localStorage.setItem("theme", theme); } catch (e) { /* storage blocked */ }
}
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("theme") || "dark"; } catch (e) { /* storage blocked */ }
setTheme(savedTheme);
$("#theme-toggle").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});

/* ---------- Active link and back-to-top ---------- */
// Smooth scrolling itself is done by CSS: scroll-behavior: smooth
const sections = $$("main section");
function onScroll() {
  let current = "home";
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section.id;
  });
  if (current === "education") current = "activities"; // Education has no menu link
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";
  $$(".nav-links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  $("#back-to-top").classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
$("#back-to-top").addEventListener("click", () => window.scrollTo({ top: 0 }));

/* ---------- Reveal sections while scrolling ---------- */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -60px 0px" }); // no threshold: tall sections must still appear
  $$(".reveal").forEach(el => observer.observe(el));
} else {
  $$(".reveal").forEach(el => el.classList.add("visible"));
}

/* ---------- Typing animation ---------- */
let phrase = 0, letters = 0, deleting = false;
function type() {
  const text = TYPING_PHRASES[phrase];
  letters += deleting ? -1 : 1;
  $("#typing").textContent = text.slice(0, letters);
  let delay = deleting ? 35 : 75;
  if (!deleting && letters === text.length) { deleting = true; delay = 1600; }
  else if (deleting && letters === 0) { deleting = false; phrase = (phrase + 1) % TYPING_PHRASES.length; }
  setTimeout(type, delay);
}
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) $("#typing").textContent = TYPING_PHRASES[0];
else type();

/* ---------- Contact form validation ---------- */
const form = $("#contact-form");
function checkField(field) {
  const value = field.value.trim();
  let message = "";
  if (!value) message = "Please fill in this field.";
  else if (field.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Enter a valid email, like name@example.com.";
  else if (field.id === "message" && value.length < 10) message = "Write at least 10 characters.";
  $("#" + field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", message !== "");
  return message === "";
}
const fields = form.querySelectorAll("input, textarea");
fields.forEach(field => field.addEventListener("input", () => {
  if (field.getAttribute("aria-invalid") === "true") checkField(field);
}));
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalid = [...fields].filter(field => !checkField(field));
  const status = $("#form-status");
  if (invalid.length) {
    status.textContent = "";
    invalid[0].focus();
  } else if (!CONFIG.email) {
    status.textContent = "Your details are valid, but nothing was sent: no email address is set up yet.";
  } else {
    const data = new FormData(form);
    const body = `${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`;
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(body)}`;
    status.textContent = "Draft prepared. Press Send in your email app to deliver it.";
  }
});
