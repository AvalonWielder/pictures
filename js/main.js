document.getElementById("year").textContent = new Date().getFullYear();

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxCaption.textContent = caption || "";
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxImg.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

if (!PHOTOS.length) {
  gallery.innerHTML = '<p class="empty-state">Aucune photo pour le moment. Ajoute des images dans le dossier "photos/" et déclare-les dans js/photos.js.</p>';
} else {
  PHOTOS.forEach(({ file, caption }, index) => {
    const card = document.createElement("div");
    card.className = "photo-card";
    card.style.animationDelay = `${index * 0.08}s`;

    const img = document.createElement("img");
    img.src = `photos/${file}`;
    img.alt = caption || file;
    img.loading = "lazy";
    card.appendChild(img);

    if (caption) {
      const overlay = document.createElement("div");
      overlay.className = "photo-overlay";
      const cap = document.createElement("p");
      cap.className = "photo-caption";
      cap.textContent = caption;
      overlay.appendChild(cap);
      card.appendChild(overlay);
    }

    card.addEventListener("click", () => openLightbox(img.src, caption));
    gallery.appendChild(card);
  });
}
