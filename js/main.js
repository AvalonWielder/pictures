document.getElementById("year").textContent = new Date().getFullYear();

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

let currentIndex = -1;

function showAt(index) {
  if (!PHOTOS.length) return;
  currentIndex = (index + PHOTOS.length) % PHOTOS.length;
  const { file, caption } = PHOTOS[currentIndex];
  lightboxImg.src = `photos/${file}`;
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

if (!PHOTOS.length) {
  gallery.innerHTML = '<p class="empty-state">Aucune photo pour le moment. Ajoute des images dans le dossier "photos/" et déclare-les dans js/photos.js.</p>';
} else {
  PHOTOS.forEach(({ file, caption }, index) => {
    const card = document.createElement("div");
    card.className = "photo-card";
    card.style.animationDelay = `${index * 0.08}s`;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = `photos/${file}`;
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
