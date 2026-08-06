document.getElementById("year").textContent = new Date().getFullYear();

const BASE = typeof BASE_PATH !== "undefined" ? BASE_PATH : "";

let VISIBLE_PHOTOS = PHOTOS;
if (typeof PAGE_CATEGORY !== "undefined" && PAGE_CATEGORY) {
  VISIBLE_PHOTOS = PHOTOS.filter((p) => p.category === PAGE_CATEGORY);
} else if (typeof PAGE_LIMIT !== "undefined" && PAGE_LIMIT) {
  VISIBLE_PHOTOS = [...PHOTOS]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, PAGE_LIMIT);
}

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

let currentIndex = -1;

function showAt(index) {
  if (!VISIBLE_PHOTOS.length) return;
  currentIndex = (index + VISIBLE_PHOTOS.length) % VISIBLE_PHOTOS.length;
  const { file, caption } = VISIBLE_PHOTOS[currentIndex];
  lightboxImg.src = `${BASE}photos/${file}`;
  lightboxCaption.textContent = caption || "";
}

function openLightbox(index) {
  showAt(index);
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxImg.src = "";
  currentIndex = -1;
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") showAt(currentIndex + 1);
  if (e.key === "ArrowLeft") showAt(currentIndex - 1);
});

if (!VISIBLE_PHOTOS.length) {
  gallery.innerHTML = '<p class="empty-state">Aucune photo dans cette catégorie pour le moment.</p>';
} else {
  VISIBLE_PHOTOS.forEach(({ file, caption }, index) => {
    const card = document.createElement("div");
    card.className = "photo-card";
    card.style.animationDelay = `${Math.min(index, 20) * 0.06}s`;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = `${BASE}photos/${file}`;
    img.alt = caption || file;
    img.loading = "lazy";
    figure.appendChild(img);
    card.appendChild(figure);

    if (caption) {
      const cap = document.createElement("p");
      cap.className = "photo-caption";
      cap.textContent = caption;
      card.appendChild(cap);
    }

    card.addEventListener("click", () => openLightbox(index));
    gallery.appendChild(card);
  });
}
