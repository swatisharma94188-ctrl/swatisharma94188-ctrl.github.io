// 1. Typing effect
const words = ["AI & ML solutions", "full-stack web apps", "clean, scalable software"];
let w = 0, c = 0, deleting = false;
const el = document.getElementById("typed");

function type() {
  const word = words[w];
  el.textContent = word.substring(0, deleting ? c-- : c++);
  let speed = deleting ? 40 : 90;
  if (!deleting && c > word.length) { deleting = true; speed = 1400; }
  else if (deleting && c < 0) { deleting = false; w = (w + 1) % words.length; speed = 400; }
  setTimeout(type, speed);
}
type();

// 2. Scroll-reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// 3. Navbar background on scroll
window.addEventListener("scroll", () => {
  document.getElementById("nav").classList.toggle("scrolled", window.scrollY > 50);
});