// 20 запитань (8 клас, НУШ):
// 1-10. Кодування даних та переведення між системами числення
// 11-15. Архівування даних
// 16-20. Фейки та перевірка інформації

const bankQuestions = [
    {
        q: "Як називають процес перетворення повідомлення на форму, зручну для передавання, зберігання або опрацювання?",
        a: [
            "Кодування",
            "Архівування",
            "Форматування",
            "Копіювання"
        ],
        ok: 0,
        note: "Перетворення повідомлення у зручну для передавання, зберігання чи опрацювання форму називають кодуванням."
    },
    {
        q: "Які два символи використовують у двійковому кодуванні даних у комп'ютері?",
        a: [
            "0 і 1 (двійкові цифри — біти)",
            "1 і 2",
            "0 і 9",
            "А і Б"
        ],
        ok: 0,
        note: "У двійковому кодуванні використовуються два символи — 0 та 1."
    },
    {
        q: "Яке подання у двійковій системі числення має десяткове число 13₁₀?",
        a: [
            "1101₂",
            "1011₂",
            "1110₂",
            "1001₂"
        ],
        ok: 0,
        note: "13 = 8 + 4 + 0 + 1 = 1·2³ + 1·2² + 0·2¹ + 1·2⁰, тому у двійковій системі це 1101₂."
    },
    {
        q: "Яке число у десятковій системі числення відповідає двійковому коду 10110₂?",
        a: [
            "22₁₀",
            "18₁₀",
            "26₁₀",
            "14₁₀"
        ],
        ok: 0,
        note: "1·2⁴ + 0·2³ + 1·2² + 1·2¹ + 0·2⁰ = 16 + 0 + 4 + 2 + 0 = 22₁₀."
    },
    {
        q: "Яке десяткове число записане у двійковій системі як 11100₂?",
        a: [
            "28₁₀",
            "24₁₀",
            "30₁₀",
            "20₁₀"
        ],
        ok: 0,
        note: "1·2⁴ + 1·2³ + 1·2² + 0·2¹ + 0·2⁰ = 16 + 8 + 4 + 0 + 0 = 28₁₀."
    },
    {
        q: "Який двійковий код відповідає десятковому числу 10₁₀?",
        a: [
            "1010₂",
            "1100₂",
            "1001₂",
            "1110₂"
        ],
        ok: 0,
        note: "10 = 8 + 2 = 1·2³ + 0·2² + 1·2¹ + 0·2⁰, тобто 1010₂."
    },
    {
        q: "Яке десяткове число подане двійковим числом 11011₂?",
        a: [
            "27₁₀",
     
       "25₁₀",
            "29₁₀",
            "23₁₀"
        ],
        ok: 0,
        note: "1·2⁴ + 1·2³ + 0·2² + 1·2¹ + 1·2⁰ = 16 + 8 + 0 + 2 + 1 = 27₁₀."
    },
    {
        q: "Яке подання у двійковій системі числення має десяткове число 19₁₀?",
        a: [
            "10011₂",
            "10101₂",
            "11001₂",
            "10001₂"
        ],
        ok: 0,
        note: "19 = 16 + 2 + 1 = 1·2⁴ + 0·2³ + 0·2² + 1·2¹ + 1·2⁰, тобто 10011₂."
    },
    {
        q: "Яке десяткове число має найменшу кількість одиниць у своєму двійковому записі серед чисел 15₁₀, 16₁₀, 17₁₀ та 18₁₀?",
        a: [
            "16₁₀ (у двійковому записі 10000₂ — лише одна одиниця)",
            "15₁₀ (у двійковому записі 1111₂ — чотири одиниці)",
            "17₁₀ (у двійковому записі 10001₂ — дві одиниці)",
            "18₁₀ (у двійковому записі 10010₂ — дві одиниці)"
        ],
        ok: 0,
        note: "16₁₀ у двійковій системі — це 10000₂ (лише одна одиниця)."
    },
    {
        q: "Як пов'язані двійкове кодування та робота з інформацією в сучасному комп'ютері?",
        a: [
            "Усі типи даних (текст, зображення, звук, відео) подаються як послідовності 0 та 1 для зберігання й опрацювання",
            "Двійкове кодування використовується лише для текстових файлів",
            "Комп'ютер опрацьовує лише десяткові дроби без кодування",
            "Зображення і звук зберігаються без бітів у аналоговому вигляді"
        ],
        ok: 0,
        note: "У комп'ютері всі дані подаються у вигляді двійкових послідовностей (нулів та одиниць)."
    },
    {
        q: "Для чого насамперед застосовують архівування даних?",
        a: [
            "Для зменшення обсягу даних та об'єднання кількох файлів або папок в один пакет (архів)",
            "Для автоматичного перекладу текстів іноземними мовами",
            "Для збільшення розміру кожного файлу на диску",
            "Для прискорення роботи клавіатури"
        ],
        ok: 0,
        note: "Архівування дозволяє об'єднати файли й папки в один архів та за можливості зменшити їхній обсяг."
    },
    {
        q: "Яке з розширень файлів зазвичай позначає архів даних?",
        a: [
            ".zip (також поширені .rar, .7z)",
            ".txt",
            ".bmp",
            ".wav"
        ],
        ok: 0,
        note: "Поширеними форматами архівів є .zip, .rar та .7z."
    },
    {
        q: "У чому головна особливість стиснення даних без втрат?",
        a: [
            "Після розархівування файл повністю відновлюється без жодної втрати або зміни початкових даних",
            "Під час стиснення видаляється кожен третій символ тексту",
            "Працює лише з відеофайлами високої чіткості",
            "Після розпакування файл не можна відкрити"
        ],
        ok: 0,
        note: "Стиснення без втрат дозволяє точно відновити початкові дані після розпакування."
    },
    {
        q: "Який приклад ілюструє стиснення даних із втратами?",
        a: [
            "Збереження фотографії у форматі JPEG із вищим стисненням — розмір менший, але частина дрібних деталей втрачається",
            "Об'єднання п'яти текстових документів у .zip-архів",
            "Копіювання папки на флешку",
            "Створення текстового файлу у Блокноті"
        ],
        ok: 0,
        note: "JPEG при сильнішому стисненні зменшує файл, але частково втрачає дрібні деталі зображення."
    },
    {
        q: "Навіщо створюють резервні копії важливих даних, зокрема у вигляді архівів?",
        a: [
            "Щоб відновити інформацію у разі випадкового видалення, пошкодження носія або збою",
            "Щоб звільнити оперативну пам'ять під час гри",
            "Щоб заблокувати доступ до файлу для власника",
            "Щоб змінити розширення усіх програм"
        ],
        ok: 0,
        note: "Резервні копії рятують дані при випадковому видаленні, збоях чи пошкодженні носія."
    },
    {
        q: "Що таке фейк в інформаційному просторі?",
        a: [
            "Недостовірна або навмисно викривлена інформація, подана під виглядом правдивої",
            "Офіційна довідка з печаткою",
            "Звичайна папка з документами",
            "Архівний файл у форматі .7z"
        ],
        ok: 0,
        note: "Фейк — це неправдива або викривлена інформація, яку видають за достовірну."
    },
    {
        q: "Яка ознака найчастіше притаманна маніпулятивному заголовку в інтернеті?",
        a: [
            "Надмірна емоційність, клікбейт і сенсаційність без опори на перевірені факти",
            "Точна дата та нейтральний виклад події",
            "Посилання на офіційне першоджерело",
            "Відсутність будь-яких емоцій і гучних слів"
        ],
        ok: 0,
        note: "Маніпулятивні заголовки часто тиснуть на емоції та використовують клікбейт."
    },
    {
        q: "Який крок є найефективнішим під час перевірки сумнівної новини перед її поширенням?",
        a: [
            "Звірити повідомлення з кількома надійними першоджерелами або офіційними сайтами",
            "Одразу переслати в усі чати для обговорення",
            "Повірити лише кільком лайкам під дописом",
            "Змінити заголовок новини самостійно"
        ],
        ok: 0,
        note: "Надійну перевірку починають зі звіряння фактів за кількома авторитетними першоджерелами."
    },
    {
        q: "Чому небезпечно виривати цитату або фотографію з контексту?",
        a: [
            "Через це може змінитися справжній зміст події та сформуватися хибний висновок у читачів",
            "Через це фотографія втрачає колір на екрані",
            "Через це цитата автоматично видаляється з пошуку",
            "Через це файл стає архівом"
        ],
        ok: 0,
        note: "Без контексту навіть справжнє фото чи цитата можуть вводити в оману щодо суті події."
    },
    {
        q: "Що варто перевірити насамперед на сайті, який публікує сенсаційну інформацію?",
        a: [
            "Надійність і репутацію самого сайту, наявність авторів, дати та посилань на джерела",
            "Лише яскравість банерів і кількість спливаючих вікон",
            "Лише розмір шрифту в заголовку",
            "Чи є на сайті музика"
        ],
        ok: 0,
        note: "Спершу оцінюють репутацію ресурсу, дату публікації, авторство та підтвердження з інших джерел."
    }
];

