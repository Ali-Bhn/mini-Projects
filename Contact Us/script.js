const scene = document.querySelector('.scene');
const card = document.getElementById('card');

const maxTilt = 12;

scene.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    const rotateY = x * maxTilt * 2;
    const rotateX = y * -maxTilt * 2;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

scene.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
});

card.addEventListener('submit', (e) => {
    e.preventDefault();
});
