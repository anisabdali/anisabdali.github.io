// Scroll reveal, active nav link and nav shadow
document.documentElement.classList.add("js");
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), {rootMargin: "0px 0px -8% 0px"});
document.querySelectorAll(".proj, .cv article, .tools > div, .sections > div, figure.shot, .made li").forEach(el => {
  el.classList.add("reveal");
  if (el.matches(".made li")) el.style.setProperty("--i", [...el.parentNode.children].indexOf(el));
  io.observe(el);
});
const links = [...document.querySelectorAll('nav a[href*="#"]')];
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting &&
  links.forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id))), {rootMargin: "-45% 0px -50% 0px"});
document.querySelectorAll("section[id]").forEach(s => spy.observe(s));
const nav = document.querySelector("nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), {passive: true});
