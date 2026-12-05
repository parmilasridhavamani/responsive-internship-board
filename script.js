const grid = document.querySelector("#internship-grid");
const searchInput = document.querySelector("#search-input");
const domainFilter = document.querySelector("#domain-filter");
const filterForm = document.querySelector("#filter-form");
const statusBox = document.querySelector("#status");
const resultsCount = document.querySelector("#results-count");

let internships = [];

function showStatus(title, message, isError = false) {
  statusBox.hidden = false;
  statusBox.classList.toggle("error", isError);
  statusBox.replaceChildren();
  const heading = document.createElement("strong");
  heading.textContent = title;
  const detail = document.createElement("span");
  detail.textContent = message;
  statusBox.append(heading, detail);
}

function hideStatus() {
  statusBox.hidden = true;
  statusBox.classList.remove("error");
}

function createCard(internship) {
  const article = document.createElement("article");
  article.className = "internship-card";

  const top = document.createElement("div");
  top.className = "card-top";
  const domain = document.createElement("span");
  domain.className = "domain-tag";
  domain.textContent = internship.domain;
  const openings = document.createElement("span");
  openings.className = "openings";
  openings.textContent = `${internship.openings} ${internship.openings === 1 ? "opening" : "openings"}`;
  top.append(domain, openings);

  const title = document.createElement("h3");
  title.textContent = internship.title;

  const meta = document.createElement("div");
  meta.className = "card-meta";
  const mode = document.createElement("span");
  mode.textContent = `◷ ${internship.mode}`;
  const location = document.createElement("span");
  location.textContent = `⌖ ${internship.location}`;
  meta.append(mode, location);

  const skills = document.createElement("div");
  skills.className = "skills";
  internship.skills.forEach((skillName) => {
    const skill = document.createElement("span");
    skill.className = "skill";
    skill.textContent = skillName;
    skills.append(skill);
  });

  const id = document.createElement("div");
  id.className = "card-id";
  id.textContent = `LISTING ID · ${internship.id}`;

  article.append(top, title, meta, skills, id);
  return article;
}

function renderInternships() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedDomain = domainFilter.value;

  const filtered = internships.filter((item) => {
    const searchableText = [
      item.title, item.domain, item.mode, item.location, ...item.skills
    ].join(" ").toLowerCase();
    const matchesSearch = searchableText.includes(query);
    const matchesDomain = selectedDomain === "all" || item.domain === selectedDomain;
    return matchesSearch && matchesDomain;
  });

  grid.replaceChildren();
  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "opportunity" : "opportunities"} found`;

  if (filtered.length === 0) {
    showStatus("No internships found", "Try a different keyword or choose “All domains” to see more results.");
    return;
  }

  hideStatus();
  filtered.forEach((item) => grid.append(createCard(item)));
}

function populateDomains() {
  const domains = [...new Set(internships.map((item) => item.domain))].sort();
  domains.forEach((domainName) => {
    const option = document.createElement("option");
    option.value = domainName;
    option.textContent = domainName;
    domainFilter.append(option);
  });
}

async function loadInternships() {
  try {
    const response = await fetch("./data/internships.json");
    if (!response.ok) {
      throw new Error(`The data file returned status ${response.status}.`);
    }
    const data = await response.json();
    if (!data || !Array.isArray(data.internships)) {
      throw new Error("The data file does not contain an internships list.");
    }
    internships = data.internships;
    populateDomains();
    renderInternships();
  } catch (error) {
    console.error("Unable to load internship data:", error);
    resultsCount.textContent = "Opportunities could not be loaded";
    showStatus("Something went wrong", "Please check that data/internships.json exists and run this project with a local web server, then refresh.", true);
  }
}

searchInput.addEventListener("input", renderInternships);
domainFilter.addEventListener("change", renderInternships);
filterForm.addEventListener("reset", () => {
  // Wait until the browser resets the controls before rendering.
  requestAnimationFrame(renderInternships);
});

loadInternships();
