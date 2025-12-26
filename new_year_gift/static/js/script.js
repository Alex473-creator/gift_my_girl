document.addEventListener('DOMContentLoaded', function() {
    const compliments = [
        "Ты самая красивая девушка на свете",
        "Твоя улыбка освещает мою жизнь",
        "Ты невероятно умная",
        "Твое чувство юмора делает меня счастливым",
        "Ты самая добрая душа, которую я знаю",
        "Твои глаза как две звезды",
        "Ты вдохновляешь меня становиться лучше",
        "Рядом с тобой я чувствую себя собой",
        "Ты мой лучший друг",
        "Твоя поддержка значит для меня всё",
        "Ты создаешь уют одним своим присутствием",
        "Твоя забота согревает мое сердце",
        "Ты понимаешь меня без слов",
        "Твой смех — моя любимая мелодия",
        "Ты невероятно талантливая",
        "Твоя мудрость поражает меня",
        "Ты самая сексуальная женщина",
        "Твоя нежность исцеляет мою душу",
        "Ты мое самое большое счастье",
        "Твоя любовь делает меня сильнее",
        "Ты прекрасна внутри и снаружи",
        "Твое терпение достойно восхищения",
        "Ты умеешь слушать и слышать",
        "Твои руки самые нежные на свете",
        "Ты мое вдохновение",
        "Твой голос как музыка для моих ушей",
        "Ты создаешь магию вокруг себя",
        "Твое сердце безгранично в своей доброте",
        "Ты умеешь поднять настроение одним взглядом",
        "Твоя уверенность завораживает",
        "Ты мой лучик солнца в пасмурный день",
        "С тобой я забываю о всех проблемах",
        "Ты делаешь мир лучше просто тем, что в нем есть",
        "Твое присутствие делает любой день особенным",
        "Ты самая заботливая девушка",
        "Твоя искренность покоряет сердца",
        "Ты умеешь находить красоту в простых вещах",
        "Твое сердце полно любви и света",
        "Ты моя самая большая удача в жизни",
        "С тобой я чувствую, что могу всё",
        "Ты делаешь меня лучше каждый день",
        "Твоя энергия заразительна",
        "Ты умеешь поддержать в трудную минуту",
        "Твое отношение к жизни восхищает",
        "Ты самая надежная опора",
        "Твоя улыбка лечит мою душу",
        "Ты умеешь сделать обычный день праздником",
        "Твое упорство вдохновляет",
        "Ты самая честная и открытая",
        "Твои мечты стали и моими мечтами",
        "Ты умеешь прощать и понимать",
        "Твое тепло согревает даже в холод",
        "Ты самая романтичная натура",
        "Твоя фантазия безгранична",
        "Ты умеешь удивлять и радовать",
        "Твое обаяние неотразимо",
        "Ты самая стильная и модная",
        "Твой вкус безупречен",
        "Ты умеешь создать атмосферу уюта",
        "Твое внимание к деталям впечатляет",
        "Ты самая грациозная и изящная",
        "Твоя походка завораживает",
        "Ты умеешь выслушать и понять",
        "Твое сострадание безгранично",
        "Ты самая оптимистичная и позитивная",
        "Твоя вера в лучшее укрепляет",
        "Ты умеешь находить выход из любой ситуации",
        "Твое спокойствие умиротворяет",
        "Ты самая страстная и эмоциональная",
        "Твоя чувственность пленяет",
        "Ты умеешь любить всем сердцем",
        "Твоя преданность не знает границ",
        "Ты самая верная и надежная",
        "Твое постоянство успокаивает",
        "Ты умеешь адаптироваться к любым обстоятельствам",
        "Твоя гибкость ума восхищает",
        "Ты самая креативная и творческая",
        "Твое воображение рисует чудеса",
        "Ты умеешь видеть прекрасное вокруг",
        "Твоя наблюдательность уникальна",
        "Ты самая проницательная и мудрая",
        "Твоя интуиция никогда не подводит",
        "Ты умеешь предугадывать желания",
        "Твоя чуткость трогает до глубины души",
        "Ты самая нежная и ласковая",
        "Твои прикосновения волшебны",
        "Ты умеешь заботиться так, как никто другой",
        "Твое материнское начало восхищает",
        "Ты самая хозяйственная и умелая",
        "Твои руки творят чудеса",
        "Ты умеешь создавать красоту",
        "Твое кулинарное искусство бесподобно",
        "Ты самая загадочная и таинственная",
        "Твоя глубина непостижима",
        "Ты умеешь удивлять снова и снова",
        "Твоя многогранность восхищает",
        "Ты самая разносторонняя и интересная",
        "Твои увлечения вдохновляют",
        "Ты умеешь увлекать за собой",
        "Твоя харизма притягивает"
    ];

    const complimentsContainer = document.getElementById('compliments-container');
    const loadButton = document.getElementById('load-compliments');
    const complimentBtn = document.getElementById('compliment-btn');
    const counter = document.getElementById('compliment-counter');
    const progress = document.getElementById('compliment-progress');
    const popup = document.getElementById('popup-message');
    const popupText = document.getElementById('popup-text');
    const closePopup = document.querySelector('.close-popup');

    let displayedCompliments = 0;
    const complimentsPerLoad = 20;
    let totalComplimentsShown = 0;

    function displayCompliments(count) {
        for (let i = displayedCompliments; i < displayedCompliments + count && i < compliments.length; i++) {
            const complimentCard = document.createElement('div');
            complimentCard.className = 'compliment-card';
            complimentCard.innerHTML = `<i class="fas fa-heart" style="color: #ff6b9d; margin-right: 10px;"></i>${compliments[i]}`;
            complimentCard.addEventListener('click', () => showPopup(compliments[i]));
            complimentsContainer.appendChild(complimentCard);
            totalComplimentsShown++;
        }
        displayedCompliments += count;
        updateCounter();
        if (displayedCompliments >= compliments.length) {
            loadButton.style.display = 'none';
            loadButton.textContent = 'Все комплименты показаны! 💖';
        }
    }

    function updateCounter() {
        counter.textContent = `${totalComplimentsShown} / ${compliments.length}`;
        progress.style.width = `${(totalComplimentsShown / compliments.length) * 100}%`;
    }

    function showPopup(text) {
        popupText.textContent = text;
        popup.style.display = 'flex';
    }

    function showRandomCompliment() {
        const randomIndex = Math.floor(Math.random() * compliments.length);
        showPopup(compliments[randomIndex]);
        if (totalComplimentsShown < compliments.length) {
            totalComplimentsShown++;
            updateCounter();
        }
    }

    function createSnow() {
        const snowContainer = document.getElementById('snow');
        for (let i = 0; i < 100; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.innerHTML = '❄';
            snowflake.style.position = 'absolute';
            snowflake.style.left = Math.random() * 100 + 'vw';
            snowflake.style.top = '-20px';
            snowflake.style.fontSize = Math.random() * 15 + 10 + 'px';
            snowflake.style.opacity = Math.random() * 0.5 + 0.3;
            snowflake.style.animation = `fall ${Math.random() * 5 + 3}s linear infinite`;
            snowflake.style.animationDelay = Math.random() * 5 + 's';
            snowflake.style.color = '#ffffff';
            snowflake.style.zIndex = '1';
            snowflake.style.pointerEvents = 'none';
            snowContainer.appendChild(snowflake);
        }
        if (!document.querySelector('#snowAnimation')) {
            const style = document.createElement('style');
            style.id = 'snowAnimation';
            style.textContent = `@keyframes fall {0%{transform:translateY(-20px) rotate(0deg);opacity:0;}10%{opacity:1;}90%{opacity:1;}100%{transform:translateY(100vh) rotate(360deg);opacity:0;}}`;
            document.head.appendChild(style);
        }
    }

    async function getRandomComplimentFromServer() {
        try {
            const response = await fetch('/api/random-compliment');
            const data = await response.json();
            showPopup(data.compliment + ' (с сервера 🌐)');
        } catch (error) {
            showPopup('Ты прекрасна! (оффлайн версия 💖)');
        }
    }

    async function getSecretMessage() {
        try {
            const response = await fetch('/secret-message');
            const data = await response.json();
            const serverResponse = document.getElementById('server-response');
            serverResponse.innerHTML = `<h3><i class="fas fa-envelope"></i> Секретное сообщение:</h3><p>${data.message}</p><p><strong>От:</strong> ${data.from}</p><p><strong>Год:</strong> ${data.year}</p><h4>Пожелания:</h4><ul>${data.wishes.map(wish => `<li>${wish}</li>`).join('')}</ul><p class="timestamp"><i class="fas fa-clock"></i> Получено: ${new Date().toLocaleTimeString()}</p>`;
            serverResponse.style.display = 'block';
            serverResponse.scrollIntoView({ behavior: 'smooth' });
        } catch (error) {
            showPopup('Сервер говорит: Люблю тебя! 💖');
        }
    }

    async function sendLoveToServer() {
        try {
            const response = await fetch('/api/send-love', {method: 'POST',headers: {'Content-Type': 'application/json'},body: JSON.stringify({ action: 'send_love' })});
            const data = await response.json();
            showPopup(`❤️ ${data.message}\nОтправлено: ${data.delivered_to}`);
        } catch (error) {
            showPopup('Моя любовь и так всегда с тобой! 💕');
        }
    }

    function updateTimer() {
        const days = document.getElementById('days');
        const hours = document.getElementById('hours');
        const minutes = document.getElementById('minutes');
        if (days && hours && minutes) {
            let currentMinutes = parseInt(minutes.textContent);
            if (currentMinutes > 0) {
                minutes.textContent = currentMinutes - 1;
            } else {
                minutes.textContent = 59;
                let currentHours = parseInt(hours.textContent);
                if (currentHours > 0) {
                    hours.textContent = currentHours - 1;
                } else {
                    hours.textContent = 23;
                    let currentDays = parseInt(days.textContent);
                    if (currentDays > 0) days.textContent = currentDays - 1;
                }
            }
        }
    }

    displayCompliments(complimentsPerLoad);
    createSnow();
    updateCounter();

    loadButton.addEventListener('click', () => displayCompliments(complimentsPerLoad));
    complimentBtn.addEventListener('click', showRandomCompliment);
    closePopup.addEventListener('click', () => popup.style.display = 'none');
    popup.addEventListener('click', (e) => { if (e.target === popup) popup.style.display = 'none'; });

    const apiComplimentBtn = document.getElementById('api-compliment');
    const secretMessageBtn = document.getElementById('secret-message-btn');
    if (apiComplimentBtn) apiComplimentBtn.addEventListener('click', getRandomComplimentFromServer);
    if (secretMessageBtn) secretMessageBtn.addEventListener('click', getSecretMessage);

    const sendLoveBtn = document.createElement('button');
    sendLoveBtn.className = 'btn btn-api';
    sendLoveBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Отправить любовь на сервер';
    sendLoveBtn.addEventListener('click', sendLoveToServer);
    const apiSection = document.querySelector('.api-section');
    if (apiSection) apiSection.appendChild(sendLoveBtn);

    setInterval(updateTimer, 60000);
    console.log("%c🎄 С Новым Годом, любимая! 💖", "color: #ff6b9d; font-size: 20px; font-weight: bold;");
});