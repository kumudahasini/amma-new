// Change these counts if you want more or fewer photo spaces.
const photoSections = [
  { id: "rootsGrid", count: 5, label: "Memory" },
  { id: "weddingGrid", count: 3, label: "Wedding memory" },
  { id: "familyGrid", count: 5, label: "Family memory" }
];

function makePhotoSlots() {
  photoSections.forEach(section => {
    const grid = document.getElementById(section.id);
    for (let i = 1; i <= section.count; i++) {
      const slot = document.createElement("div");
      slot.className = "photo-slot";
      slot.innerHTML = `
        <div class="placeholder">
          <span class="camera">✿</span>
          <strong>${section.label} ${String(i).padStart(2, "0")}</strong>
          <small>Add your photo</small>
        </div>`;
      // To add a photo, put it in the assets folder and add its filename below.
      // Example: setPhoto("rootsGrid", 1, "assets/amma-childhood-01.jpg")
      grid.appendChild(slot);
    }
  });
}

function setPhoto(gridId, photoNumber, imagePath, caption = "") {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  const slot = grid.children[photoNumber - 1];
  if (!slot) return;
  const img = document.createElement("img");
  img.src = imagePath;
  img.alt = caption || "A precious family memory";
  img.loading = "lazy";
  img.onerror = () => {
    slot.innerHTML = `<div class="placeholder"><strong>Photo not found</strong><small>Check the image filename</small></div>`;
  };
  slot.replaceChildren(img);
}

makePhotoSlots();

// EXAMPLES — uncomment and edit these lines after adding your images to /assets.
// Before-marriage / childhood / studies: use numbers 1 through 66.

setPhoto("rootsGrid", 1, "assets/childhood.jpeg", "Beautiful childhood");
setPhoto("rootsGrid", 2, "assets/amma-parents.jpeg", "Her lovely parents");
setPhoto("rootsGrid", 3, "assets/childhood-family.jpeg", "Family memories");
setPhoto("rootsGrid", 4, "assets/study-days.jpeg", "School and college days");
setPhoto("rootsGrid", 5, "assets/young-amma.jpeg", "Young and beautiful Amma");

//
// Wedding photos: use numbers 1 through 3.
setPhoto("weddingGrid", 1, "assets/amma-nanna.jpeg", "Their special day");
setPhoto("weddingGrid", 2, "assets/amma-nanna-wedding.jpeg", "Together forever");
setPhoto("weddingGrid", 3, "assets/wedding-memories.jpeg", "A beautiful beginning");;
//
// Family photos: use numbers 1 through 5.
setPhoto("familyGrid", 1, "assets/our-family.jpeg", "Our beautiful family");
setPhoto("familyGrid", 2, "assets/amma-children.jpeg", "Our world");
setPhoto("familyGrid", 3, "assets/wedding-day.jpeg", "Forever together");
setPhoto("familyGrid", 4, "assets/family-celebration.jpeg", "Happy moments");
setPhoto("familyGrid", 5, "assets/beautiful-amma.jpeg", "Our queen");

// A few gentle floating flower petals on the opening screen.
const petalLayer = document.querySelector(".petal-layer");
function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "❀";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.fontSize = `${10 + Math.random() * 13}px`;
  const duration = 9 + Math.random() * 8;
  petal.style.animationDuration = `${duration}s`;
  petalLayer.appendChild(petal);
  setTimeout(() => petal.remove(), duration * 1000);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(createPetal, 1100);
}

// Close to the top whenever a page anchor is selected, while keeping native smooth scrolling.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});


// Open the envelope and reveal the handwritten-style birthday letter.
const openLetterButton = document.getElementById("openLetterButton");
const envelopeWrap = document.getElementById("envelopeWrap");
const birthdayLetter = document.getElementById("birthdayLetter");
if (openLetterButton && envelopeWrap && birthdayLetter) {
  openLetterButton.addEventListener("click", () => {
    envelopeWrap.classList.add("opened");
    openLetterButton.disabled = true;
    openLetterButton.textContent = "Your letter is opening… ♥";
    window.setTimeout(() => {
      envelopeWrap.style.display = "none";
      birthdayLetter.classList.remove("letter-hidden");
      birthdayLetter.classList.add("letter-visible");
    }, 950);
  });
}

// Reveal the final birthday video only when Amma presses the surprise button.
const revealVideoButton = document.getElementById("revealVideoButton");
const finalReveal = document.getElementById("finalReveal");
const finalSurpriseVideo = document.getElementById("finalSurpriseVideo");
const finalVideoFrame = document.getElementById("finalVideoFrame");
if (revealVideoButton && finalReveal && finalSurpriseVideo) {
  revealVideoButton.addEventListener("click", () => {
    finalReveal.classList.add("hidden");
    finalSurpriseVideo.classList.add("visible");
    finalVideoFrame.classList.add("revealed");
    finalSurpriseVideo.play().catch(() => {
      // If autoplay is blocked, the video controls remain available.
    });
  });
}
