// -------------------
// Butterfly mouse movement
// -------------------
const butterfly = document.querySelector('.hero-avatar svg');
document.addEventListener('mousemove', (e) => {
  const x = (window.innerWidth / 2 - e.clientX) / 40;
  const y = (window.innerHeight / 2 - e.clientY) / 40;
  butterfly.style.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
});

// -------------------
// Tabs active toggle
// -------------------
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// -------------------
// Cards fade-in animation on load
// -------------------
document.querySelectorAll('.card').forEach((card, i) => {
  card.style.opacity = 0;
  card.style.transform = 'translateY(20px)';
  setTimeout(() => {
    card.style.transition = '0.6s ease';
    card.style.opacity = 1;
    card.style.transform = 'translateY(0)';
  }, i * 120);
});