const screenStart = document.getElementById("screen-start");
const screenQuiz = document.getElementById("screen-quiz");
const screenResult = document.getElementById("screen-result");

const btnStartTest = document.getElementById("btn-start-test");
const btnNext = document.getElementById("btn-next");
const btnRestart = document.getElementById("btn-restart");
const btnHome = document.getElementById("btn-home");
const btnBackHome = document.getElementById("btn-back-home");
const logoLink = document.getElementById("logo-link");

const questionCounter = document.getElementById("question-counter");
const scoreLive = document.getElementById("score-live");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const feedbackBox = document.getElementById("feedback-box");
const resultSummary = document.getElementById("result-summary");
const resultMessage = document.getElementById("result-message");
const festiveBg = document.getElementById("festive-bg");

let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;

// При оновленні сторінки завжди повертаємо на головну
currentIndex = 0;
score = 0;
answered = false;
if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
}
screenStart.classList.add("active");
screenQuiz.classList.remove("active");
screenResult.classList.remove("active");

// Генерація сніжинок та ялинок на фоні
const symbols = ["❄️", "❅", "❆", "🎄", "✨"];
for (let i = 0; i < 28; i++) {
    const item = document.createElement("span");
    item.className = "snowflake";
    item.textContent = symbols[i % symbols.length];
    item.style.left = ((i * 37) % 100) + "%";
    item.style.fontSize = (14 + ((i * 7) % 18)) + "px";
    item.style.opacity = (0.45 + ((i % 6) * 0.09)).toFixed(2);
    item.style.animationDuration = (7 + (i % 9)) + "s";
    item.style.animationDelay = ((i * 0.7) % 6) + "s";
    festiveBg.appendChild(item);
}

