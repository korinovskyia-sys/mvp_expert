# MVP Expert — Hero Design System v2
## Для Claude Code: прочитай этот файл перед любой работой с Hero-секцией

---

## РЕФЕРЕНС И ЦЕЛЬ

Первый экран должен ощущаться как **тёмный интерьер дорогого архитектурного бюро вечером**.

Не игровой интерфейс. Не SaaS. Не инфобизнес. Не luxury в стиле Lamborghini.

Спокойный, уверенный, дорогой. Главное — типографика, воздух и золотистые акценты.

**Главный визуальный принцип: слева — философия, справа — метод.**

---

## ЦВЕТОВАЯ ПАЛИТРА

```css
--bg:             #0A0A0B;   /* основной фон — 80% сайта, не абсолютный чёрный */
--surface:        #111112;   /* карточки, header, контейнеры */
--surface-hi:     #171717;   /* верх карточек, слабый внутренний градиент */
--text:           #F3EFE8;   /* тёплый белый, основной текст */
--text2:          #B3ADA5;   /* описания, подписи */
--text3:          #7D7974;   /* мелкие подписи, навигация, JetBrains Mono */
--text4:          #4A4642;   /* очень тихий текст — microcopy, логотипы */
--accent:         #C8A46B;   /* главный акцент — кнопки, номера, иконки, линии */
--accent-hover:   #D7B783;   /* hover состояние акцента */
--border:         rgba(200,164,107,0.28);  /* все рамки */
--divider:        rgba(200,164,107,0.18);  /* вертикальные линии, timeline */
--divider-soft:   rgba(200,164,107,0.12);  /* горизонтальные разделители секций */
```

**Правило акцента:** `--accent` занимает не более 5–7% экрана.
Только для: кнопки, номеров шагов, иконок, тонких линий, слова "one day", фразы "Or kill the idea."

---

## ОСВЕЩЕНИЕ И СВЕЧЕНИЯ

### Большое свечение (снизу справа)
```css
position: absolute;
bottom: -110px; right: -110px;
width: 520px; height: 520px;
background: radial-gradient(ellipse, rgba(208,167,106,0.18) 0%, transparent 65%);
filter: blur(40px);
```
Это не эффект — это ощущение света в комнате.

### Свечения точек Timeline
```css
background: #C8A46B;
box-shadow: 0 0 12px 4px rgba(229,200,142,0.45);
```

### Ambient Glow за карточками
```css
background: rgba(200,164,107,0.05);
```
Едва заметный. Чтобы карточки не выглядели плоскими.

---

## ТИПОГРАФИКА

Подключить через Google Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### H1 — главный заголовок
```css
font-family: 'Inter Tight', sans-serif;
font-size: clamp(50px, 7.5vw, 76px);
font-weight: 900;
line-height: 0.91;
letter-spacing: -0.035em;
text-transform: uppercase;
```

### Body — основной текст
```css
font-family: 'Inter Tight', sans-serif;
font-size: 14px;
font-weight: 400;
line-height: 1.65;
color: #B3ADA5;
```

### Навигация
```css
font-family: 'Inter Tight', sans-serif;
font-size: 12px;
font-weight: 500;
color: #7D7974;
```

### Technical UI — JetBrains Mono
```css
font-family: 'JetBrains Mono', monospace;
font-size: 10–12px;
font-weight: 500;
letter-spacing: 0.12–0.18em;
text-transform: uppercase;
```
Использовать для: THE MVP FRAMEWORK, NO SPAM, 01 02 03 04, REGISTER FOR WEBINAR, eyebrow-текстов, microcopy.

---

## ЦВЕТ ЗАГОЛОВКА H1

```html
<h1>
  <span class="h1-white">Validate</span>
  <span class="h1-white">Before</span>
  <span class="h1-gold">You Create.</span>
</h1>
```

