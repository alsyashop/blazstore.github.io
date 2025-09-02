// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Simple theme toggle
const toggle = document.getElementById("toggleTheme");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  toggle.textContent = document.body.classList.contains("light") ? "☀" : "☾";
});

// Ripple effect on pills + basic click tracking
const clicks = {};
function addRipple(e){
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const circle = document.createElement("span");
  const size = Math.max(rect.width, rect.height);
  circle.className = "ripple";
  circle.style.width = circle.style.height = `${size}px`;
  circle.style.left = `${e.clientX - rect.left - size/2}px`;
  circle.style.top  = `${e.clientY - rect.top  - size/2}px`;
  // remove old ripple if any
  const old = el.querySelector(".ripple");
  if (old) old.remove();
  el.appendChild(circle);
  setTimeout(() => circle.remove(), 600);
}
function trackClick(e){
  const label = e.currentTarget.getAttribute("data-action") || "Unknown";
  clicks[label] = (clicks[label] || 0) + 1;
  console.log(`[TRACK] ${label} clicked ${clicks[label]}x`);
}

document.querySelectorAll(".pill").forEach(p=>{
  p.addEventListener("click", trackClick);
  p.addEventListener("pointerdown", addRipple);
});

// Popup Selamat Datang
const welcomeModal = document.getElementById("welcomeModal");
const closeWelcome = document.getElementById("closeWelcome");

window.addEventListener("load", () => {
  setTimeout(() => {
    welcomeModal.classList.add("show");
    welcomeModal.setAttribute("aria-hidden", "false");
  }, 800);
});

closeWelcome.addEventListener("click", () => {
  welcomeModal.classList.remove("show");
  welcomeModal.setAttribute("aria-hidden", "true");
});

welcomeModal.addEventListener("click", (e) => {
  if (e.target === welcomeModal) {
    welcomeModal.classList.remove("show");
    welcomeModal.setAttribute("aria-hidden", "true");
  }
});

// Loading screen
window.addEventListener("load", () => {
  const loader = document.getElementById("loading");
  setTimeout(() => {
    loader.classList.add("hidden");

    const welcomeModal = document.getElementById("welcomeModal");
    if (welcomeModal) {
      setTimeout(() => {
        welcomeModal.classList.add("show");
        welcomeModal.setAttribute("aria-hidden", "false");
      }, 500);
    }
  }, 1200);
});

// FAQ toggle
const faqBtns = document.querySelectorAll(".faq-question");
faqBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const isOpen = answer.style.maxHeight;

    document.querySelectorAll(".faq-answer").forEach(ans => {
      ans.style.maxHeight = null;
    });
    document.querySelectorAll(".faq-question span").forEach(span => {
      span.textContent = "+";
    });

    if (!isOpen) {
      answer.style.maxHeight = answer.scrollHeight + "px";
      btn.querySelector("span").textContent = "−";
    }
  });
});

// --- Chatbot Offline BlazeBot ---
const chatBody       = document.getElementById('chatBody');
const chatInput      = document.getElementById('chatInput');
const sendBtn        = document.getElementById('sendBtn');
const chatbotToggle  = document.querySelector('.chatbot-toggle');
const chatbotWindow  = document.querySelector('.chatbot-window');
const chatAdminBtn   = document.getElementById('chatAdminBtn');
const endSessionBtn  = document.getElementById('endSessionBtn');

// Toggle chatbot
chatbotToggle.addEventListener('click', () => {
  chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
  chatbotWindow.style.flexDirection = 'column';
});

// Chat langsung ke Blaze WA
chatAdminBtn.addEventListener('click', () => {
  window.open('https://wa.me/62882001864470', '_blank');
});

// Akhiri sesi
endSessionBtn.addEventListener('click', () => {
  chatBody.innerHTML = '<div class="bot-msg">Chat diakhiri, terimakasih sudah chat dengan asisten Blaze 😊</div>';
  chatInput.value = '';
});

