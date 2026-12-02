let currentStep = 1;
const totalSteps = 10;
let selectedMood = 'happy';
let initialProgress = 0;
let starCount = 0;
let flippedCount = 0;
let heartCount = 0;
let typingStarted = false;

const targetInitials = ['H', 'I', 'S'];

// ===== STEP CONTROL =====
function updateProgress() {
  const pct = (currentStep / totalSteps) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('step-indicator').textContent = `Langkah ${currentStep} dari ${totalSteps}`;
}

function nextStep(n) {
  document.getElementById('step-' + currentStep).classList.remove('active');
  currentStep = n;
  document.getElementById('step-' + n).classList.add('active');
  updateProgress();
  if (n === 5) startTyping();
}

// ===== STEP 2: MOOD =====
const moodResponses = {
  happy:  { title: 'Yay, seneng denger kamu happy! 🎉',
            reply: 'Sekarang, buka gembok pesan selanjutnya dengan menekan urutan inisial namamu (<strong>H - I - S</strong>) di bawah ya!' },
  chill:  { title: 'Enak dong santai gitu 😌',
            reply: 'Cocok banget buat baca pesan spesial. Yuk buka gemboknya: tekan <strong>H - I - S</strong> berurutan!' },
  tired:  { title: 'Semangat ya, kamu udah hebat hari ini 🫂',
            reply: 'Kamu udah usaha kok. Sekarang, tekan <strong>H - I - S</strong> berurutan buat lanjut ya!' },
  bored:  { title: 'Wah, pas banget ada cerita buat kamu ☕',
            reply: 'Gemboknya kebuka kalau kamu tekan <strong>H - I - S</strong> berurutan nih!' }
};

function selectMood(mood, btn) {
  selectedMood = mood;
  const r = moodResponses[mood];
  document.getElementById('mood-title').textContent = r.title;
  document.getElementById('mood-reply').innerHTML = r.reply;
  document.querySelectorAll('#step-2 .option').forEach(b => b.classList.remove('picked'));
  btn.classList.add('picked');
  setTimeout(() => nextStep(3), 800);
}

// ===== STEP 3: INITIALS =====
function checkInitial(letter, btn) {
  if (letter === targetInitials[initialProgress]) {
    btn.classList.add('correct');
    initialProgress++;
    updateInitialStatus();
    if (initialProgress === 3) {
      setTimeout(() => nextStep(4), 700);
    }
  } else {
    btn.classList.add('wrong', 'shake');
    setTimeout(() => btn.classList.remove('wrong', 'shake'), 500);
    initialProgress = 0;
    updateInitialStatus();
  }
}

function updateInitialStatus() {
  const display = targetInitials.map((l, i) => i < initialProgress ? l : '_').join(' - ');
  document.getElementById('key-status').textContent = 'Urutan: ' + display;
}

// ===== STEP 4: STARS =====
function tapStar() {
  starCount++;
  document.getElementById('star-counter').textContent = `${starCount} / 3 Energi Terkumpul`;
  const btn = document.getElementById('star-btn');
  btn.style.transform = 'scale(1.3) rotate(15deg)';
  setTimeout(() => btn.style.transform = '', 150);
  if (starCount >= 3) {
    btn.classList.add('star-full');
    setTimeout(() => nextStep(5), 800);
  }
}

// ===== STEP 5: TYPING =====
const moodOpeners = {
  happy: 'Yeay, seneng banget liat kamu lagi happy hari ini! Semoga harimu makin cerah ya. ',
  chill: 'Semoga harimu tetap tenang dan nyaman ya. ',
  tired: 'Kalau lagi capek, istirahat dulu ya. Kamu udah usaha kok. ',
  bored: 'Nih, aku bawain cerita kecil buat nemenin kamu. '
};
const mainMessage = 'Aku nggak tahu harus mulai dari mana, tapi ada satu hal yang selalu bikin aku kagum sama kamu. Cara kamu bawa diri, cara kamu ngobrol, semuanya bikin hari-hari terasa lebih ringan. Makanya, aku pengen kenal kamu lebih dekat lagi. Bukan cuma sebagai kenalan biasa, tapi sebagai teman yang bener-bener bisa jadi tempat cerita. So... siap lanjut ke pertanyaan berikutnya? ✨';

function startTyping() {
  if (typingStarted) return;
  typingStarted = true;
  const message = moodOpeners[selectedMood] + mainMessage;
  const el = document.getElementById('typing-text');
  const btn = document.getElementById('btn-to-step6');
  let i = 0;
  const interval = setInterval(() => {
    el.textContent = message.slice(0, i);
    i++;
    if (i > message.length) {
      clearInterval(interval);
      el.classList.add('done');
      btn.classList.remove('hidden');
    }
  }, 25);
}

// ===== STEP 6: PERSONALITY QUIZ =====
const personalityResponses = {
  sun:      'Kamu itu orang yang selalu bikin suasana jadi hangat. Dengerin kamu ngobrol aja bisa bikin mood orang naik. 🌻',
  listener: 'Kamu itu pendengar yang baik banget. Orang ngerasa aman cerita sama kamu, dan itu bakat langka. 🫶',
  energy:   'Kamu punya energi yang bikin hari-hari terasa lebih seru. Nggak pernah bosen ngobrol sama kamu. ⚡',
  calm:     'Kamu itu kalem tapi dalem. Ada banyak hal menarik di kepala kamu yang bikin orang pengen kenal lebih jauh. 🌊'
};

