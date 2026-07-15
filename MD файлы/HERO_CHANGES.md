# Инструкция для Claude Code: точечные правки Hero-секции
## Читай внимательно — менять ТОЛЬКО то, что написано ниже. Всё остальное оставить без изменений.

---

## ИЗМЕНЕНИЕ 1 — Eyebrow текст

Найди эту строку:
```html
<span class="hero-eyebrow">Expertise. Strategy. Impact.</span>
```

Замени на:
```html
<span class="hero-eyebrow">Ideas. Evidence. Decisions.</span>
```

---

## ИЗМЕНЕНИЕ 2 — Подзаголовок слева

Найди этот блок:
```html
<p class="hero-sub">
  Launch an MVP educational product in <span class="hero-acc">one day</span>.<br>
  Get real market demand before you spend months building a course.
</p>
```

Замени на ДВА отдельных параграфа:
```html
<p class="hero-sub">
  Free online workshop for experts who want to test real demand
  before building their next course.
</p>

<p class="hero-sub" style="margin-top: -8px;">
  A practical <span class="hero-acc">4-step framework</span> for validating real demand —
  before you spend months creating a course nobody wants.
</p>
```

---

## ИЗМЕНЕНИЕ 3 — Кнопка

Найди:
```html
<a href="#register" class="hero-btn">Register for the free webinar &nbsp;→</a>
```

Замени на:
```html
<a href="#register" class="hero-btn">Register for the free workshop &nbsp;→</a>
```

---

## ИЗМЕНЕНИЕ 4 — Microcopy под кнопкой

Найди:
```html
<p class="hero-micro">No spam.&nbsp; One webinar.&nbsp; A practical system.</p>
```

Замени на:
```html
<p class="hero-micro">No spam.&nbsp; One workshop.&nbsp; Founder-led.</p>
```

---

## ИЗМЕНЕНИЕ 5 — Заголовок правой колонки

Найди:
```html
<span class="fw-label">The MVP Framework</span>
```

Замени на:
```html
<span class="fw-label">The MVP Framework</span>
<h2 class="fw-headline">
  Launch an MVP educational<br>
  product in <span class="fw-headline-accent">24 hours.</span>
</h2>
```

И добавь в CSS (внутри тега `<style>`, в любое место после `.fw-label`):
```css
.fw-headline {
  font-family: 'Inter Tight', sans-serif;
  font-size: clamp(16px, 2.2vw, 22px);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.025em;
  color: var(--h-text);
  text-transform: uppercase;
  margin-bottom: 20px;
}
.fw-headline-accent {
  background: linear-gradient(135deg, #C8A46B 0%, #E2C080 45%, #B8924A 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

---

## ИЗМЕНЕНИЕ 6 — Trusted bar: сделать тише

Найди в CSS блок `.trusted-bar` и замени его на:
```css
.trusted-bar {
  border-top: 1px solid rgba(200,164,107,0.10);
  padding: 10px 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}
```

Найди в CSS `.trusted-label` и замени на:
```css
.trusted-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9px;
  letter-spacing: 0.14em;
  color: #3A3835;
  text-transform: uppercase;
  white-space: nowrap;
}
```

Найди в CSS `.trusted-logos span` и замени на:
```css
.trusted-logos span {
  font-family: 'Inter Tight', sans-serif;
  font-size: 10px;
  font-weight: 700;
  color: #3A3835;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
```

---

## ИЗМЕНЕНИЕ 7 — Добавить блок статистики основателя

Найди закрывающий тег секции hero:
```html
  </section><!-- /hero-wrap -->
```

Вставь ПЕРЕД ним (внутри секции, сразу после trusted-bar):
```html
    <!-- Founder stats -->
    <div class="founder-bar">
      <div class="founder-stat">
        <span class="fs-num">6</span>
        <span class="fs-label">Years building<br>ed-products</span>
      </div>
      <div class="founder-stat">
        <span class="fs-num">2</span>
        <span class="fs-label">Active online<br>schools</span>
      </div>
      <div class="founder-stat">
        <span class="fs-num">160+</span>
        <span class="fs-label">Team<br>members</span>
      </div>
    </div>
```

И добавь в CSS:
```css
.founder-bar {
  border-top: 1px solid rgba(200,164,107,0.18);
  background: rgba(17,17,18,0.6);
  padding: 40px 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
}

.founder-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 48px;
  border-right: 1px solid rgba(200,164,107,0.15);
}
.founder-stat:last-child {
  border-right: none;
}

.fs-num {
  font-family: 'Inter Tight', sans-serif;
  font-size: 48px;
  font-weight: 900;
  color: var(--h-accent);
  letter-spacing: -0.04em;
  line-height: 1;
  margin-bottom: 8px;
}

.fs-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--h-text3);
  text-transform: uppercase;
  text-align: center;
  line-height: 1.5;
}

@media (max-width: 600px) {
  .founder-stat { padding: 0 24px; }
  .fs-num { font-size: 36px; }
}
```

---

## ЧТО НЕ ТРОГАТЬ

- hero-glow (свечение снизу справа) — не трогать
- hero-arc (декоративные круги) — не трогать
- hero-h1 и классы h1-white / h1-gold — не трогать
- Все карточки timeline (tl-card, tl-dot, tl-icon) — не трогать
- Все секции ниже hero (stats-bar, stage, footer) — не трогать
- Весь JavaScript — не трогать
