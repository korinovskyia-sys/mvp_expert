# MVP Expert — Technical brief for Claude Code
## Правки к текущему `index.html` (текущая версия сайта уже содержит Hero, Block 02, Block 03, Block 04 Workshop Agenda)

---

## 0. КОНТЕКСТ / ВАЖНО ПРО НУМЕРАЦИЮ СЕКЦИЙ

В текущем HTML уже есть конфликт нумерации:

- `<section class="s04" id="workshop-agenda">` — это НОВЫЙ Block 04 (Workshop Agenda), уже готов, не трогаем.
- НО ниже по файлу есть ещё один блок с `<span class="s-num">04</span>` — это старая секция **«Автор» (id="author")**. Она использует старую (добебинарную/brandbook) дизайн-систему — `.stage`, `.stage-head`, `.eyebrow`, `var(--ff-display)` (Cormorant Garamond) и `var(--ff-body)` (DM Sans).
- Также есть ДВЕ секции с `<span class="s-num">06</span>`: `id="register"` и `id="for-who"`. Это тоже конфликт, который нужно поправить.

**Задача по нумерации:** пересчитать `s-num` по факту следования секций сверху вниз, после того как применишь все правки ниже. Правильный порядок секций (сверху вниз) после всех изменений:

1. Hero (без номера)
2. `id="knowledge"` — Block 02 (Knowledge is an Asset)
3. `id="proof"` — Block 03 (Real Business. Real Numbers.)
4. `id="workshop-agenda"` — Block 04 (Workshop Agenda) — уже промаркирован `04 — Workshop Agenda`, не трогать
5. `id="author"` → присвоить номер **05**
6. `id="bonus"` → присвоить номер **06**
7. `id="register"` → присвоить номер **07**
8. `id="for-who"` → присвоить номер **08**
9. `id="faq"` → номер остаётся `—` (как сейчас, без цифры)

Обнови `<span class="s-num">` во всех этих секциях под новую нумерацию.

---

## 1. Убрать блок статистики "6 шагов / 1 вечер / 0 ₽"

**Что удалить:** весь блок `<div class="stats-bar"> ... </div>` целиком (три карточки: "6 шагов системы", "1 вечер от идеи до первых данных", "0 ₽ стоимость участия"), расположенный между секцией `id="proof"` (Block 03) и секцией `id="workshop-agenda"` (Block 04).

**Причина:** блок дублирует и обесценивает Workshop Agenda (Block 04), больше не нужен.

**Действие:**
- Удалить `<div class="stats-bar">...</div>` из разметки полностью.
- Удалить соответствующие CSS-классы `.stats-bar`, `.stats-row`, `.stat`, `.stat-n`, `.stat-l`, если они больше нигде не используются на странице.
- Проверить, что отступы между Block 03 и Block 04 (Workshop Agenda) остаются визуально корректными после удаления (не должно быть "дыры" или, наоборот, слипания блоков).

---

## 2. Секция "Автор" (`id="author"`) — перевод на английский + рестайлинг под основную дизайн-систему

Текущее содержимое на русском, использует старые стили (`.stage`, `.eyebrow`, serif-шрифт Cormorant Garamond).

**Задача:**
1. Перевести весь текст на английский язык, сохраняя смысл и тон (founder-led / playing coach позиционирование):
   - Eyebrow: "Автор" → `Founder`
   - Заголовок: "Я не теоретик. Я играющий тренер." → `I'm not a theorist. I'm a playing coach.`
   - Основной текст (3 абзаца про 6 лет, действующие школы, 160+ команда, методология проверена на практике) — перевести с сохранением смысла.
   - Подпись "— [AUTHOR_NAME]" оставить как плейсхолдер.
   - Статы внизу: "6 лет в образовательных продуктах" → `6 years building ed-products`; "160+ человек в команде" → `160+ team members`; "2 действующие онлайн-школы" → `2 active online schools`.
