const cards = document.querySelectorAll('.reveal');
const musicToggle = document.getElementById('musicToggle');
const bgm = document.getElementById('bgm');
const heartsContainer = document.getElementById('floatingHearts');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach((card) => observer.observe(card));
} else {
  cards.forEach((card) => card.classList.add('visible'));
}

if (bgm) {
  bgm.volume = 0.35;
}

if (musicToggle && bgm) {
  musicToggle.addEventListener('click', () => {
    if (bgm.paused) {
      bgm.play().catch(() => {
        musicToggle.textContent = 'Putar Musik';
      });
      musicToggle.textContent = 'Jeda Musik';
    } else {
      bgm.pause();
      musicToggle.textContent = 'Putar Musik';
    }
  });
}

if (heartsContainer) {
  function createHeartParticle() {
    const heart = document.createElement('span');
    const symbols = ['❤', '♥', '♡'];
    heart.className = 'heart-particle';
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 18}px`;
    heart.style.animationDuration = `${6 + Math.random() * 4}s`;
    heart.style.opacity = String(0.4 + Math.random() * 0.6);
    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 8000);
  }

  setInterval(createHeartParticle, 450);
}