function personalityPick(type, btn) {
  if (btn.classList.contains('picked')) return;
  const reply = document.getElementById('personality-reply');
  reply.textContent = personalityResponses[type];
  reply.classList.remove('hidden');
  document.querySelectorAll('#step-6 .option').forEach(b => b.classList.remove('picked'));
  btn.classList.add('picked');
  document.getElementById('btn-to-step7').classList.remove('hidden');
}

// ===== STEP 7: FLIP CARDS =====
function flipCard(btn) {
  if (btn.classList.contains('flipped')) return;
  btn.classList.add('flipped');
  flippedCount++;
  if (flippedCount === 4) {
    document.getElementById('btn-to-step8').classList.remove('hidden');
  }
}

// ===== STEP 8: HEART METER =====
function tapHeart() {
  if (heartCount >= 5) return;
  heartCount++;
  document.getElementById('heart-fill').style.width = (heartCount / 5 * 100) + '%';
  document.getElementById('heart-counter').textContent = `${heartCount} / 5`;
  const btn = document.getElementById('heart-btn');
  btn.style.transform = 'scale(1.4)';
  btn.style.filter = 'brightness(1.5)';
  setTimeout(() => { btn.style.transform = ''; btn.style.filter = ''; }, 150);
  if (heartCount === 5) {
    btn.style.animation = 'burst 0.6s ease-out';
    setTimeout(() => nextStep(9), 900);
  }
}

// ===== STEP 9: QUESTION =====
function answerYes() {
  nextStep(10);
  launchConfetti();
}

function answerNo() {
  const reply = document.getElementById('no-reply');
  reply.textContent = 'Aku ngerti kok, nggak apa-apa. Kalau nanti berubah pikiran, tinggal pilih "Boleh Banget" ya 🙌';
  reply.classList.remove('hidden');
}

// ===== STEP 10: ACTIVITY =====
function chooseActivity(activity, btn) {
  document.querySelectorAll('#step-10 .option').forEach(b => b.classList.remove('picked'));
  btn.classList.add('picked');
  const result = document.getElementById('result-copy');
  result.innerHTML = `<strong>Pilihan kamu:</strong> ${activity}<br><span style="color:#b8b0d9; font-size:13px;">Tercatat di hati. Sampai ketemu di obrolan pertama! 💖</span>`;
  result.classList.remove('hidden');
  launchConfetti();
  setTimeout(() => document.getElementById('final-reveal').classList.remove('hidden'), 800);
}

// ===== REPLAY =====
function replay() {
  initialProgress = 0; starCount = 0; flippedCount = 0; heartCount = 0;
  typingStarted = false; selectedMood = 'happy';

  document.getElementById('typing-text').textContent = '';
  document.getElementById('typing-text').classList.remove('done');
  document.getElementById('btn-to-step6').classList.add('hidden');
  document.getElementById('btn-to-step7').classList.add('hidden');
  document.getElementById('btn-to-step8').classList.add('hidden');
  document.getElementById('key-status').textContent = 'Urutan: _ - _ - _';
  document.getElementById('star-counter').textContent = '0 / 3 Energi Terkumpul';
  document.getElementById('heart-fill').style.width = '0%';
  document.getElementById('heart-counter').textContent = '0 / 5';
  document.getElementById('personality-reply').classList.add('hidden');
  document.getElementById('result-copy').classList.add('hidden');
  document.getElementById('no-reply').classList.add('hidden');
  document.getElementById('final-reveal').classList.add('hidden');

  document.querySelectorAll('.flip-card').forEach(c => c.classList.remove('flipped'));
  document.querySelectorAll('.option, .key-btn, .star-btn')
    .forEach(b => b.classList.remove('picked', 'correct', 'wrong', 'star-full'));

  document.getElementById('step-' + currentStep).classList.remove('active');
  currentStep = 1;
  document.getElementById('step-1').classList.add('active');
  updateProgress();
}

// ===== CONFETTI =====
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#ff6ec7', '#6ee7ff', '#ffd76e', '#a06bff', '#ff8b6b'];
  const pieces = [];
  for (let i = 0; i < 160; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      vx: (Math.random() - 0.5) * 4,
      vy: 2 + Math.random() * 4,
      size: 5 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      life: 0,
      maxLife: 200 + Math.random() * 100
    });
  }
  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = 0;
    pieces.forEach(p => {
      if (p.life > p.maxLife || p.y > canvas.height + 30) return;
      p.life++;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.vx *= 0.99;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 1 - (p.life / p.maxLife);
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
      alive++;
    });
    if (alive > 0) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  frame();
}

window.addEventListener('resize', () => {
  const c = document.getElementById('confetti-canvas');
  c.width = window.innerWidth;
  c.height = window.innerHeight;
});

updateProgress();