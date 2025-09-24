/* Your JS here. */
console.log('Hello World!')

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Hamburger
const burger = document.querySelector(".hamburger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => menu.classList.toggle("open"));

// Nav indicator
const links = document.querySelectorAll(".nav-link");
const indicator = document.querySelector(".indicator");
const sections = [...links].map(l => document.querySelector(l.getAttribute("href")));

function updateIndicator() {
  let active = 0;
  const navBottom = document.querySelector(".nav").getBoundingClientRect().bottom + window.scrollY;
  sections.forEach((sec, i) => {
    if (sec.offsetTop <= navBottom) active = i;
  });
  links.forEach((l,i)=>l.classList.toggle("active", i===active));
  const r = links[active].getBoundingClientRect();
  const nav = document.querySelector(".nav").getBoundingClientRect();
  indicator.style.left = (r.left - nav.left) + "px";
  indicator.style.width = r.width + "px";
}

const nav = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    nav.classList.add("shrink");
  } else {
    nav.classList.remove("shrink");
  }
});

window.addEventListener("scroll", updateIndicator);
window.addEventListener("resize", updateIndicator);
window.addEventListener("load", updateIndicator);

// Carousel
const track = document.querySelector(".track");
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const dots = document.querySelector(".dots");
let idx = 0;

function go(i) {
  idx = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${idx*100}%)`;
  dots.querySelectorAll("button").forEach((b,j)=> b.classList.toggle("active", j===idx));
}

slides.forEach((_,i)=>{
  const b=document.createElement("button");
  b.addEventListener("click",()=>go(i));
  dots.appendChild(b);
});

prev.addEventListener("click", ()=>go(idx-1));
next.addEventListener("click", ()=>go(idx+1));
go(0);

// Modal
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");

openBtn.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";

window.onclick = e => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};
