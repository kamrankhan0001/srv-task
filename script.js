const slider = document.querySelector('.slider');
const cards = document.querySelectorAll('.card');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;
const total = cards.length;
const cardWidth = cards[0].offsetWidth + 16; // card width + gap

function updateSlider() {
    slider.style.transform = `translateX(${-index * cardWidth}px)`;
}

next.addEventListener('click', () => {
    index = Math.min(index + 1, total - 1);
    updateSlider();
});

prev.addEventListener('click', () => {
    index = Math.max(index - 1, 0);
    updateSlider();
});

// Auto-play option (comment out if not needed)
// setInterval(() => {
//     index = (index + 1) % total;
//     updateSlider();
// }, 3000);
