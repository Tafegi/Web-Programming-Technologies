"use strict";

const select = document.getElementById("task");
const result = document.getElementById("result");

function print(value) {
    console.log(value);
    const text = typeof value === "object" ? JSON.stringify(value) : String(value);
    result.textContent += text + "\n";
}

function message(text) {
    print(text);
    alert(text);
}

function readNumber(question) {
    const input = prompt(question);

    if (input === null) {
        message("Скасовано");
        return null;
    }

    const number = Number(input);

    if (input.trim() === "" || !Number.isFinite(number)) {
        message("Введіть число.");
        return null;
    }

    return number;
}

const tasks = {
    "1. Змінні"() {
        const userName = "Андрій";
        let age = 18;
        const isStudent = true;

        print(userName);
        print(age);
        print(isStudent);

        age += 1;
        print(age);
    },

    "2. Константа"() {
        const PI = 3.14;
        let radius = 2;

        print(PI * radius * radius); // 12.56

        // Спроба виконати PI = 3.15 спричинить помилку TypeError.
    },

    "3. Помилки в іменах"() {
        let user2 = "Анна";    // 2user починається з цифри
        let userName = "Іван"; // user-name містить дефіс
        let newValue = 10;     // new — зарезервоване слово
        let _total = 5;        // Коректне ім’я
        let $price = 100;      // Коректне ім’я

        print([user2, userName, newValue, _total, $price]);
    },

    "4. Що виведе typeof?"() {
        print(typeof 42);        // number
        print(typeof "42");      // string
        print(typeof true);      // boolean
        print(typeof undefined); // undefined
        print(typeof null);      // object
        print(typeof []);        // object
        print(typeof NaN);       // number
    },

    "5. Шаблонний рядок"() {
        const firstName = "Анна";
        const course = 2;

        print(`Привіт, ${firstName}! Ти навчаєшся на ${course} курсі.`);
    },

    "6. Сума двох чисел"() {
        const a = readNumber("Введіть перше число");
        if (a === null) return;

        const b = readNumber("Введіть друге число");
        if (b === null) return;

        message(`Сума: ${a + b}`);
    },

    "7. Перевірка віку"() {
        const age = readNumber("Скільки вам років?");
        if (age === null) return;

        message(age >= 18 ? "Доступ дозволено" : "Доступ заборонено");
    },

    "8. Підтвердження дії"() {
        const confirmed = confirm("Видалити файл?");

        message(confirmed ? "Файл видалено" : "Дію скасовано");
    },

    "9. Привітання"() {
        const name = prompt("Як вас звати?");

        message(name === null ? "Ви скасували введення" : `Привіт, ${name}!`);
    },

    "10. Копіювання примітиву та об’єкта"() {
        let a = 5;
        let b = a;
        b = 10;

        print(a); // 5, бо b отримала копію числа

        let user1 = { name: "Анна" };
        let user2 = user1;
        user2.name = "Марія";

        print(user1.name); // Марія, бо обидві змінні вказують на один об’єкт
    },

    "11. Робота з масивом"() {
        const grades = [5, 4, 3, 5];

        print(grades[0]);                 // 5
        print(grades[grades.length - 1]); // 5
        print(grades.length);             // 4
        print(Array.isArray(grades));     // true
    },

    "12. Помилка після return"() {
        function getUser() {
            // Перенос одразу після return завершує інструкцію.
            // Тому відкривну дужку об’єкта ставимо в рядку з return.
            return { name: "xxx" };
        }

        print(getUser());
    },

    "13. Парне чи непарне число"() {
        const number = readNumber("Введіть ціле число");
        if (number === null) return;

        if (!Number.isSafeInteger(number)) {
            message("Введіть ціле число в безпечному діапазоні JavaScript.");
            return;
        }

        message(number % 2 === 0 ? "Парне" : "Непарне");
    }
};

for (const title of Object.keys(tasks)) {
    select.add(new Option(title, title));
}

document.getElementById("run").addEventListener("click", () => {
    result.textContent = "";
    tasks[select.value]();
});