// FAQ / keyword mapping
const faq = [
  { q: ["grup wa","grup","group","gc"], a: "Grup WA Blaze Store ini kaa: <a href='https://chat.whatsapp.com/HkcOsEAaZoiHKv2o2HkAVI' target='_blank'>Grup 1</a> dan ini grup yang kedua kaa <a href='https://chat.whatsapp.com/Lt28We22fAW7HMaUIdBhHE' target='_blank'>Grup 2</a>." },
  { q: ["nomor whatsapp","nomor","wa","whatsapp","no","nope"], a: "Kamu bisa chat blaze di WhatsApp 0882-0018-64470 atau klik <a href='https://wa.me/62882001864470' target='_blank'>Nomor Blaz</a>." },
  { q: ["saluran","channel","ch"], a: "Saluran blaze ini ya kaa silahkan di follow!! <a href='https://whatsapp.com/channel/0029Vb6IkbXFy72FVPgEGs10' target='_blank'>Saluran blaze</a>." },
  { q: ["real","nomor asli"], a: "Iya nomor whatsapp yang asli hanya <a href='https://wa.me/62882001864470' target='_blank'>0882001864470</a>." },
  { q: ["payment","bayar","transfer"], a: "Payment Blaze mulai dari Dana, Gopay, Qris (all payment) dan Bank kak." },
  { q: ["terimakasih","tengyu","ty","thx","mksi"], a: "Sama-sama kak, jika ada yang mau ditanyakan seputar Blaze Store hub admin di tombol kiri pojok bawah ya kaa. Terimakasih." },
  { q: ["website","web","situs"], a: "Iya ka, website ini dibuat untuk mempermudah kalian untuk bertransaksi dan terhindar dari clone atau penipuan yang mengatasnamakan Blaze Store." },
  { q: ["aman","jamin"], a: "Halo kak! Belanja di Blaze Store aman ya: chat admin untuk detailnya." },
  { q: ["partner","pt"], a: "Partner Blaze store hanya Mykaze store." },
  { q: ["social","sosmed"], a: "blaze anak nolep gapunya sosmed, lagian ngapain minta sosmed mau stalking yaa 🗿." },
  { q: ["creator","pembuat"], a: "halo kenalin aku asisten blaze, disini tugasku memandu kaka yaa pembuat aku sendiri yaitu BLAZE STORE." },
  { q: ["sip","oke","baik"], a: "siap kaka jika ada yang mau ditanyakan langsung aja ke aku yaa trimakasih." },
  { q: ["p","bg","uy","oy","halo","hai"], a: "halo aku asisten blaze ada yang mau ditanyakan seputar blaze store ?." },
  { q: ["ada","ad","iy","iya"], a: "oke aku bantu kaka, apa yang mau ditanyakan kak ?." },
  { q: ["amin"], a: "😊😊😊" },
  { q: ["toko","itemku"], a: "Halo kak toko blaze ada di itemku yaa linknya dibawah ini kaka <a href='https://itemku.com/toko/blaz-store/12218700' target='_blank'>toko blaze</a>." },
  { q: ["masalah","problem"], a: "haii kak maaf ya jika ada masalah dari sistem atau saat transaksi, kaka bisa lanjut chat ke blaze store ya kaa agar masalah kaka diselesaikan terimakasih." },
  { q: ["sesi","percakapan"], a: "baik kak silahkan akhiri sesi terimakasih udah hubungi asisten bot blaze semoga kaka sehat selalu :)." },
  { q: ["testimoni","review","testi"], a: "Testimoni semua ada disini kaa: <a href='testi.html' target='_blank'>Klik disini</a>" }
];

// General bot replies
const botReplies = [
  "Maaf, aku belum ngerti. Tapi kamu bisa chat admin di WhatsApp 0882-0018-64470 😉",
  "Coba tanyakan tentang nomor WA, cara order, grup WA, atau promo Blaze Store!",
  "Hehe, aku BlazeBot. Bisa kasih info seputar Blaze Store, tapi kalau pertanyaan lain, coba hubungi admin ya!"
];

// Cari jawaban FAQ dengan prioritas keyword panjang
function findBestFaq(msg, faq) {
  const msgLower = msg.toLowerCase();

  // Ubah ke array keyword → jawaban
  const allFaq = faq.flatMap(f => f.q.map(q => ({ keyword: q.toLowerCase(), answer: f.a })));

  // Urutkan agar keyword panjang dicek lebih dulu
  allFaq.sort((a, b) => b.keyword.length - a.keyword.length);

  return allFaq.find(item => msgLower.includes(item.keyword));
}

// Fungsi reply bot
function botReply(msg) {
  if (!msg) return;

  // Tampilkan chat user
  const userDiv = document.createElement('div');
  userDiv.className = 'user-msg';
  userDiv.innerHTML = msg;
  chatBody.appendChild(userDiv);

  // Animasi bot sedang mengetik
  const typingDiv = document.createElement('div');
  typingDiv.className = 'bot-msg typing';
  typingDiv.innerHTML = `<span class="dot"></span><span class="dot"></span><span class="dot"></span>`;
  chatBody.appendChild(typingDiv);

  chatBody.scrollTop = chatBody.scrollHeight;
  chatInput.value = '';

  setTimeout(() => {
    typingDiv.remove();

    const botDiv = document.createElement('div');
    botDiv.className = 'bot-msg';

    const msgLower = msg.toLowerCase();

    // Jika user minta tombol FAQ
    const faqKeywords = ["faq", "tombol", "help", "button"];
    if (faqKeywords.some(keyword => msgLower.includes(keyword))) {
      botDiv.innerHTML = `
        <img src="images/blz.jpeg" class="bot-avatar" alt="BlazeBot" />
        <div class="bot-text">
          Berikut beberapa tombol FAQ yang bisa kamu klik:
          <div class="chatbot-faq-buttons">
            <button onclick="botReply('nomor whatsapp')">Nomor WA</button>
            <button onclick="botReply('payment')">Payment</button>
            <button onclick="botReply('grup wa')">Grup Whatsapp</button>
            <button onclick="botReply('testimoni')">Testimoni</button>
            <button onclick="botReply('saluran')">Saluran</button>
            <button onclick="botReply('creator')">Creator</button>
          </div>
        </div>
      `;
    } else {
      // Cari jawaban FAQ
      const found = findBestFaq(msg, faq);

      botDiv.innerHTML = `
        <img src="images/blz.jpeg" class="bot-avatar" alt="BlazeBot" />
        <div class="bot-text">${found ? found.answer : botReplies[Math.floor(Math.random() * botReplies.length)]}</div>
      `;
    }

    chatBody.appendChild(botDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 1200);
}

// Event tombol kirim
sendBtn.addEventListener('click', () => {
  const msg = chatInput.value.trim();
  botReply(msg);
});

// Event Enter key
chatInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') sendBtn.click();
});