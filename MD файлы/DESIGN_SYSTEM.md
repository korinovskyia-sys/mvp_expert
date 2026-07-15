# MVP Expert — Design System
## Для Claude Code: читай этот файл перед любой работой с сайтом

Этот файл — единственный источник правды по дизайну.
Все секции сайта строятся строго по этим правилам.

---

## 1. АТМОСФЕРА

Сайт ощущается как **тёмный интерьер дорогого архитектурного бюро вечером**.

- Не SaaS
- Не инфобизнес
- Не коучинг
- Не luxury в стиле Lamborghini

Спокойный. Уверенный. Дорогой.
Главное — типографика, воздух и редкие золотистые акценты.

**Одно слово бренда: Authority.**

---

## 2. ЦВЕТОВАЯ ПАЛИТРА

```css
:root {
  --bg:           #0A0A0B;   /* основной фон — 80% сайта */
  --surface:      #111112;   /* карточки, контейнеры */
  --surface-hi:   #171717;   /* верх карточек, слабый градиент */

  --text:         #F3EFE8;   /* основной текст — тёплый белый */
  --text2:        #B3ADA5;   /* описания, подзаголовки */
  --text3:        #7D7974;   /* навигация, мелкие подписи */
  --text4:        #4A4642;   /* microcopy, логотипы партнёров */

  --accent:       #C8A46B;   /* главный акцент бренда */
  --accent-hover: #D7B783;   /* hover акцента */
  --accent-dim:   rgba(200,164,107,0.08);  /* фон под акцентом */

  --border:       rgba(200,164,107,0.28);  /* рамки карточек */
  --divider:      rgba(200,164,107,0.18);  /* timeline, вертикальные линии */
  --divider-soft: rgba(200,164,107,0.12);  /* горизонтальные разделители секций */
}
```

**Правило акцента:** `--accent` занимает не более 5–7% экрана.
Только для: кнопки, номера шагов, иконки, тонкие линии, ключевые слова.
Никогда — большими плашками или фоном.

---

## 3. ТИПОГРАФИКА

### Подключение
```html
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### Шкала

| Роль | Шрифт | Размер | Weight | Доп. |
|------|-------|--------|--------|------|
| H1 hero | Inter Tight | clamp(50px, 7.5vw, 76px) | 900 | uppercase, tracking -0.035em, lh 0.91 |
| H2 секции | Inter Tight | clamp(32px, 5vw, 52px) | 900 | uppercase, tracking -0.03em, lh 0.95 |
| H3 карточки | Inter Tight | 16–20px | 700 | uppercase, tracking -0.02em |
| Body | Inter Tight | 14–16px | 400 | lh 1.65, color --text2 |
| Nav | Inter Tight | 12px | 500 | color --text3 |
| Label / eyebrow | JetBrains Mono | 10–12px | 500 | uppercase, tracking 0.12–0.18em |
| Номера шагов | JetBrains Mono | 12px | 500 | color --accent |
| Microcopy | JetBrains Mono | 9–10px | 400 | uppercase, color --text4 |

### Правила
- H1 и H2 всегда Inter Tight 900, uppercase
- JetBrains Mono только для технических меток и маленьких подписей
- Никогда не использовать font-weight 600 или 700 для body-текста
- Цвет основного текста всегда `--text` или `--text2`, никогда чистый #FFFFFF

---

## 4. ГЕОМЕТРИЯ И ОТСТУПЫ

```css
/* Радиусы */
--radius-card:   24px;   /* карточки */
--radius-btn:    18px;   /* кнопки */
--radius-badge:  6px;    /* маленькие бейджи */

/* Максимальная ширина контента */
--max-w: 1200px;
--px:    clamp(24px, 5vw, 64px);

