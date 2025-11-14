// ===== PENGATURAN CANVAS =====
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Set ukuran canvas sesuai attribute
canvas.width = 900;
canvas.height = 500;

// ===== DAFTAR GAMBAR IKAN =====
const fishImages = [
  "static/img/tongkol.png",
  "static/img/selar.png",
  "static/img/kembung.png",
  "static/img/lemuru.png",
  "static/img/fish1.png",
  "static/img/shark1.png",
  "static/img/sharkcute.png",
];

// ===== BACKGROUND IMAGE =====
const bgImage = new Image();
bgImage.src = "static/img/bg_underwater.jpg"; // ganti sesuai nama file kamu
let bgLoaded = false;
bgImage.onload = () => bgLoaded = true;


const fishes = [];
const bubbles = [];
let score = 0;

// ===== KELAS IKAN =====
class Fish {
  constructor() {
    this.image = new Image();
    this.image.src = fishImages[Math.floor(Math.random() * fishImages.length)];
    this.width = 80 + Math.random() * 40;
    this.height = this.width / 2;
    this.x = Math.random() * (canvas.width - this.width);
    this.y = Math.random() * (canvas.height - this.height);
    this.speed = 1 + Math.random() * 1.5;
    this.direction = Math.random() < 0.5 ? -1 : 1;
    this.alpha = 0;
    this.loaded = false;
    this.image.onload = () => (this.loaded = true);
  }

  draw() {
    if (!this.loaded) return;
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
    ctx.scale(this.direction, 1);
    ctx.shadowColor = "rgba(255,255,255,0.5)";
    ctx.shadowBlur = 10;
    ctx.drawImage(
      this.image,
      -this.width / 2,
      -this.height / 2,
      this.width,
      this.height
    );
    ctx.restore();
  }

  update() {
    if (this.alpha < 1) this.alpha += 0.02;
    this.x += this.speed * this.direction;
    
    if (this.x > canvas.width + this.width && this.direction === 1) {
      this.x = -this.width;
      this.y = Math.random() * (canvas.height - this.height);
    } else if (this.x < -this.width && this.direction === -1) {
      this.x = canvas.width + this.width;
      this.y = Math.random() * (canvas.height - this.height);
    }
    
    this.y += Math.sin(Date.now() / 400 + this.x / 100) * 0.4;
    this.draw();
  }
}

// ===== KELAS GELEMBUNG =====
class Bubble {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 10;
    this.radius = 5 + Math.random() * 10;
    this.speed = 1 + Math.random();
  }

  update() {
    this.y -= this.speed;
    if (this.y < -this.radius) {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + this.radius;
    }
    this.draw();
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(173, 216, 230, 0.5)";
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.stroke();
  }
}

// ===== EVENT CLICK UNTUK TANGKAP IKAN =====
canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const clickY = e.clientY - rect.top;

  fishes.forEach((fish, i) => {
    if (
      clickX > fish.x &&
      clickX < fish.x + fish.width &&
      clickY > fish.y &&
      clickY < fish.y + fish.height
    ) {
      fishes.splice(i, 1);
      score++;
      showPopup(fish.image.src);
      
      // Update chart jika fungsi tersedia
      if (typeof updateChart === 'function') {
        updateChart({
          total_catch: 200 + Math.random() * 100,
          msy: 250 + Math.random() * 20,
        });
      }
    }
  });
});

// ===== POPUP EDUKATIF =====
function showPopup(imageSrc) {
  const facts = [
    "🐟 Ikan bahagia saat laut bersih!",
    "🎣 Tangkap secukupnya ya!",
    "🌊 Laut sehat = masa depan cerah!",
    "💧 Jaga air laut, jaga kehidupan!",
    "🌍 MSY membantu menjaga populasi ikan!",
    "🎓 Penangkapan berkelanjutan untuk generasi masa depan!",
    "♻️ Ekosistem laut harus dijaga keseimbangannya!",
    "🐠 Setiap ikan punya peran penting di laut!",
  ];
  
  const fact = facts[Math.floor(Math.random() * facts.length)];

  const popup = document.createElement("div");
  popup.className = "popup-edu";
  popup.innerHTML = `<img src="${imageSrc}" width="80"><p>${fact}</p>`;
  document.body.appendChild(popup);
  
  setTimeout(() => popup.remove(), 3000);
}

// ===== INISIALISASI IKAN DAN GELEMBUNG =====
for (let i = 0; i < 6; i++) {
  fishes.push(new Fish());
}

for (let i = 0; i < 25; i++) {
  bubbles.push(new Bubble());
}

let spawnTimer = 0;

// ===== MANAJEMEN SPAWN IKAN =====
function manageFishes() {
  spawnTimer++;
  if (spawnTimer > 200 && fishes.length < 8) {
    fishes.push(new Fish());
    spawnTimer = 0;
  }
}

// ===== LOOP ANIMASI UTAMA =====
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background image
  if (bgLoaded) {
    ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);
  } else {
    // fallback gradient kalau bg belum loaded
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "rgba(0, 90, 150, 0.3)");
    gradient.addColorStop(1, "rgba(0, 50, 100, 0.5)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  
  // Background gradient ocean
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "rgba(0, 90, 150, 0.3)");
  gradient.addColorStop(1, "rgba(0, 50, 100, 0.5)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Update bubbles
  bubbles.forEach((b) => b.update());
  
  // Manage fish spawning
  manageFishes();
  
  // Update all fishes
  fishes.forEach((f) => f.update());

  // Display score dengan style matching
  ctx.font = "bold 22px Montserrat, sans-serif";
  ctx.fillStyle = "#f5a425";
  ctx.strokeStyle = "rgba(0,0,0,0.5)";
  ctx.lineWidth = 3;
  ctx.strokeText(`🎣 Ikan tertangkap: ${score}`, 20, 40);
  ctx.fillText(`🎣 Ikan tertangkap: ${score}`, 20, 40);

  requestAnimationFrame(animate);
}

// ===== START ANIMATION =====
animate();

// ===== FUNGSI GEAR SELECTION (jika diperlukan) =====
function selectGear(gearType) {
  console.log(`Gear selected: ${gearType}`);
  // Tambahkan logika gear selection di sini jika diperlukan
}