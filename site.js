const TILES = [
  [1, 2, 2, 1, "ink"], [2, 5, 1, 2, "violet"], [3, 1, 1, 1, "blue"], [3, 4, 2, 1, "ink"],
  [3, 8, 1, 1, "blue"], [4, 6, 2, 1, "ink"], [5, 2, 1, 2, "violet"], [5, 5, 1, 1, "blue"],
  [6, 1, 2, 1, "ink"], [6, 3, 2, 2, "violet"], [6, 7, 1, 2, "ink"], [7, 5, 2, 1, "ink"],
  [8, 2, 1, 1, "blue"], [8, 6, 1, 1, "violet"], [8, 8, 2, 1, "ink"], [9, 2, 2, 2, "blue"],
  [9, 5, 2, 2, "violet"], [10, 1, 2, 1, "ink"], [10, 7, 2, 1, "blue"], [11, 3, 2, 1, "ink"],
  [11, 6, 1, 1, "blue"], [12, 2, 1, 1, "violet"], [12, 4, 1, 2, "blue"], [12, 7, 2, 2, "ink"],
  [13, 1, 2, 1, "ink"], [13, 3, 1, 1, "blue"], [13, 5, 2, 2, "violet"], [14, 2, 1, 2, "ink"],
  [14, 8, 1, 1, "blue"]
];

function fillBlockFields() {
  document.querySelectorAll(".block-field").forEach((field) => {
    if (field.childElementCount) return;
    TILES.forEach(([col, row, colSpan, rowSpan, tone]) => {
      const tile = document.createElement("span");
      tile.className = "block-tile block-tile--" + tone;
      tile.style.gridColumn = col + " / span " + colSpan;
      tile.style.gridRow = row + " / span " + rowSpan;
      field.append(tile);
    });
  });
}

function currentTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function applyTheme(theme) {
  if (theme === "light") document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  const toggle = document.querySelector(".theme-toggle");
  if (!toggle) return;
  const next = theme === "light" ? "dark" : "light";
  toggle.setAttribute("aria-label", "Switch to " + next + " mode");
  toggle.setAttribute("title", "Switch to " + next + " mode");
  toggle.innerHTML = theme === "light"
    ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'
    : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M12 3v1.6M12 19.4V21M4.9 4.9l1.1 1.1M18 18l1.1 1.1M3 12h1.6M19.4 12H21M4.9 19.1 6 18M18 6l1.1-1.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
}

function setupTheme() {
  let stored = "dark";
  try {
    stored = localStorage.getItem("theme") === "light" ? "light" : "dark";
  } catch {}
  applyTheme(stored);
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const next = currentTheme() === "light" ? "dark" : "light";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch {}
    });
  });
}

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector("#main-nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  });
}

function setupDemo() {
  const examples = [
    ["Names match.", "$45 difference.", "Two digits may be reversed.", "Confirm the amount against the invoice."],
    ["Names and amounts match.", "No difference.", "No discrepancy to investigate.", "Accept the match."],
    ["No bank entry found.", "$320 outstanding.", "The payment may still be pending.", "Check the settlement date."]
  ];
  const buttons = [...document.querySelectorAll("[data-demo-row]")];
  const result = document.querySelector("#demo-result");
  if (!buttons.length || !result) return;

  function show(index) {
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    result.innerHTML = examples[index]
      .map((value, step) => "<div><b>" + ["Match", "Flag", "Trace", "Review"][step] + "</b><span>" + value + "</span></div>")
      .join("");
  }

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => show(index));
  });
  show(0);
}

function setupProjects() {
  document.querySelectorAll("[data-details-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      const open = card.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "Hide details" : "Read details";
    });
  });

  const hash = location.hash.slice(1);
  if (!hash) return;
  const target = document.getElementById(hash);
  if (!target) return;
  const card = target.closest(".project-card") || (target.classList.contains("project-card") ? target : null);
  if (card) {
    card.classList.add("open");
    const button = card.querySelector("[data-details-toggle]");
    if (button) {
      button.setAttribute("aria-expanded", "true");
      button.textContent = "Hide details";
    }
  }
  target.scrollIntoView();
}

const HASH_REDIRECTS = {
  home: "./",
  profile: "profile/",
  education: "profile/#education",
  skills: "profile/",
  projects: "projects/",
  assistant: "projects/#assistant",
  redteam: "research/#redteam",
  iac: "projects/#iac",
  linux: "projects/#linux",
  specify: "projects/#specify",
  checks: "projects/#checks",
  research: "research/",
  experience: "research/#housing",
  glacier: "research/#glacier",
  contact: "contact/"
};

function redirectLegacyHashes() {
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const onHome = path === "/" || path.endsWith("/index.html") || path.endsWith("/an204o.github.io");
  if (!onHome) return;
  const hash = location.hash.slice(1);
  if (!hash || !HASH_REDIRECTS[hash]) return;
  location.replace(HASH_REDIRECTS[hash]);
}

redirectLegacyHashes();
fillBlockFields();
setupTheme();
setupNav();
setupDemo();
setupProjects();