2. Полностью переписать вёрстку/CSS-классы этой секции под дизайн-систему `--h-*` (та же, что используется в Hero, Block 02, Block 03, Block 04):
   - Фон: `var(--h-bg)` / `#0A0A0B`, разделители `var(--h-divider-s)`.
   - Заголовки: `'Inter Tight', sans-serif`, `font-weight: 900`, `text-transform: uppercase`, `letter-spacing: -0.03em` (как `.s04-title` / `.hero-h1`).
   - Акцентное слово в заголовке ("playing coach.") — золотой градиент `linear-gradient(135deg, #C8A46B 0%, #E2C080 45%, #B8924A 100%)` через `background-clip: text` (как `.h1-gold` / `.s04-title-gold`).
   - Основной текст: `'Inter', sans-serif`, цвет `#C9C5BA` / `var(--h-text2)`.
   - Eyebrow-лейбл: `'JetBrains Mono', monospace`, размер 10-11px, `letter-spacing: 0.16em`, `text-transform: uppercase`, цвет `var(--h-accent)`.
   - Карточка с фото автора и статы — оформить как карточки-плашки в стиле `.tl-card` / `.s02-proof-card` (`border-radius: 24px` или `14px`, `background: linear-gradient(180deg, #141414 0%, #101010 100%)`, `border: 1px solid var(--h-border)`, `box-shadow: 0 10px 40px rgba(0,0,0,0.22)`).
   - Числа в статах (6 years / 160+ / 2) — `'JetBrains Mono', monospace`, `font-weight: 700`, золотой цвет `#E4C48B`, крупный размер (по образцу `.s02-stat-num` или `.fs-num`).
   - НЕ использовать старые классы `.stage`, `.stage-head`, `.eyebrow`, `.author-*`, `var(--ff-display)`, `var(--ff-body)` — либо оставить их в CSS нетронутыми (для других секций, если используются), либо создать новые классы с префиксом `.s05-*`, аналогично `.s02-*` / `.s03-*` / `.s04-*`.
3. Присвоить секции класс/структуру нового номера (см. п.0): `s-num` = `05`, `s-tag` = `Founder`.

---

## 3. Секция "Бонус" (`id="bonus"`, PDF-гайд) — перевод на английский + рестайлинг

**Задача:**
1. Перевести на английский:
   - Eyebrow: "Бонус за регистрацию" → `Registration Bonus`
   - Подзаголовок: "Получаете сразу после регистрации" → `Get it right after you register`
   - Заголовок: "PDF-гайд в подарок" → `Free PDF Guide`
   - Текст: "Одна конкретная схема. Читается за 15 минут. Применяется в тот же день." → `One concrete framework. A 15-minute read. Usable the same day.`
   - Бейдж: "PDF" оставить как есть.
   - Заголовок гайда: «Как проверить спрос на свой курс до того, как его записать» → `"How to validate demand for your course before you build it"`
   - Описание: "Пошаговый чеклист для проверки идеи образовательного продукта. Приходит на email сразу после подтверждения регистрации." → `A step-by-step checklist to validate your product idea. Delivered to your inbox right after you confirm your registration.`
2. Рестайлинг под `--h-*` дизайн-систему, аналогично п.2:
   - Карточка бонуса (`.bonus-card`) — привести к стилю `.s02-card-em` / `.tl-card` (`border-radius: 24px`, тёмный градиентный фон, золотая рамка/акцент, `box-shadow`).
   - Бейдж "PDF" — в стиле `.fw-lbl` / `.tl-num` (JetBrains Mono, золото, uppercase, letter-spacing).
   - Заголовки — Inter Tight 900, uppercase, letter-spacing -0.02/-0.03em.
   - Основной текст — Inter, `#C9C5BA`.
   - Создать классы с префиксом `.s06-*` (или согласно новой нумерации из п.0) вместо `.bonus-*`.
3. Присвоить `s-num` = `06`, `s-tag` = `Registration Bonus`.

---

## 4. Секция "Регистрация" (`id="register"`) — перевод карточки "Не мнение друзей / первые настоящие данные" + рестайлинг

Переводим и рестайлим ТОЛЬКО текстовый блок и обёртку этой секции (форму регистрации не трогаем структурно, но шрифты/стили тоже привести в соответствие).

