// ===== MENU MOBILE =====
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // Tutup menu saat link diklik
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
    });
  });
}

// ===== ANIMASI FADE-IN-UP SAAT SCROLL =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // Animasi hanya sekali
    }
  });
}, observerOptions);

document.querySelectorAll(".fade-in-up").forEach((el) => {
  observer.observe(el);
});

// Jika ingin menambahkan efek mengetik pada h2, aktifkan kode di bawah:

// const heroSubtitle = document.querySelector(".hero h2");
// if (heroSubtitle) {
//   const text = heroSubtitle.textContent;
//   heroSubtitle.textContent = "";
//   let i = 0;
//   const typeInterval = setInterval(() => {
//     if (i < text.length) {
//       heroSubtitle.textContent += text.charAt(i);
//       i++;
//     } else {
//       clearInterval(typeInterval);
//     }
//   }, 80);
// }
