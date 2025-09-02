// Tahun otomatis
document.getElementById("year").textContent = new Date().getFullYear();

// Data testimoni pakai array
const testiData = [
  { img: "testimoni/testimoni1.jpeg", date: "27 Agustus 2025" },
  { img: "testimoni/testi2.jpeg", date: "29 Agustus 2025" },
  { img: "testimoni/testi3.jpeg", date: "29 Agustus 2025" },
  { img: "testimoni/testi4.jpeg", date: "29 Agustus 2025" },
  { img: "testimoni/testi5.jpeg", date: "30 Agustus 2025" },
  { img: "testimoni/testi6.jpeg", date: "31 Agustus 2025" },
  { img: "testimoni/testi7.jpeg", date: "01 September 2025" },
  { img: "testimoni/testi8.jpeg", date: "01 September 2025" },
  { img: "testimoni/testi9.jpeg", date: "02 September 2025" },
  { img: "testimoni/testi2.jpeg", date: "02 September 2025" },
];

// Ambil container
const testiGrid = document.querySelector(".testi-grid");

// Generate HTML otomatis
testiData.forEach((item, index) => {
  const div = document.createElement("div");
  div.className = "testi-item";
  div.innerHTML = `
    <img src="${item.img}" alt="Testimoni ${index + 1}" />
    <p class="date">${item.date}</p>
  `;
  testiGrid.appendChild(div);
});

// Toggle Dark / Light Mode
const toggleTheme = document.getElementById("toggleTheme");
toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleTheme.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

// ===================
// Modal Testimoni Zoom
// ===================

// Buat modal
const modal = document.createElement("div");
modal.classList.add("modal");
modal.innerHTML = `
  <span class="close">&times;</span>
  <img class="modal-content" id="imgModal">
  <div id="caption"></div>
`;
document.body.appendChild(modal);

const modalImg = document.getElementById("imgModal");
const captionText = document.getElementById("caption");
const closeBtn = modal.querySelector(".close");

// Event buka modal gambar
document.addEventListener("click", function (e) {
  if (e.target.matches(".testi-item img")) {
    modal.style.display = "block";
    modalImg.src = e.target.src;
    captionText.innerHTML = e.target.alt || "Testimoni";
  }
});

// Tutup modal jika klik tombol X
closeBtn.onclick = () => (modal.style.display = "none");

// Tutup modal jika klik di luar gambar
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Tutup dengan tombol ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.style.display = "none";
});
