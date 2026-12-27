# Completed Projects Slider

Автономный слайдер для сайта, реализованный на чистом HTML, CSS и JavaScript (без сторонних библиотек и плагинов) по макету Figma.

## Функциональность

- Переключение слайдов по стрелкам (влево/вправо) с кольцевой логикой: после последнего слайда открывается первый, после первого — последний.
- Переключение слайдов по кружочкам (точкам) между стрелками.
- Переключение слайдов по ссылкам-табам над слайдером.
- Синхронное обновление текстовой информации (`CITY`, `APARTMENT AREA`, `REPAIR TIME`, `REPAIR COST`) и изображения.
- Подсветка активного таба, активной точки и hover-состояние стрелок.
- Дополнительно: переключение слайдов клавишами `←` / `→`.
- Адаптивная вёрстка: на узких экранах колонки перестраиваются друг под другом.

## Структура проекта

```
slider-project/
├── css/
│   └── style.css
├── images/
│   ├── slide-1.png
│   ├── slide-2.png
│   └── slide-3.png
├── js/
│   └── script.js
├── index.html
├── report-slide-1.png
├── report-slide-2.png
├── report-slide-3.png
└── README.md
```

## Данные слайдов

Все данные хранятся в едином массиве объектов `slides` в `js/script.js`:

```js
const slides = [
    {
        tab: "ROSTOV-ON-DON, ADMIRAL",
        city: ["Rostov-on-Don", "LCD admiral"],
        area: "81 m2",
        time: "3.5 months",
        cost: "Upon request",
        image: "images/slide-1.png"
    },
    // ...
];
```

Переключение выполняется одной универсальной функцией `goToSlide(index)`, которая обновляет текст, изображение, активные состояния табов и точек, а также ARIA-атрибуты.

## Запуск

Открыть `index.html` в браузере или запустить локальный сервер:

```bash
python3 -m http.server 8000
```

и перейти по адресу `http://localhost:8000`.

## Скриншоты

### Слайд 1 — Rostov-on-Don, Admiral
![Slide 1](report-slide-1.png)

### Слайд 2 — Sochi Thieves
![Slide 2](report-slide-2.png)

### Слайд 3 — Rostov-on-Don Patriotic
![Slide 3](report-slide-3.png)

## Технологии

- HTML5
- CSS3 (Grid, Flexbox, медиазапросы)
- JavaScript (ES6, без библиотек)
- Google Fonts: Yeseva One, Nunito Sans