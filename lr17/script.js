// Лабораторная работа №17: Назначение обработчиков событий

function createEventHandlersApp() {
    
    // --- Вспомогательные данные и стили ---
    
    // URL-адреса для картинок (замените на свои, если нужно)
    const IMAGE_URLS = [
        'https://picsum.photos/id/237/200/200', // Изображение 1 (Собака)
        'https://picsum.photos/id/1025/200/200'  // Изображение 2 (Орел)
    ];

    // Динамическое добавление базовых стилей
    const styleElement = document.createElement('style');
    styleElement.textContent = `
        body {
            font-family: Arial, sans-serif;
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 25px;
            max-width: 600px;
            margin: 0 auto;
        }
        .task-block {
            padding: 15px;
            border: 1px solid #ccc;
            border-radius: 8px;
            background-color: #f9f9f9;
        }
        h3 {
            margin-top: 0;
            color: #333;
        }
        input[type="text"], button {
            padding: 10px;
            border-radius: 5px;
            border: 1px solid #ddd;
            font-size: 16px;
        }
        button {
            cursor: pointer;
            background-color: #007bff;
            color: white;
            border: none;
            transition: background-color 0.3s;
        }
        button:hover {
            background-color: #0056b3;
        }
        .image-container {
            text-align: center;
        }
        .image-container img {
            display: block;
            margin: 10px auto;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        /* Стили для четвертой задачи (Клавиатура) */
        .keyboard-output {
            margin-top: 10px;
            padding: 10px;
            min-height: 40px;
            border: 1px dashed #6c757d;
            background-color: #fff;
            white-space: pre-wrap;
        }
        .keyboard-row {
            display: flex;
            gap: 5px;
            margin-bottom: 5px;
        }
        .keyboard-button {
            flex-grow: 1;
            padding: 15px 5px;
            font-size: 18px;
            min-width: 40px;
        }
    `;
    document.head.appendChild(styleElement);
    
    
    // --- 1. Задача: Текстовое поле и Алерт ---
    
    const task1 = document.createElement('div');
    task1.classList.add('task-block');
    task1.innerHTML = '<h3>1. Текстовое поле и Алерт</h3>';
    
    const input1 = document.createElement('input');
    input1.type = 'text';
    input1.placeholder = 'Введите текст...';
    
    const button1 = document.createElement('button');
    button1.textContent = 'Вызвать Алерт';
    
    // Обработчик события: назначение через свойство on...
    button1.onclick = function() {
        alert('Содержимое поля: ' + input1.value);
    };
    
    task1.appendChild(input1);
    task1.appendChild(button1);
    document.body.appendChild(task1);

    
    // --- 2. Задача: Смена картинки ---
    
    const task2 = document.createElement('div');
    task2.classList.add('task-block', 'image-container');
    task2.innerHTML = '<h3>2. Смена картинки</h3>';

    const image = document.createElement('img');
    image.src = IMAGE_URLS[0];
    image.alt = 'Исходная картинка';
    image.width = 200;
    image.height = 200;
    
    const button2 = document.createElement('button');
    button2.textContent = 'Сменить картинку';
    
    let currentImageIndex = 0; // Состояние для переключения
    
    // Обработчик события: назначение через addEventListener
    button2.addEventListener('click', function() {
        // Переключаем индекс (0 -> 1 или 1 -> 0)
        currentImageIndex = 1 - currentImageIndex; 
        image.src = IMAGE_URLS[currentImageIndex];
        image.alt = `Картинка ${currentImageIndex + 1}`;
    });
    
    task2.appendChild(image);
    task2.appendChild(button2);
    document.body.appendChild(task2);

    
    // --- 3. Задача: Счетчик на кнопке ---
    
    const task3 = document.createElement('div');
    task3.classList.add('task-block');
    task3.innerHTML = '<h3>3. Счетчик на кнопке</h3>';

    const button3 = document.createElement('button');
    let count = 0;
    button3.textContent = `Кликни меня: ${count}`;
    button3.style.backgroundColor = '#28a745'; // Зеленый цвет

    // Обработчик события: назначение через стрелочную функцию в addEventListener
    button3.addEventListener('click', () => {
        count++;
        button3.textContent = `Кликни меня: ${count}`;
    });
    
    task3.appendChild(button3);
    document.body.appendChild(task3);


    // --- 4. Задача: Клавиатура (Повтор программы со скриншота) ---
    
    const task4 = document.createElement('div');
    task4.classList.add('task-block');
    task4.innerHTML = '<h3>4. Виртуальная клавиатура</h3>';

    const outputField = document.createElement('div');
    outputField.classList.add('keyboard-output');
    outputField.textContent = 'Начните ввод...';
    
    const keys = [
        ['1', '2', '3'],
        ['4', '5', '6'],
        ['7', '8', '9'],
        ['C', '0', '=']
    ];

    // Создание кнопок
    const keyboard = document.createElement('div');
    keyboard.classList.add('keyboard');

    keys.forEach(row => {
        const rowDiv = document.createElement('div');
        rowDiv.classList.add('keyboard-row');
        
        row.forEach(key => {
            const btn = document.createElement('button');
            btn.classList.add('keyboard-button');
            btn.textContent = key;
            btn.setAttribute('data-key', key);
            
            rowDiv.appendChild(btn);
        });
        keyboard.appendChild(rowDiv);
    });

    task4.appendChild(outputField);
    task4.appendChild(keyboard);
    document.body.appendChild(task4);

    // Обработчик события для всей клавиатуры (Делегирование событий)
    keyboard.addEventListener('click', (event) => {
        const target = event.target;

        if (target.tagName !== 'BUTTON') return; // Клик не по кнопке
        
        const key = target.getAttribute('data-key');
        
        if (outputField.textContent === 'Начните ввод...') {
            outputField.textContent = ''; // Очистка стартового текста
        }

        switch (key) {
            case 'C':
                outputField.textContent = ''; // Очистка
                break;
            case '=':
                // Здесь можно было бы добавить логику калькулятора,
                // но для цели ЛР достаточно просто вывести символ
                outputField.textContent += key;
                break;
            default:
                // Добавление символа в текстовое поле
                outputField.textContent += key;
                break;
        }
    });

}

// Запускаем приложение после загрузки DOM
document.addEventListener('DOMContentLoaded', createEventHandlersApp);