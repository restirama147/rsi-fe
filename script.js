// ===== Data dokter: tambah/ubah di sini (nanti diganti data dari API backend) =====
const days = ["Sen","Sel","Rab","Kam","Jum","Sab"];
const doctors = [
  { name:"dr. Zulbahri, Sp.B", spec:"Spesialis Bedah", photo:"assets/dr-zul.png", on:["Sen","Rab","Jum"] },
  { name:"dr. Ruchanihadi, Sp.PD", spec:"Spesialis Penyakit Dalam", photo:"assets/dr-didik.png", on:["Sel","Kam","Sab"] },
  { name:"dr. Anik Dwiani, Sp.A", spec:"Spesialis Anak", photo:"assets/dr-anik.png", on:["Sen","Sel","Kam"] },
  { name:"dr. Nita Tri Kurniati, Sp.OG", spec:"Spesialis Obgyn", photo:"assets/dr-nita.png", on:["Rab","Jum","Sab"] },
  { name:"dr. Okky Irawan, Sp.THT-BKL", spec:"Spesialis THT", photo:"assets/dr-oki.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Heru Sulistyowati, Sp.A", spec:"Spesialis Anak", photo:"assets/dr-heru.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Nisa Amanita, Sp.PD", spec:"Spesialis Penyakit Dalam", photo:"assets/dr-nisa.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Nor Setiawan, Sp.PD", spec:"Spesialis Penyakit Dalam", photo:"assets/dr-nor.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Ridho Kusuma Wardi, Sp.B", spec:"Spesialis Bedah", photo:"assets/dr-ridho.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Utami Purnomowati, Sp.M", spec:"Spesialis Mata", photo:"assets/dr-tami.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Winarni Risanto, Sp.OG", spec:"Spesialis Obgyn", photo:"assets/dr-win.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Muhammad Faham Sangundo, Sp.U", spec:"Spesialis Urologi", photo:"assets/dr-faham.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Vidya Cahyaningrum, M.Med.Sc., Sp.PK", spec:"Spesialis Patologi Klinis", photo:"assets/dr-vidya.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Dika Rezkiawan, Sp.AN", spec:"Spesialis Anestesi", photo:"assets/dr-dika.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Eny Musarifah, Sp.RAD, M.SC", spec:"Spesialis Radiologi", photo:"assets/dr-eny.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Muhammad Arif Budi Prakoso, MMR., Sp.N", spec:"Spesialis Syaraf", photo:"assets/dr-arif.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Dody Wahyu Lestya Nugraha, Sp.N", spec:"Spesialis Syaraf", photo:"assets/dr-dodi.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Achmad Suparmono, Sp.OG", spec:"Spesialis Obgyn", photo:"assets/dr-achmad.png", on:[] },  // TODO: isi jadwal hari praktik
  { name:"dr. Eko Darmawan, M.Sc. Sp.PD", spec:"Spesialis Penyakit Dalam", photo:"assets/dr-eko.png", on:[] }  // TODO: isi jadwal hari praktik
];
const list = document.getElementById("docs");
const empty = document.getElementById("empty");
const detail = document.getElementById("doctorDetail");

const doctorPrev = document.getElementById("doctorPrev");
const doctorNext = document.getElementById("doctorNext");

let currentDoctor = null;

function render(q = "") {
  const f = doctors.filter(d =>
    (d.name + " " + d.spec).toLowerCase().includes(q.toLowerCase())
  );

  list.innerHTML = f.map((d, index) => `
    <button class="card doc" type="button" data-index="${doctors.indexOf(d)}">
      <img src="${d.photo}" alt="${d.name}" loading="lazy">
      <h3>${d.name}</h3>
      <span>${d.spec}</span>
      <small class="doctor-hint">Lihat jadwal praktik</small>
    </button>
  `).join("");

  empty.style.display = f.length ? "none" : "block";

  // Reset posisi slider ketika pencarian berubah
  list.scrollLeft = 0;

  // Tutup detail dokter sebelumnya
  detail.hidden = true;
  currentDoctor = null;

  updateDoctorButtons();
}

function updateDoctorButtons() {
  const maxScroll = list.scrollWidth - list.clientWidth;

  doctorPrev.disabled = list.scrollLeft <= 0;
  doctorNext.disabled = list.scrollLeft >= maxScroll - 2;
}

// Geser satu kartu dokter
function moveDoctor(direction) {
  const card = list.querySelector(".doc");
  if (!card) return;

  const gap = 20;
  const amount = card.offsetWidth + gap;

  list.scrollBy({
    left: direction * amount,
    behavior: "smooth"
  });
}

doctorPrev.addEventListener("click", () => moveDoctor(-1));
doctorNext.addEventListener("click", () => moveDoctor(1));

list.addEventListener("scroll", updateDoctorButtons);

// Klik kartu dokter untuk melihat jadwal
list.addEventListener("click", e => {
  const card = e.target.closest(".doc");
  if (!card) return;

  const doctor = doctors[Number(card.dataset.index)];
  currentDoctor = doctor;

  const practiceDays = days.filter(day => doctor.on.includes(day));

  detail.innerHTML = `
    <div class="doctor-detail-header">
      <div>
        <span class="eyebrow">JADWAL PRAKTIK</span>
        <h3>${doctor.name}</h3>
        <p>${doctor.spec}</p>
      </div>

      <button class="doctor-close" type="button" aria-label="Tutup jadwal">
        &times;
      </button>
    </div>

    <div class="doctor-schedule">
      ${
        practiceDays.length
          ? practiceDays.map(day => `
              <div class="schedule-day">
                <strong>${day}</strong>
                <span>Hari praktik</span>
              </div>
            `).join("")
          : `<p>Jadwal praktik belum tersedia.</p>`
      }
    </div>
  `;

  detail.hidden = false;

  detail.querySelector(".doctor-close").addEventListener("click", () => {
    detail.hidden = true;
    currentDoctor = null;
  });
});

// Pencarian dokter
document.getElementById("q").addEventListener("input", e => {
  render(e.target.value);
});

render();

window.addEventListener("resize", updateDoctorButtons);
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

const galleryTrack = document.getElementById("galleryTrack");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");

function moveGallery(direction) {
  const group = galleryTrack.querySelector(".gallery-group");
  if (!group) return;

  const amount = group.offsetWidth + 24;
  const maxScroll = galleryTrack.scrollWidth - galleryTrack.clientWidth;

  const target = Math.max(
    0,
    Math.min(galleryTrack.scrollLeft + direction * amount, maxScroll)
  );

  galleryTrack.scrollTo({
    left: target,
    behavior: "smooth"
  });
}

galleryPrev.addEventListener("click", () => moveGallery(-1));
galleryNext.addEventListener("click", () => moveGallery(1));

