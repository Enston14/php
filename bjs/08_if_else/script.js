// ==================== ФУНКЦИИ ДЛЯ ПРЕОБРАЗОВАНИЯ ЧИСЕЛ ====================

function numberToWords(num) {
    if (num < 0 || num > 99) {
        return num.toString();
    }
    
    const units = [
        'ноль', 'один', 'два', 'три', 'четыре', 'пять', 
        'шесть', 'семь', 'восемь', 'девять', 'десять',
        'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 
        'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'
    ];
    
    const tens = [
        '', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят',
        'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'
    ];
    
    if (num < 20) {
        return units[num];
    }
    
    const ten = Math.floor(num / 10);
    const unit = num % 10;
    
    if (unit === 0) {
        return tens[ten];
    } else {
        return tens[ten] + ' ' + units[unit];
    }
}

function formatNumber(num) {
    const text = numberToWords(num);
    return text.length <= 20 ? text : num.toString();
}

// ==================== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ====================

// Замена alert
function showMessage(text, isError = false) {
    document.getElementById('messageText').textContent = text;
    if (isError) {
        document.getElementById('messageText').className = 'text-danger';
    }
    $('#messageModal').modal('show');
}

// Функция для валидации числа
function validateNumber(value, defaultValue) {
    let num = parseInt(value) || defaultValue;
    return num < -999 ? -999 : num > 999 ? 999 : num;
}

// ==================== ОСНОВНОЙ КОД ИГРЫ ====================

let minValue, maxValue, answerNumber, orderNumber, gameRun;
const orderNumberField = document.getElementById('orderNumberField');
const answerField = document.getElementById('answerField');

// Обработчик кнопки "Начать игру" в модальном окне
document.getElementById('startGameBtn').addEventListener('click', function() {
    const minInput = document.getElementById('minInput');
    const maxInput = document.getElementById('maxInput');
    
    // Валидация
    minValue = validateNumber(minInput.value, 0);
    maxValue = validateNumber(maxInput.value, 100);
    
    if (minValue === maxValue) {
        document.getElementById('rangeAlert').style.display = 'block';
        document.getElementById('rangeAlert').textContent = 'Минимум не может быть равен максимуму!';
        return;
    }
    
    if (minValue > maxValue) {
        [minValue, maxValue] = [maxValue, minValue];
        showMessage(`Минимум был больше максимума. Я поменял их местами: от ${minValue} до ${maxValue}`);
    }
    
    // Закрываем модальное окно
    $('#startModal').modal('hide');
    
    // Начинаем игру
    startGame();
});

// Функция начала игры
function startGame() {
    answerNumber = Math.floor((minValue + maxValue) / 2);
    orderNumber = 1;
    gameRun = true;
    
    orderNumberField.innerText = orderNumber;
    answerField.innerText = `Вы загадали число ${formatNumber(answerNumber)}?`;
    
    showMessage(`Загадайте любое целое число от ${minValue} до ${maxValue}, а я его угадаю`);
    
    // Активируем кнопки
    ['btnLess', 'btnOver', 'btnEqual'].forEach(btnId => {
        const btn = document.getElementById(btnId);
        btn.disabled = false;
    });
}

// ==================== ОБРАБОТЧИКИ КНОПОК ИГРЫ ====================

// Обработчик "Меньше"
document.getElementById('btnLess').addEventListener('click', function () {
    if (gameRun){
        if (minValue === maxValue){
            const phraseRandom = Math.round(Math.random());
            const answerPhrase = (phraseRandom === 1) ?
                `Вы загадали неправильное число!\n\u{1F914}` :
                `Я сдаюсь..\n\u{1F92F}`;
            answerField.innerText = answerPhrase;
            gameRun = false;
        } else {
            maxValue = answerNumber - 1;
            answerNumber = Math.floor((minValue + maxValue) / 2);
            orderNumber++;
            orderNumberField.innerText = orderNumber;
            answerField.innerText = `Вы загадали число ${formatNumber(answerNumber)}?`;
        }
    }
});

// Обработчик "Больше"
document.getElementById('btnOver').addEventListener('click', function () {
    if (gameRun){
        if (minValue === maxValue){
            const phraseRandom = Math.round(Math.random());
            const answerPhrase = (phraseRandom === 1) ?
                `Вы загадали неправильное число!\n\u{1F914}` :
                `Я сдаюсь..\n\u{1F92F}`;
            answerField.innerText = answerPhrase;
            gameRun = false;
        } else {
            minValue = answerNumber + 1;
            answerNumber = Math.floor((minValue + maxValue) / 2);
            orderNumber++;
            orderNumberField.innerText = orderNumber;
            answerField.innerText = `Вы загадали число ${formatNumber(answerNumber)}?`;
        }
    }
});

// Обработчик "Верно!"
document.getElementById('btnEqual').addEventListener('click', function () {
    if (gameRun){
        const winPhrases = [
            `Я всегда угадываю! 🎯\nПобеда искусственного интеллекта!`,
            `Ура! Я победил! 🏆\nКомпьютер 1:0 Человек`,
            `Элементарно, Ватсон! 🔍\nЧисло угадано с ${orderNumber} попытки!`,
            `Вжух! И число угадано! ✨\nМагия бинарного поиска сработала!`,
            `Бинго! 🎰\nВаше число: ${formatNumber(answerNumber)}`,
            `Мой алгоритм непогрешим! 🤖\nЧеловеческая логика побеждена!`,
            `Кажется, я слишком хорош в этом... 😎\nУгадал всего за ${orderNumber} вопросов!`,
            `ИИ strikes again! ⚡\nЧисло ${formatNumber(answerNumber)} обнаружено!`,
            `Наука побеждает! 🧪\nМатематика + программирование = успех!`,
            `Шах и мат! ♟️\nКомпьютер побеждает в игре разума!`
        ];
        const randomIndex = Math.floor(Math.random() * winPhrases.length);
        answerField.innerText = winPhrases[randomIndex];
        gameRun = false;
    }
});

// ==================== ОБРАБОТЧИК КНОПКИ "ЗАНОВО" ====================

// Обработчик кнопки "Применить" в collapse-блоке
document.getElementById('applyRangeBtn').addEventListener('click', function() {
    const newMinInput = document.getElementById('newMinInput');
    const newMaxInput = document.getElementById('newMaxInput');
    const validationAlert = document.getElementById('validationAlert');
    
    // Валидация
    let newMin = validateNumber(newMinInput.value, 0);
    let newMax = validateNumber(newMaxInput.value, 100);
    
    if (newMin === newMax) {
        validationAlert.style.display = 'block';
        validationAlert.textContent = 'Минимум не может быть равен максимуму!';
        validationAlert.className = 'alert alert-danger';
        return;
    }
    
    if (newMin > newMax) {
        [newMin, newMax] = [newMax, newMin];
        showMessage(`Минимум был больше максимума. Я поменял их местами!`);
    }
    
    minValue = newMin;
    maxValue = newMax;
    
    // Скрываем предупреждение и collapse-блок
    validationAlert.style.display = 'none';
    $('#rangeCollapse').collapse('hide');
    
    // Перезапускаем игру
    startGame();
});

// При открытии collapse заполняем поля текущими значениями
document.getElementById('btnRetry').addEventListener('click', function() {
    if (minValue !== undefined && maxValue !== undefined) {
        document.getElementById('newMinInput').value = minValue;
        document.getElementById('newMaxInput').value = maxValue;
    }
});