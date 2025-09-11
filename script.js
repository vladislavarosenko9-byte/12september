const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

function Heart(x, y, size, speed) {
  this.x = x;
  this.y = y;
  this.size = size;
  this.speed = speed;
  this.alpha = 1;
}

const colors = ['#FF5E5B','#FFAC81','#FF9A76','#FFD3B5','#FF6F61','#3AA655']; // добавили зелёный


Heart.prototype.draw = function() {
  ctx.fillStyle = `rgba(255, 0, 100, ${this.alpha})`;
  ctx.beginPath();
  ctx.moveTo(this.x, this.y);
  ctx.bezierCurveTo(this.x - this.size, this.y - this.size, this.x - this.size, this.y + this.size, this.x, this.y + this.size*1.5);
  ctx.bezierCurveTo(this.x + this.size, this.y + this.size, this.x + this.size, this.y - this.size, this.x, this.y);
  ctx.fill();
};

Heart.prototype.update = function() {
  this.y -= this.speed;
  this.alpha -= 0.003;
};

function createHeart() {
  let x = Math.random() * canvas.width;
  let y = canvas.height + 20;
  let size = Math.random() * 15 + 10;
  let speed = Math.random() * 1 + 0.5;
  hearts.push(new Heart(x, y, size, speed));
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < hearts.length; i++) {
    hearts[i].draw();
    hearts[i].update();
  }
  hearts = hearts.filter(h => h.alpha > 0);
  requestAnimationFrame(animate);
}

window.addEventListener("DOMContentLoaded", () => {
    const elements = [
      document.querySelector("h1"),
      document.querySelector(".message"),
      document.querySelector(".dates")
    ];
  
    let delay = 500; // чуть позже чтобы эффект был плавным
  
    elements.forEach((el) => {
      setTimeout(() => {
        el.style.opacity = 1; // плавное появление
      }, delay);
      delay += 1000; // каждая секция появляется через секунду
    });
  });
  
  
  const quotes = ["мур мяу", "чурка", "моя злая пидрила"];
function showQuote() {
  const div = document.getElementById('chat-quotes');
  div.textContent = quotes[Math.floor(Math.random() * quotes.length)];
  div.style.opacity = 1;
  setTimeout(() => { div.style.opacity = 0; }, 2500);
}

document.getElementById('surprise-btn').addEventListener('click', () => {
    const msg = document.getElementById('surprise-msg');
    msg.style.opacity = 1;
    setTimeout(() => { msg.style.opacity = 0; }, 5000);
  });
  

// Появление надписи поддержки через 10 секунд
setTimeout(() => {
    document.getElementById('support-msg').style.opacity = 1;
  }, 1000);
  
  const compliments = [
    "Ты красивая ❤️",
    "Я тебя люблю 💖",
    "Ты шедевральная ✨",
    "Моя красотка 😘",
    "Ты лучшая 🌸",
    "Ты восхитительная 🌟"
  ];
  
  function createCompliment() {
      const div = document.createElement("div");
      div.textContent = compliments[Math.floor(Math.random() * compliments.length)];
      div.style.position = "fixed";
      div.style.left = Math.random() * window.innerWidth + "px";
      div.style.top = Math.random() * window.innerHeight + "px";
      div.style.fontSize = (14 + Math.random() * 16) + "px";
      div.style.fontWeight = "bold";
      div.style.color = "rgba(255,255,255,0.8)";
      div.style.pointerEvents = "none";
      div.style.zIndex = 20;
      document.body.appendChild(div);
  
      // анимация плавного появления и исчезновения
      div.style.transition = "all 3s ease-out";
      setTimeout(() => {
          div.style.top = (parseFloat(div.style.top) - 100) + "px";
          div.style.opacity = 0;
      }, 50);
  
      setTimeout(() => {
          div.remove();
      }, 3000);
  }
  
  // создаём надписи каждые 0.5-1.5 секунд
  setInterval(createCompliment, 700);
  
  
setInterval(showQuote, 5000); // каждые 5 секунд появляется новая фраза
setInterval(createHeart, 300);
animate();
