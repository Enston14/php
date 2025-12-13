// init.js
window.onload = function() {
    // Инициализируем персону при загрузке
    const initPerson = personGenerator.getPerson();
    updateDisplay(initPerson);

    // Функция для обновления отображения данных
    function updateDisplay(person) {
        document.getElementById('surnameOutput').innerText = person.surname;
        document.getElementById('firstNameOutput').innerText = person.firstName;
        document.getElementById('patronymicOutput').innerText = person.patronymic;
        document.getElementById('genderOutput').innerText = person.gender;
        document.getElementById('professionOutput').innerText = person.profession;
        document.getElementById('birthDateOutput').innerText = 
            `${person.birthDay} ${person.birthMonth} ${person.birthYear} года`;
    }

    // Функция для генерации новых данных
    function generateNewData() {
        const person = personGenerator.getPerson();
        updateDisplay(person);
        
        // Добавляем анимацию при генерации
        const card = document.querySelector('.card');
        card.classList.add('generate-animation');
        setTimeout(() => {
            card.classList.remove('generate-animation');
        }, 300);
    }

    // Функция для очистки данных
    function clearData() {
        document.getElementById('surnameOutput').innerText = 'Генерация фамилии';
        document.getElementById('firstNameOutput').innerText = 'Иван';
        document.getElementById('patronymicOutput').innerText = 'Отчество';
        document.getElementById('genderOutput').innerText = 'Генерация пола';
        document.getElementById('professionOutput').innerText = 'Профессия';
        document.getElementById('birthDateOutput').innerText = 'Генерация даты рождения';
        
        // Добавляем анимацию при очистке
        const card = document.querySelector('.card');
        card.classList.add('clear-animation');
        setTimeout(() => {
            card.classList.remove('clear-animation');
        }, 300);
    }

    // Создаем и добавляем кнопки
    createButtons();

    // Добавляем обработчики событий
    document.getElementById('generateBtn').addEventListener('click', generateNewData);
    document.getElementById('clearBtn').addEventListener('click', clearData);

    // Обновление по нажатию клавиши Space
    document.addEventListener('keypress', function(e) {
        if (e.code === 'Space') {
            generateNewData();
        }
    });

    // Функция создания кнопок
    function createButtons() {
        const controlsDiv = document.querySelector('.controls');
        if (!controlsDiv) return;
        
        controlsDiv.innerHTML = `
            <div class="button-group">
                <button id="generateBtn" class="btn generate-btn">
                    <span class="btn-icon">✨</span>
                    <span class="btn-text">Сгенерировать</span>
                </button>
                <button id="clearBtn" class="btn clear-btn">
                    <span class="btn-icon">🧹</span>
                    <span class="btn-text">Очистить</span>
                </button>
            </div>
            <p class="hint-text mt-3">
                Нажмите пробел для быстрой генерации
            </p>
        `;
    }
};