(function () {
  const base = typeof BASE_PATH !== "undefined" ? BASE_PATH : "";
  const current = typeof PAGE_CATEGORY !== "undefined" ? PAGE_CATEGORY : null;
  const nav = document.getElementById("site-nav");
  if (!nav) return;

  const homeLink = document.createElement("a");
  homeLink.href = `${base}index.html`;
  homeLink.textContent = "Accueil";
  if (!current) homeLink.classList.add("active");
  nav.appendChild(homeLink);

  CATEGORIES.forEach(({ slug, label }) => {
    const a = document.createElement("a");
    a.href = `${base}categories/${slug}.html`;
    a.textContent = label;
    if (current === slug) a.classList.add("active");
    nav.appendChild(a);
  });
})();
