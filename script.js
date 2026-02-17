
const heroImage = document.querySelector('.hero-avatar img');

if (heroImage) {
  heroImage.style.willChange = 'transform';

  const applyTransform = (x, y) => {
    heroImage.style.transform = `scale(1.1) scaleX(-1) rotateX(${y}deg) rotateY(${x}deg)`;
  };

  if (window.innerWidth > 768) {
    let lastX = 0;
    let lastY = 0;
    let ticking = false;

    document.addEventListener('mousemove', (e) => {
      const x = (window.innerWidth / 2 - e.clientX) / 40;
      const y = (window.innerHeight / 2 - e.clientY) / 40;
      lastX = x;
      lastY = y;

      if (!ticking) {
        requestAnimationFrame(() => {
          applyTransform(lastX, lastY);
          ticking = false;
        });
        ticking = true;
      }
    });
  } else {

    heroImage.style.transform = 'scale(1.1) scaleX(-1)';
  }
}


const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});


document.querySelectorAll('.card').forEach((card, i) => {
  card.style.opacity = 0;
  card.style.transform = 'translateY(20px)';
  setTimeout(() => {
    card.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
    card.style.opacity = 1;
    card.style.transform = 'translateY(0)';
  }, i * 120);
});