/* Отступы между секциями */
--section-py: clamp(72px, 10vw, 120px);
```

**Карточки:**
```css
background: linear-gradient(180deg, #141414 0%, #101010 100%);
border: 1px solid var(--border);
border-radius: var(--radius-card);
box-shadow: 0 10px 40px rgba(0,0,0,0.22);
```

---

## 5. КНОПКИ

### Главная CTA
```css
.btn-primary {
  display: inline-flex; align-items: center; gap: 10px;
  background: linear-gradient(180deg, #D6B47A 0%, #C49D60 100%);
  color: #0A0A0B;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px; font-weight: 500;
  letter-spacing: 0.12em; text-transform: uppercase;
  padding: 15px 26px;
  border: none; border-radius: var(--radius-btn);
  white-space: nowrap; text-decoration: none; cursor: pointer;
}
.btn-primary:hover {
  background: linear-gradient(180deg, #E0BF88 0%, #D0A96E 100%);
}
```

### Ghost / вторичная
```css
.btn-ghost {
  display: inline-flex; align-items: center; gap: 10px;
  background: transparent;
  color: var(--text);
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px; font-weight: 500;
  letter-spacing: 0.12em; text-transform: uppercase;
  padding: 14px 24px;
  border: 1px solid var(--border);
  border-radius: 0;
  text-decoration: none; cursor: pointer;
}
.btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
```

---

## 6. РАЗДЕЛИТЕЛИ СЕКЦИЙ

Каждая секция отделяется от следующей:
```css
border-bottom: 1px solid var(--divider-soft);
```

Заголовок секции оформляется через eyebrow:
```html
<div class="section-head">
  <span class="eyebrow">Название секции</span>
  <div class="eyebrow-line"></div>
</div>
```

```css
.eyebrow {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px; letter-spacing: 0.16em;
  color: var(--text3); text-transform: uppercase;
  display: block; margin-bottom: 10px;
}
.eyebrow-line {
  width: 32px; height: 1px;
  background: var(--accent);
  margin-bottom: 24px;
}
```

---

## 7. ОСВЕЩЕНИЕ

### Большое свечение (Hero, снизу справа)
```css
position: absolute; bottom: -110px; right: -110px;
width: 520px; height: 520px;
background: radial-gradient(ellipse, rgba(208,167,106,0.18) 0%, transparent 65%);
filter: blur(40px);
pointer-events: none;
```

### Свечения точек Timeline
```css
box-shadow: 0 0 12px 4px rgba(229,200,142,0.45);
```

### Ambient Glow за карточками
```css
background: rgba(200,164,107,0.05);
```

Свечение — это не эффект. Это ощущение тёплого света в комнате.

---

## 8. NAVBAR

```css
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 32px;
  background: rgba(10,10,11,0.92);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--divider-soft);
}
```

Логотип:
```html
<a href="/" class="nav-logo">
  <span style="font-weight:900; color:#F3EFE8; letter-spacing:-0.02em;">MVP</span>
  <span style="font-family:Georgia,serif; font-style:italic; color:#C8A46B;">Expert</span>
</a>
```

CTA в навбаре — всегда ghost-кнопка с border-radius: 0.

---

## 9. ИКОНКИ

Только тонкие SVG line icons (stroke, без заливки).
Размер: 17–20px.
Цвет: `var(--accent)` или `var(--text3)`.
Никаких заливок, кружков, цветных фонов.

---

## 10. ЗАПРЕЩЕНО

❌ Glassmorphism  
❌ Неон, кислотные цвета, яркие свечения  
❌ Синие, фиолетовые, оранжевые акценты  
❌ Чисто белый текст #FFFFFF — только тёплый #F3EFE8  
❌ Акцент большими плашками или фоном  
❌ font-weight 600 для body  
❌ Острые углы на карточках и кнопках  
❌ box-shadow тяжелее `0 10px 40px rgba(0,0,0,0.22)`  
❌ Стоковые фото, иллюстрации, декоративный мусор  
❌ Текст по центру для абзацев длиннее одной строки  
❌ Восклицательные знаки в тексте  
❌ Emoji в основном контенте  

---

## 11. КАК РАБОТАТЬ С ЭТИМ ФАЙЛОМ

1. Перед любой правкой дизайна — прочитай этот файл
2. Для каждой новой секции будет отдельный файл `SECTION_XX.md`
3. Секционный файл описывает структуру и контент — этот файл описывает стиль
4. Если в секционном файле что-то противоречит этому — этот файл приоритетнее
