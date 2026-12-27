// Единая структура данных
const slides = [
    {
        tab: "ROSTOV-ON-DON, ADMIRAL",
        city: ["Rostov-on-Don", "LCD admiral"],
        area: "81 m2",
        time: "3.5 months",
        cost: "Upon request",
        image: "images/slide-1.png"
    },
    {
        tab: "SOCHI THIEVES",
        city: ["Sochi", "Thieves"],
        area: "105 m2",
        time: "4 months",
        cost: "Upon request",
        image: "images/slide-2.png"
    },
    {
        tab: "ROSTOV-ON-DON PATRIOTIC",
        city: ["Rostov-on-Don", "Patriotic"],
        area: "93 m2",
        time: "3 months",
        cost: "Upon request",
        image: "images/slide-3.png"
    }
];

let currentIndex = 0;

// DOM-элементы
const cityEl  = document.getElementById('slide-city');
const areaEl  = document.getElementById('slide-area');
const timeEl  = document.getElementById('slide-time');
const costEl  = document.getElementById('slide-cost');
const imageEl = document.getElementById('slide-image');

const tabs    = document.querySelectorAll('.slider__tab');
const dots    = document.querySelectorAll('.slider__dot');
const prevBtn = document.querySelector('.slider__arrow--prev');
const nextBtn = document.querySelector('.slider__arrow--next');

// Универсальная функция переключения
function goToSlide(index) {
    // Кольцевая логика: отрицательные и превышающие индексы
    currentIndex = (index + slides.length) % slides.length;

    const slide = slides[currentIndex];

    // Обновление текста
    cityEl.textContent = '';
    slide.city.forEach((line, i) => {
        if (i > 0) cityEl.appendChild(document.createElement('br'));
        cityEl.appendChild(document.createTextNode(line));
    });
    areaEl.textContent = slide.area;
    timeEl.textContent = slide.time;
    costEl.textContent = slide.cost;

    // Обновление изображения
    imageEl.src = slide.image;
    imageEl.alt = slide.tab;

    // Обновление активных состояний табов и точек
    tabs.forEach((tab, i) => {
        const active = i === currentIndex;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active);
    });

    dots.forEach((dot, i) => {
        const active = i === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
}

// Стрелки (кольцевая логика)
prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

// Точки
dots.forEach(dot => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.index)));
});

// Табы (ссылки над слайдером)
tabs.forEach(tab => {
    tab.addEventListener('click', () => goToSlide(Number(tab.dataset.index)));
});

// Клавиатура: стрелки влево/вправо
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  goToSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
});

// Инициализация
goToSlide(0);