```css
.h1-white { color: #F3EFE8; display: block; }

.h1-gold {
  display: block;
  background: linear-gradient(135deg, #C8A46B 0%, #E2C080 45%, #B8924A 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

"YOU CREATE." — золотой градиент. "VALIDATE" и "BEFORE" — тёплый белый.

---

## ГЕОМЕТРИЯ

```css
border-radius карточек: 24px   /* не острые, не пузыри */
border-radius кнопки:   18px
box-shadow карточек:    0 10px 40px rgba(0,0,0,0.22)
```

---

## СТРУКТУРА HERO

### Layout Desktop
- `min-height: 100vh`
- Сетка: левая колонка 52%, правая 48%
- Разделитель между колонками: `1px solid rgba(200,164,107,0.14)`

```
┌──────────────────────────────────────────────────────────────┐
│  MVP Expert      About  Framework  Webinar  Results  FAQ     │
│                                          [REGISTER FOR →]    │
├──────────────────────────┬───────────────────────────────────┤
│                          │  THE MVP FRAMEWORK                │
│  EXPERTISE.STRATEGY.     │                                   │
│  IMPACT.                 │  ● 01  IDEA                       │
│  ────                    │  │    Choose one problem...       │
│                          │  │                                │
│  VALIDATE                │  ● 02  MVP                        │
│  BEFORE                  │  │    Package it into...          │
│  YOU CREATE.  ←gold      │  │                                │
│                          │  ● 03  VALIDATE                   │
│  Launch an MVP product   │  │    One landing page. One ad.   │
│  in one day.             │  │                                │
│  Get real market demand..│  ● 04  DECIDE                     │
│                          │       Build the course.           │
│  [REGISTER FOR FREE →]   │       Or kill the idea. ←gold    │
│                          │                                   │
│  NO SPAM. ONE WEBINAR.   │                                   │
├──────────────────────────┴───────────────────────────────────┤
│           TRUSTED BY EXPERTS & FOUNDERS                      │
│    BOSSBABE   DIGITAL CEO   inspire   STUDIO   coach·me      │
└──────────────────────────────────────────────────────────────┘
```

### Layout Mobile
1. Eyebrow + H1 + подзаголовок + кнопка
2. Roadmap карточки вертикально
3. Trusted bar по центру

---

## NAVBAR

```css
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 32px;
  border-bottom: 1px solid rgba(200,164,107,0.18);
  background: rgba(10,10,11,0.92);
  backdrop-filter: blur(20px);
  position: fixed; top: 0; left: 0; right: 0;
  z-index: 100;
}
```

Логотип:
```html
<span style="font-weight:900; color:#F3EFE8;">MVP</span>
<span style="font-family:Georgia,serif; font-style:italic; color:#C8A46B;">Expert</span>
```

CTA в навбаре:
```css
font-family: 'JetBrains Mono';
font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase;
color: #F3EFE8;
border: 1px solid rgba(200,164,107,0.4);
padding: 9px 18px; background: transparent;
border-radius: 0;
```

---

## EYEBROW НАД ЗАГОЛОВКОМ

```html
<span class="eyebrow">Expertise. Strategy. Impact.</span>
<div class="eyebrow-line"></div>
```

```css
.eyebrow {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px; letter-spacing: 0.16em;
  color: #7D7974; text-transform: uppercase;
  display: block; margin-bottom: 10px;
}
.eyebrow-line {
  width: 32px; height: 1px;
  background: #C8A46B;
  margin-bottom: 22px;
}
```

---

## ПОДЗАГОЛОВОК

```html
<p class="sub">
  Launch an MVP educational product in <span class="acc">one day</span>.<br>
  Get real market demand before you spend months building a course.
