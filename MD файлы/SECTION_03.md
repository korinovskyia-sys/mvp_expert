# SECTION 03 — Real Business. Real Numbers.

## Reference files
- `block03_v3.html` — визуальный эталон, pixel-accurate. Использовать как главный референс.
- `DESIGN_SYSTEM.md` — глобальные токены

---

## Позиция на странице
Вставить после секции 02 (Knowledge is an Asset), перед секцией 04 (Workshop Agenda).
HTML-атрибут: `id="proof"`

---

## Дизайн-токены

| Токен | Значение |
|---|---|
| Фон секции | `#0A0A0B` |
| Текст основной | `#F3EFE8` |
| Текст вторичный | `#888` |
| Золото | `#C8A46B` |
| Карточка фон | `#141416` |
| Карточка граница | `#2A2A2E` |
| CTA бар фон | `#141416` |
| CTA кнопка | `#C8A46B` / текст `#0A0A0B` |
| Шрифт заголовок | Inter Tight 900 |
| Шрифт тело | Inter 400 |
| Border-radius карточек | 14px |
| Border-radius CTA | 16px |

---

## Структура блока

```
SECTION.s03  id="proof"
├── eyebrow          "03 — Real Business. Real Numbers."
│                    [#C8A46B, JetBrains Mono, 11px, uppercase, letter-spacing 0.14em]
│
├── .s03-grid        display: grid, grid-template-columns: 1fr 340px, gap: 56px
│   │
│   ├── ЛЕВАЯ КОЛОНКА (dashboard + what's inside)
│   │   ├── browser frame  [светлая тема внутри, border #2A2A2E, radius 14px]
│   │   │   ├── chrome bar  macOS dots (красный/жёлтый/зелёный) + URL bar
│   │   │   └── dashboard   СВЕТЛАЯ ТЕМА (#F0F2F5 фон, белые карточки)
│   │   │       ├── topbar: VISUAL360 | Dashboard CEO | ●LIVE | Jan 1–Dec 31 2025 | nav | date
│   │   │       ├── FINANCE (5 карточек)
│   │   │       │   Revenue $9 434 615 (+191% vs 2024)
│   │   │       │   Balance $850 518
│   │   │       │   Expenses $3 377 796 (Details →)
│   │   │       │   ROS 14.2% (-27.5pp vs 2024)
│   │   │       │   FCF (Net Profit) $1 342 043 (+141.9% vs 2024)
│   │   │       ├── FUNNEL (3 карточки)
│   │   │       │   Leads 1 198 225 | Buyers ≈20 250 | Completion Rate 36.3%
│   │   │       ├── MARKETING (3 карточки)
│   │   │       │   CPL $7 | CPO $204 | Avg. Order Value $466
│   │   │       └── UNIT ECONOMICS (3 карточки)
│   │   │           CAC $212 [жёлтая] | New Clients 2 786 | LTV/CAC 2.2:1 [жёлтая]
│   │   │
│   │   └── .s03-access  "What's inside" — 6 иконок в 2 строки по 3
│   │       Иконки: 46px, bg #141416, border #2A2A2E, цвет #C8A46B
│   │       Текст названия: 12px, #F3EFE8
│   │       Описание: 11px, #555
│   │       [Real-Time Dashboards | CRM & Sales Pipeline | Financial Reports]
│   │       [Marketing Performance | Support & Ops | Templates & SOPs]
│   │
│   └── ПРАВАЯ КОЛОНКА (текст)
│       ├── H2    "You're getting access to the operating system behind a
│       │          multimillion-dollar education company."
│       │          → "multimillion-dollar education company." в цвете #C8A46B
│       │          Inter Tight 900, ~30px, #F3EFE8
│       ├── body  "Not a framework. Not slides.
│       │          The actual dashboards, funnels, financials,
│       │          and decisions — running live, right now."
│       │          Inter 400, 15px, #888
│       └── proof card  [bg #141416, border #2A2A2E, radius 14px]
│           Иконка замка [42px, bg #1E1E28, цвет #C8A46B]
│           Title: "Full access inside MVP Kit" [#F3EFE8, 14px, 600]
│           Sub: "Dashboards, CRM, funnels and financials — open." [#777, 13px]
│
└── .s03-cta  [bg #141416, border #2A2A2E, radius 16px, full width]
    ├── Title: "You don't get a course. You get a company inside."
    │          [Inter Tight 900, 18px, #F3EFE8]
    ├── Sub:   "We open our operating system so you learn from reality, not theory."
    │          [13px, #555]
    └── Кнопка: "Get Access to the Workshop →"
               [bg #C8A46B, color #0A0A0B, Inter Tight 700, radius 10px]
```

---

## Адаптив

| Брейкпоинт | Поведение |
|---|---|
| `≤1024px` | grid → 1 колонка; текст идёт **первым** (order: -1), затем дашборд; иконки 3 в ряд |
| `≤600px` | padding 48px 16px; карточки дашборда **1 в ряд**; иконки 2 в ряд 58px; nav/date в топбаре скрыты; CTA кнопка на всю ширину |

---

## Данные дашборда

| Секция | Метрика | Значение | Дельта |
|---|---|---|---|
| Finance | Revenue | $9 434 615 | ↑ +191.0% vs 2024 |
| Finance | Balance | $850 518 | — |
| Finance | Expenses | $3 377 796 | Details → |
| Finance | ROS | 14.2% | ↓ –27.5 pp vs 2024 |
| Finance | FCF (Net Profit) | $1 342 043 | ↑ +141.9% vs 2024 |
| Funnel | Leads (total) | 1 198 225 | Revenue ÷ CV 1.69% |
| Funnel | Buyers | ≈ 20 250 | Avg. check $466 |
| Funnel | Completion Rate | 36.3% | Target: 38.8% |
| Marketing | CPL | $7 | — |
| Marketing | CPO | $204 | — |
| Marketing | Avg. Order Value | $466 | Target: $477 |
| Unit Econ | CAC | $212 | жёлтая карточка |
| Unit Econ | New Clients | 2 786 | — |
| Unit Econ | LTV / CAC | 2.2 : 1 | жёлтая карточка |

---

## Важные примечания

1. **Дашборд внутри фрейма всегда светлый** — `#F0F2F5` фон, белые карточки. Тёмную тему внутрь не применять.
2. **Жёлтые карточки** (CAC, LTV/CAC): bg `#FFFDE7`, border `#F5E27A` — оставить как есть.
3. **Все SVG иконки инлайновые** — без внешних библиотек.
4. **Секция id="proof"** — для навигационного якоря.
5. **Слово "course"** не появляется в H2 и body — только в CTA баре.

