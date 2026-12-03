import { projectData } from "./projectData.js";
// import { skillsData } from "./skillsData.js";

// Mobile navigation
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links li");
const projectContent = document.querySelector(".projects-grid");
const prevProjectBtn = document.querySelector(".btn-project-prev");
const nextProjectBtn = document.querySelector(".btn-project-next");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
  });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks?.classList.remove("active");
    hamburger?.classList.remove("active");
  });
});

// Projects carousel
let projectStartIndex = 0;

function getProjectsPerPage() {
  return window.innerWidth <= 1012 ? 1 : 2;
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character];
  });
}

function createProjectCard(project) {
  const demoLink = project.hrefVideo
    ? `<a href="${escapeHTML(
        project.hrefVideo
      )}" class="btn btn-small" target="_blank" rel="noopener noreferrer">Watch Demo</a>`
    : "";

  const projectLink = project.hrefUrl
    ? `<a href="${escapeHTML(
        project.hrefUrl
      )}" class="btn btn-small btn-outline" target="_blank" rel="noopener noreferrer">${escapeHTML(
        project.linkLabel || "View Project"
      )}</a>`
    : "";

  const websiteLink = project.hrefWebsite
    ? `<a href="${escapeHTML(
        project.hrefWebsite
      )}" class="btn btn-small btn-outline" target="_blank" rel="noopener noreferrer">${escapeHTML(
        project.websiteLabel || "Website"
      )}</a>`
    : "";

  const badge = project.featured
    ? `<span class="project-badge">${escapeHTML(
        project.badge || "Featured"
      )}</span>`
    : "";

  const technologies = [
    project.span1,
    project.span2,
    project.span3,
    project.span4,
  ]
    .filter(Boolean)
    .map((technology) => `<span>${escapeHTML(technology)}</span>`)
    .join("");

  return `
    <article class="project-card">
      <div class="project-image">
        <img
          src="${escapeHTML(project.src || "")}"
          alt="${escapeHTML(project.alt || project.h3 || "Project image")}"
          loading="lazy"
        />
      </div>
      <div class="project-info">
        ${badge}
        <h3>${escapeHTML(project.h3 || "Untitled project")}</h3>
        <p>${escapeHTML(project.p || "")}</p>
        <div class="project-tech">${technologies}</div>
        <div class="project-links">${demoLink}${projectLink}${websiteLink}</div>
      </div>
    </article>
  `;
}

function renderProjects() {
  if (!projectContent) return;

  const projectsPerPage = getProjectsPerPage();
  const maxStartIndex = Math.max(0, projectData.length - projectsPerPage);

  projectStartIndex = Math.min(Math.max(projectStartIndex, 0), maxStartIndex);

  const visibleProjects = projectData.slice(
    projectStartIndex,
    projectStartIndex + projectsPerPage
  );

  projectContent.innerHTML = visibleProjects.map(createProjectCard).join("");
  updateProjectButtons();
}

function updateProjectButtons() {
  if (!prevProjectBtn || !nextProjectBtn) return;

  const projectsPerPage = getProjectsPerPage();
  const maxStartIndex = Math.max(0, projectData.length - projectsPerPage);

  prevProjectBtn.disabled = projectStartIndex === 0;
  nextProjectBtn.disabled = projectStartIndex >= maxStartIndex;

  prevProjectBtn.style.opacity = prevProjectBtn.disabled ? "0.35" : "1";
  nextProjectBtn.style.opacity = nextProjectBtn.disabled ? "0.35" : "1";

  prevProjectBtn.setAttribute("aria-label", "Show previous projects");
  nextProjectBtn.setAttribute("aria-label", "Show next projects");
}

prevProjectBtn?.addEventListener("click", () => {
  projectStartIndex -= getProjectsPerPage();
  renderProjects();
});

nextProjectBtn?.addEventListener("click", () => {
  projectStartIndex += getProjectsPerPage();
  renderProjects();
});

let resizeTimer;
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    renderProjects();
  }, 120);
});

renderProjects();

// Smooth scrolling for in-page navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    event.preventDefault();
    const top = targetElement.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

// Footer year
const footerText = document.querySelector("footer p");
if (footerText) {
  footerText.textContent = `© ${new Date().getFullYear()} Nwosu Emmanuel. All rights reserved.`;
}

// Skills section animation
const skillItems = document.querySelectorAll(".skill-item");

function animateSkills() {
  skillItems.forEach((item, index) => {
    window.setTimeout(() => item.classList.add("animate"), index * 100);
  });
}

const skillsSection = document.querySelector("#skills");

if (skillsSection && "IntersectionObserver" in window) {
  const skillsObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateSkills();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  skillsObserver.observe(skillsSection);
}

// Optional GSAP hover animation
if (typeof gsap !== "undefined") {
  skillItems.forEach((item) => {
    const icon = item.querySelector(".skill-icon");
    const text = item.querySelector("h5");

    item.addEventListener("mouseenter", () => {
      if (icon)
        gsap.to(icon, {
          y: -10,
          scale: 1.1,
          duration: 0.3,
          ease: "power2.out",
        });
      if (text)
        gsap.to(text, { opacity: 1, y: 10, duration: 0.3, ease: "power2.out" });
    });

    item.addEventListener("mouseleave", () => {
      if (icon)
        gsap.to(icon, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
      if (text)
        gsap.to(text, { opacity: 0, y: 0, duration: 0.3, ease: "power2.out" });
    });
  });
}