**Задача:**
1. Перевести на английский:
   - Eyebrow: "Один вечер. Реальный ответ рынка." → `One evening. A real answer from the market.`
   - Заголовок: "Не мнение друзей. Первые настоящие данные." → `Not your friends' opinions. Your first real data.`
   - Текст: "Зарегистрируйтесь и узнайте, стоит ли создавать ваш образовательный продукт — до того, как потратите на него месяцы." → `Register and find out whether your educational product is worth building — before you spend months creating it.`
   - Внутри `reg-box`:
     - `[WEBINAR_DATE] · [WEBINAR_PLATFORM]` оставить плейсхолдером.
     - "Бесплатно. Без продаж. Конкретная рабочая система." → `Free. No sales pitch. A concrete, working system.`
     - Кнопка "Зарегистрироваться на вебинар" → `Register for the workshop`
     - `form-note`: "Без спама · Один вебинар · Можно отписаться в любой момент" → `No spam · One workshop · Unsubscribe anytime`
     - `form-ok`: "Вы зарегистрированы." → `You're registered.`; текст ниже → `Workshop details and your bonus PDF are on their way to your inbox. Check Promotions or Spam just in case.`
   - Везде далее по тексту заменить "вебинар" на **"workshop"** (в соответствии с уже принятым решением по всему сайту).
2. Рестайлинг заголовка и вводного текста секции под `--h-*` систему (Inter Tight 900 uppercase для h2, JetBrains Mono для eyebrow, золотой акцент на слове "real data" через градиент-текст).
3. `.reg-box` (карточка формы) — привести к тёмной карточной стилистике (`border-radius: 24px`, `background: linear-gradient(180deg, #141414 0%, #101010 100%)`, `border: 1px solid var(--h-border)`), инпуты и кнопку — сохранить функциональность, но визуально подвести под hero-btn / fg стиль остального сайта (золотая kнопка-градиент, как `.hero-btn`).
4. Присвоить `s-num` = `07`, `s-tag` = `Registration`.

---

## 5. Секция "Для кого" (`id="for-who"`, фильтр аудитории) — БЕЗ ИЗМЕНЕНИЙ

Оставляем как есть: контент, язык (русский) и стили пока не трогаем. Единственная правка — обновить `s-num` на `08` согласно новой сквозной нумерации из п.0.

---

## 6. FAQ-секция (`id="faq"`) — только смена шрифтов/стилистики, БЕЗ перевода

Контент оставляем на русском языке, как есть. Меняем только визуальный стиль под `--h-*` дизайн-систему:

- Заголовок "Если у вас есть вопросы" — `'Inter Tight', sans-serif`, `font-weight: 900`, uppercase, letter-spacing -0.03em (вместо текущего serif `var(--ff-display)`).
- Вопросы (`.faq-q`) — `'Inter Tight', sans-serif` или `'Inter', sans-serif`, `font-weight: 700`, цвет `var(--h-text)`.
- Ответы (`.faq-ans`) — `'Inter', sans-serif`, цвет `var(--h-text2)` (`#B3ADA5` / `#C9C5BA`).
- Плюс-иконка раскрытия (`.faq-ico`) — золотой акцент `var(--h-accent)`, шрифт `'JetBrains Mono', monospace`.
- Разделительные линии (`.faq-item`, border-top/bottom) — использовать `var(--h-divider)` вместо `var(--border)`.
- `s-tag` "Частые вопросы" — можно оставить на русском (или перевести на `FAQ`, если это будет решено отдельно — пока не переводим).
- `s-num` остаётся `—` (без цифры), но шрифт метки — `'JetBrains Mono', monospace`, как в остальных секциях.

---

## 7. Общие требования

- Не трогать: Hero, Block 02 (`id="knowledge"`), Block 03 (`id="proof"`), Block 04 Workshop Agenda (`id="workshop-agenda"`), секцию "Для кого" (контент), Footer.
- Все новые/переписанные классы — использовать переменные `--h-bg`, `--h-text`, `--h-text2`, `--h-text3`, `--h-accent`, `--h-border`, `--h-divider`, `--h-divider-s` (уже объявлены в `:root`).
- Шрифты по всей странице после правок должны быть только: `'Inter Tight'` (заголовки), `'Inter'` (основной текст), `'JetBrains Mono'` (лейблы/метки/цифры/кнопки). Полностью убрать использование `'Cormorant Garamond'` и `'DM Sans'` в затронутых секциях (пп. 2, 3, 4, 6). Секцию "Для кого" (п.5) — не трогать, старые шрифты там могут временно остаться.
- После всех правок — вывести итоговый список секций сверху вниз с их `id` и присвоенными `s-num` для проверки на моей стороне.
- Работать инкрементально (`str_replace`/точечные правки в существующем `index.html`), не переписывать файл с нуля.
