
const track = document.querySelector(".carousel-track");
const slides = Array.from(track.children);
const nextButton = document.querySelector(".nav-arrow.right");
const prevButton = document.querySelector(".nav-arrow.left");
const dotsNav = document.querySelector(".dots");
const dots = Array.from(dotsNav.children);

let currentIndex = 0;

// Slayt gösterme fonksiyonu
function showSlide(index) {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
    currentIndex = index;
}

// Sağ ok
nextButton.addEventListener("click", () => {
    if (currentIndex < slides.length - 1) {
        showSlide(currentIndex + 1);
    } else {
        showSlide(0);
    }
});

// Sol ok
prevButton.addEventListener("click", () => {
    if (currentIndex > 0) {
        showSlide(currentIndex - 1);
    } else {
        showSlide(slides.length - 1);
    }
});

// Noktalara tıklama
dots.forEach(dot => {
    dot.addEventListener("click", e => {
        const index = parseInt(e.target.dataset.index);
        showSlide(index);
    });
});

// Otomatik kaydırma (opsiyonel)
setInterval(() => {
    if (currentIndex < slides.length - 1) {
        showSlide(currentIndex + 1);
    } else {
        showSlide(0);
    }
}, 5000);
