// ===== Data dokter: tambah/ubah di sini (nanti diganti data dari API backend) =====
const days = ["Sen","Sel","Rab","Kam","Jum","Sab"];
const doctors = [
  { name:"dr. Zulbahri, Sp.B", spec:"Spesialis Bedah", photo:"assets/dokter-1.webp", on:["Sen","Rab","Jum"] },
  { name:"dr. Ruchanihadi, Sp.PD", spec:"Spesialis Penyakit Dalam", photo:"assets/dokter-2.webp", on:["Sel","Kam","Sab"] },
  { name:"dr. Anik Dwiani, Sp.A", spec:"Spesialis Anak", photo:"assets/dokter-3.webp", on:["Sen","Sel","Kam"] },
  { name:"dr. Nita Tri Kurniati, Sp.OG", spec:"Spesialis Obgyn", photo:"assets/dokter-4.webp", on:["Rab","Jum","Sab"] }
];
const list = document.getElementById("docs"), empty = document.getElementById("empty");
function render(q = "") {
  const f = doctors.filter(d => (d.name + d.spec).toLowerCase().includes(q.toLowerCase()));
  list.innerHTML = f.map(d => `<article class="card doc"><img src="${d.photo}" alt="${d.name}" loading="lazy"><h3>${d.name}</h3><span>${d.spec}</span><div class="chips">${days.map(x => `<i class="${d.on.includes(x) ? "on" : ""}">${x}</i>`).join("")}</div></article>`).join("");
  empty.style.display = f.length ? "none" : "block";
}
render();
document.getElementById("q").addEventListener("input", e => render(e.target.value));

// ===== Slider hero =====
const imgs = [...document.querySelectorAll(".slider img")], dots = document.getElementById("dots");
let i = 0, timer;
imgs.forEach((_, n) => { const b = document.createElement("button"); b.setAttribute("aria-label", "Slide " + (n + 1)); b.onclick = () => { go(n); restart(); }; dots.appendChild(b); });
function go(n) { i = n; imgs.forEach((m, k) => m.classList.toggle("on", k === n)); [...dots.children].forEach((b, k) => b.classList.toggle("on", k === n)); }
function restart() { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => go((i + 1) % imgs.length), 5000); }
go(0); restart();

// ===== Menu mobile =====
const burger = document.getElementById("burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
menu.addEventListener("click", e => { if (e.target.tagName === "A") menu.classList.remove("open"); });

// Promo Slider
document.addEventListener("DOMContentLoaded", function () {
  const promoTrack = document.getElementById("promoTrack");
  const promoNext = document.getElementById("promoNext");
  const promoPrev = document.getElementById("promoPrev");

  if (!promoTrack || !promoNext || !promoPrev) {
      console.error("Elemen promo tidak ditemukan");
      return;
  }

  function geserPromo(direction) {
      const card = promoTrack.querySelector(".promo");

      if (!card) return;

      const gap = 20;
      const scrollAmount = card.offsetWidth + gap;

      promoTrack.scrollBy({
          left: direction * scrollAmount,
          behavior: "smooth"
      });
  }

  promoNext.addEventListener("click", function () {
      geserPromo(1);
  });

  promoPrev.addEventListener("click", function () {
      geserPromo(-1);
  });
});