</p>
```

```css
.sub { font-size: 14px; color: #B3ADA5; line-height: 1.65; max-width: 370px; }
.acc { color: #C8A46B; }
```

---

## CTA КНОПКА

```html
<a href="#register" class="btn">
  Register for the free webinar →
</a>
<p class="micro">No spam. One webinar. A practical system.</p>
```

```css
.btn {
  display: inline-flex; align-items: center; gap: 10px;
  background: linear-gradient(180deg, #D6B47A 0%, #C49D60 100%);
  color: #0A0A0B;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px; font-weight: 500;
  letter-spacing: 0.12em; text-transform: uppercase;
  padding: 15px 26px;
  border-radius: 18px;
  white-space: nowrap;
  text-decoration: none;
}
.btn:hover { background: linear-gradient(180deg, #E0BF88 0%, #D0A96E 100%); }

.micro {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9px; letter-spacing: 0.12em;
  color: #4A4642; text-transform: uppercase; margin-top: 12px;
}
```

---

## ROADMAP — правая колонка

```html
<span class="fw-label">The MVP Framework</span>
<div class="timeline">
  <div class="timeline-line"></div>

  <div class="timeline-step">
    <div class="dot"></div>
    <div class="card">
      <div class="card-left">
        <span class="step-num">01</span>
        <div>
          <p class="step-title">Idea</p>
          <p class="step-desc">Choose one problem people already ask you to solve.</p>
        </div>
      </div>
      <!-- SVG иконка лампочки, line-only, цвет #C8A46B, 17px -->
    </div>
  </div>
  <!-- 02 MVP / 03 Validate / 04 Decide — аналогично -->
</div>
```

```css
.fw-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px; letter-spacing: 0.18em;
  color: #C8A46B; text-transform: uppercase;
  display: block; margin-bottom: 22px;
}

.timeline { position: relative; display: flex; flex-direction: column; gap: 10px; }

.timeline-line {
  position: absolute; left: 12px; top: 16px; bottom: 16px;
  width: 1px; background: rgba(200,164,107,0.18);
}

.timeline-step { display: flex; align-items: flex-start; gap: 14px; }

.dot {
  width: 10px; height: 10px; border-radius: 50%;
  background: #C8A46B;
  box-shadow: 0 0 12px 4px rgba(229,200,142,0.45);
  flex-shrink: 0; margin-top: 18px; position: relative; z-index: 1;
}

.card {
  display: flex; align-items: flex-start; justify-content: space-between;
  background: linear-gradient(180deg, #141414 0%, #101010 100%);
  border: 1px solid rgba(200,164,107,0.28);
  border-radius: 24px;
  padding: 14px 18px; flex: 1; gap: 10px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.22);
}

.step-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px; font-weight: 500; color: #C8A46B;
  letter-spacing: 0.08em; flex-shrink: 0; padding-top: 2px;
}

.step-title {
  font-family: 'Inter Tight', sans-serif;
  font-size: 16px; font-weight: 700; color: #F3EFE8;
  text-transform: uppercase; letter-spacing: -0.02em; margin-bottom: 5px;
}

.step-desc {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px; color: #B3ADA5; line-height: 1.6; letter-spacing: 0.01em;
}

/* "Or kill the idea." — золотым */
.step-kill { color: #C8A46B; }
```

### Иконки в карточках
Тонкие SVG line icons. Без заливки. Цвет `#C8A46B`. Размер 17–18px.
```
01 IDEA     → лампочка (lightbulb)
02 MVP      → куб (box)
03 VALIDATE → график роста (trending-up)
04 DECIDE   → прицел (target/crosshair)
```

---

## TRUSTED BAR

Полная ширина. Два уровня по центру.

```html
<div class="trusted-bar">
  <span class="trusted-label">Trusted by experts & founders</span>
  <div class="trusted-logos">
    <span>Bossbabe</span>
    <span>Digital CEO</span>
    <span><em>inspire</em></span>
    <span>Studio</span>
    <span>coach·me</span>
  </div>
</div>
```

```css
.trusted-bar {
  border-top: 1px solid rgba(200,164,107,0.12);
  padding: 20px 32px 22px;
  display: flex; flex-direction: column;
  align-items: center; gap: 13px;
}

.trusted-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px; letter-spacing: 0.18em;
  color: #7D7974; text-transform: uppercase;
}

.trusted-logos { display: flex; gap: 30px; align-items: center; }

.trusted-logos span {
  font-family: 'Inter Tight', sans-serif;
  font-size: 11px; font-weight: 700;
  color: #4A4642; letter-spacing: 0.08em; text-transform: uppercase;
}

.trusted-logos em {
  font-family: Georgia, serif; font-style: italic;
  font-weight: 400; text-transform: none; letter-spacing: 0; font-size: 13px;
}
```

---

## ЧЕГО НЕЛЬЗЯ ДЕЛАТЬ

❌ Glassmorphism  
❌ Неон и яркие свечения  
❌ Синие, фиолетовые, кислотные акценты  
❌ Острые углы на карточках и кнопках  
❌ Чисто белый текст (#FFFFFF) — только тёплый #F3EFE8  
❌ Акцентный цвет большими плашками  
❌ Золотой цвет на словах VALIDATE и BEFORE  
❌ Стоковые фото, иллюстрации, декоративный мусор  
❌ Box-shadow тяжёлее чем `0 10px 40px rgba(0,0,0,0.22)`  

---

## ИТОГ

Hero должен ощущаться как: консалтинговая компания, founder-led framework, editorial design, authority.

**Слева — философия. Справа — метод.**
