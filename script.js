const pages = ["about", "skills", "projects", "education", "contact"];

const navLinks = document.querySelectorAll(".nav-link");
const pageElements = document.querySelectorAll(".page");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageIndicator = document.getElementById("pageIndicator");

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

let currentPage = 0;

function showPage(index, updateHistory = true) {
  if (index < 0 || index >= pages.length) return;

  currentPage = index;

  pageElements.forEach((page, i) => {
    page.classList.toggle("active", i === index);
  });

  navLinks.forEach((link, i) => {
    link.classList.toggle("active", i === index);
  });

  pageIndicator.textContent =
    `${String(index + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === pages.length - 1;

  prevBtn.style.opacity = index === 0 ? "0.4" : "1";
  nextBtn.style.opacity = index === pages.length - 1 ? "0.4" : "1";

  navigation.classList.remove("open");

  if (updateHistory) {
    history.pushState(null, "", `#${pages[index]}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Navigation tab clicks
navLinks.forEach((link, index) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showPage(index);
  });
});

// Logo returns to About
document.querySelector(".logo").addEventListener("click", (event) => {
  event.preventDefault();
  showPage(0);
});

// Previous and Next buttons
prevBtn.addEventListener("click", () => {
  showPage(currentPage - 1);
});

nextBtn.addEventListener("click", () => {
  showPage(currentPage + 1);
});

// Buttons inside the About page
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  if (link.classList.contains("nav-link") || link.classList.contains("logo")) return;

  link.addEventListener("click", (event) => {
    const target = link.getAttribute("href").slice(1);
    const index = pages.indexOf(target);

    if (index !== -1) {
      event.preventDefault();
      showPage(index);
    }
  });
});

// Mobile menu
menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

// Browser back and forward buttons
window.addEventListener("popstate", () => {
  const target = location.hash.slice(1);
  const index = pages.indexOf(target);

  showPage(index === -1 ? 0 : index, false);
});

// Open the correct section if URL contains a section hash
const initialPage = pages.indexOf(location.hash.slice(1));
showPage(initialPage === -1 ? 0 : initialPage, false);

// Current year
document.getElementById("year").textContent = new Date().getFullYear();