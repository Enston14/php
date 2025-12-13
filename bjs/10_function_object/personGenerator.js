// personGenerator.js
const personGenerator = {
    surnameJson: `{  
        "count": 16,
        "list": {
            "id_1": "Иванов",
            "id_2": "Смирнов",
            "id_3": "Кузнецов",
            "id_4": "Васильев",
            "id_5": "Петров",
            "id_6": "Михайлов",
            "id_7": "Шастун",
            "id_8": "Федоров",
            "id_9": "Кравцов",
            "id_10": "Мотвиенко",
            "id_11": "Семёнов",
            "id_12": "Позов",
            "id_13": "Степанов",
            "id_14": "Павлов",
            "id_15": "Попов",
            "id_16": "Морозов"
        }
    }`,
    
    firstNameMaleJson: `{
        "count": 10,
        "list": {     
            "id_1": "Роман",
            "id_2": "Максим",
            "id_3": "Иван",
            "id_4": "Сергей",
            "id_5": "Дмитрий",
            "id_6": "Антон",
            "id_7": "Михаил",
            "id_8": "Дмитрий",
            "id_9": "Егор",
            "id_10": "Арсений"
        }
    }`,
    
    firstNameFemaleJson: `{
        "count": 10,
        "list": {     
            "id_1": "Алина",
            "id_2": "Коралина",
            "id_3": "Анна",
            "id_4": "Виктория",
            "id_5": "Екатерина",
            "id_6": "Елизавета",
            "id_7": "Ольга",
            "id_8": "Елена",
            "id_9": "Татьяна",
            "id_10": "Маргарита"
        }
    }`,
    
    patronymicMaleJson: `{
        "count": 10,
        "list": {
            "id_1": "Александрович",
            "id_2": "Дмитриевич",
            "id_3": "Сергеевич",
            "id_4": "Андреевич",
            "id_5": "Алексеевич",
            "id_6": "Иванович",
            "id_7": "Михайлович",
            "id_8": "Владимирович",
            "id_9": "Олегович",
            "id_10": "Николаевич"
        }
    }`,
    
    patronymicFemaleJson: `{
        "count": 10,
        "list": {
            "id_1": "Александровна",
            "id_2": "Дмитриевна",
            "id_3": "Сергеевна",
            "id_4": "Андреевна",
            "id_5": "Алексеевна",
            "id_6": "Ивановна",
            "id_7": "Михайловна",
            "id_8": "Владимировна",
            "id_9": "Олеговна",
            "id_10": "Николаевна"
        }
    }`,
    
    professionMaleJson: `{
        "count": 10,
        "list": {
            "id_1": "Инженер",
            "id_2": "Грузчик",
            "id_3": "Слесарь",
            "id_4": "Шахтёр",
            "id_5": "Машинист метро",
            "id_6": "Водитель",
            "id_7": "Строитель",
            "id_8": "Электрик",
            "id_9": "Сантехник",
            "id_10": "Механик"
        }
    }`,
    
    professionFemaleJson: `{
        "count": 10,
        "list": {
            "id_1": "Воспитатель детского сада",
            "id_2": "Методист образовательных программ",
            "id_3": "Няня",
            "id_4": "Мастер депиляции",
            "id_5": "Учитель",
            "id_6": "Медсестра",
            "id_7": "Бухгалтер",
            "id_8": "Парикмахер",
            "id_9": "Швея",
            "id_10": "Кондитер"
        }
    }`,

    // JSON для месяцев рождения
    monthsJson: `{
        "count": 12,
        "list": {
            "id_1": "января",
            "id_2": "февраля",
            "id_3": "марта",
            "id_4": "апреля",
            "id_5": "мая",
            "id_6": "июня",
            "id_7": "июля",
            "id_8": "августа",
            "id_9": "сентября",
            "id_10": "октября",
            "id_11": "ноября",
            "id_12": "декабря"
        }
    }`,

    GENDER_MALE: 'Мужчина',
    GENDER_FEMALE: 'Женщина',

    randomIntNumber: (max = 1, min = 0) => Math.floor(Math.random() * (max - min + 1) + min),

    randomValue: function (json) {
        const obj = JSON.parse(json);
        const prop = `id_${this.randomIntNumber(obj.count, 1)}`;
        return obj.list[prop];
    },

    // Функция для определения случайного пола
    randomGender: function() {
        return Math.random() > 0.5 ? this.GENDER_MALE : this.GENDER_FEMALE;
    },

    // Функция для генерации имени с учетом пола
    randomFirstName: function(gender = this.randomGender()) {
        return gender === this.GENDER_MALE 
            ? this.randomValue(this.firstNameMaleJson) 
            : this.randomValue(this.firstNameFemaleJson);
    },

    // Функция для генерации отчества с учетом пола
    randomPatronymic: function(gender = this.randomGender()) {
        return gender === this.GENDER_MALE 
            ? this.randomValue(this.patronymicMaleJson) 
            : this.randomValue(this.patronymicFemaleJson);
    },

    // Функция для генерации фамилии с учетом пола
    randomSurname: function(gender = this.randomGender()) {
        const maleSurname = this.randomValue(this.surnameJson);
        
        return gender === this.GENDER_MALE 
            ? maleSurname 
            : this.getFemaleSurnameForm(maleSurname);
    },

    // Функция для преобразования мужской фамилии в женскую
    getFemaleSurnameForm: function(maleSurname) {
        const indeclinableSurnames = ["Шастун", "Мотвиенко"];
        
        if (indeclinableSurnames.includes(maleSurname)) {
            return maleSurname;
        }
        
        if (maleSurname.endsWith('ов')) {
            return maleSurname + 'а';
        } else if (maleSurname.endsWith('ев')) {
            return maleSurname + 'а';
        } else if (maleSurname.endsWith('ин')) {
            return maleSurname + 'а';
        } else if (maleSurname.endsWith('ый') || maleSurname.endsWith('ий')) {
            return maleSurname;
        } else if (maleSurname.endsWith('ко')) {
            return maleSurname;
        } else {
            return maleSurname + 'а';
        }
    },

    // Функция для генерации профессии с учетом пола
    randomProfession: function(gender = this.randomGender()) {
        return gender === this.GENDER_MALE 
            ? this.randomValue(this.professionMaleJson) 
            : this.randomValue(this.professionFemaleJson);
    },

    // Функция для генерации года рождения
    randomBirthYear: function() {
        return this.randomIntNumber(2005, 1950);
    },

    // Функция для генерации месяца рождения
    randomBirthMonth: function() {
        return this.randomValue(this.monthsJson);
    },

    // Функция для генерации дня рождения с учетом месяца
    randomBirthDay: function(month) {
        let maxDay;
        
        // Определяем максимальное количество дней в месяце
        switch(month) {
            case "января":
            case "марта":
            case "мая":
            case "июля":
            case "августа":
            case "октября":
            case "декабря":
                maxDay = 31;
                break;
                
            case "апреля":
            case "июня":
            case "сентября":
            case "ноября":
                maxDay = 30;
                break;
                
            case "февраля":
                maxDay = 28; // без учета високосных лет
                break;
                
            default:
                maxDay = 30;
        }
        
        return this.randomIntNumber(maxDay, 1);
    },

    // Функция для генерации полной даты рождения
    randomBirthDate: function() {
        const month = this.randomBirthMonth();
        const day = this.randomBirthDay(month);
        
        return {
            day: day,
            month: month
        };
    },

    // Функция getPerson
    getPerson: function () {
        this.person = {};
        this.person.gender = this.randomGender();
        this.person.firstName = this.randomFirstName(this.person.gender);
        this.person.patronymic = this.randomPatronymic(this.person.gender);
        this.person.surname = this.randomSurname(this.person.gender);
        this.person.profession = this.randomProfession(this.person.gender);
        this.person.birthYear = this.randomBirthYear();
        
        // Генерируем дату рождения
        const birthDate = this.randomBirthDate();
        this.person.birthDay = birthDate.day;
        this.person.birthMonth = birthDate.month;
        
        return this.person;
    }
};