btnStartTest.addEventListener("click", () => {
    // Копіюємо та перемішуємо питання перед кожним запуском тесту
    activeQuestions = [];
    for (let i = 0; i < bankQuestions.length; i++) {
        activeQuestions.push(bankQuestions[i]);
    }
    for (let i = activeQuestions.length - 1; i > 0; i--) {
        const randIdx = Math.floor(Math.random() * (i + 1));
        const temp = activeQuestions[i];
        activeQuestions[i] = activeQuestions[randIdx];
        activeQuestions[randIdx] = temp;
    }

    currentIndex = 0;
    score = 0;
    answered = false;
    scoreLive.textContent = "Балів: 0";
    screenStart.classList.remove("active");
    screenResult.classList.remove("active");
    screenQuiz.classList.add("active");

    const item = activeQuestions[currentIndex];
    questionCounter.textContent = "Питання " + (currentIndex + 1) + " з " + activeQuestions.length;
    progressFill.style.width = ((currentIndex / activeQuestions.length) * 100) + "%";
    questionText.textContent = item.q;
    optionsList.innerHTML = "";
    feedbackBox.classList.add("hidden");
    feedbackBox.textContent = "";
    btnNext.disabled = true;
    btnNext.textContent = currentIndex === activeQuestions.length - 1 ? "Завершити тест 🎄" : "Наступне питання →";

    for (let i = 0; i < item.a.length; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = item.a[i];
        btn.dataset.idx = String(i);
        optionsList.appendChild(btn);
    }
});

optionsList.addEventListener("click", (event) => {
    const clicked = event.target.closest(".option-btn");
    if (!clicked || answered) return;

    answered = true;
    const selectedIdx = Number(clicked.dataset.idx);
    const currentItem = activeQuestions[currentIndex];
    const buttons = optionsList.querySelectorAll(".option-btn");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
        if (i === currentItem.ok) {
            buttons[i].classList.add("correct");
        }
    }

    if (selectedIdx === currentItem.ok) {
        score = score + 1;
        scoreLive.textContent = "Балів: " + score;
        feedbackBox.textContent = "✨ Правильно! " + currentItem.note;
    } else {
        clicked.classList.add("wrong");
        feedbackBox.textContent = "❄️ Не зовсім. " + currentItem.note;
    }

    feedbackBox.classList.remove("hidden");
    btnNext.disabled = false;
});

btnNext.addEventListener("click", () => {
    if (currentIndex < activeQuestions.length - 1) {
        currentIndex = currentIndex + 1;
        answered = false;
        const item = activeQuestions[currentIndex];
        questionCounter.textContent = "Питання " + (currentIndex + 1) + " з " + activeQuestions.length;
        progressFill.style.width = ((currentIndex / activeQuestions.length) * 100) + "%";
        questionText.textContent = item.q;
        optionsList.innerHTML = "";
        feedbackBox.classList.add("hidden");
        feedbackBox.textContent = "";
        btnNext.disabled = true;
        btnNext.textContent = currentIndex === activeQuestions.length - 1 ? "Завершити тест 🎄" : "Наступне питання →";

        for (let i = 0; i < item.a.length; i++) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option-btn";
            btn.textContent = item.a[i];
            btn.dataset.idx = String(i);
            optionsList.appendChild(btn);
        }
    } else {
        progressFill.style.width = "100%";
        screenQuiz.classList.remove("active");
        screenResult.classList.add("active");
        resultSummary.textContent = "Ваш результат: " + score + " з " + activeQuestions.length;

        if (score >= 18) {
            resultMessage.textContent = "Суперрезультат! Ви чудово опанували кодування, архіви та перевірку інформації! 🎄🏆";
        } else if (score >= 12) {
            resultMessage.textContent = "Гарний результат! З Новим роком та Різдвом! ❄️✨";
        } else {
            resultMessage.textContent = "Гарна спроба! Спробуйте пройти тест ще раз, щоб закріпити матеріал. 🎄";
        }
    }
});

btnRestart.addEventListener("click", () => {
    btnStartTest.click();
});

btnHome.addEventListener("click", () => {
    currentIndex = 0;
    score = 0;
    answered = false;
    screenQuiz.classList.remove("active");
    screenResult.classList.remove("active");
    screenStart.classList.add("active");
});

btnBackHome.addEventListener("click", () => {
    btnHome.click();
});

logoLink.addEventListener("click", (event) => {
    event.preventDefault();
    btnHome.click();
});
