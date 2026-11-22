document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Живые часы
    // ==========================================
    const timeElement = document.getElementById('clock-time');
    const dateElement = document.getElementById('clock-date');

    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('ru-RU');
        const dateString = now.toLocaleDateString('ru-RU');
        
        timeElement.textContent = timeString;
        dateElement.textContent = dateString;
    }

    setInterval(updateClock, 1000); // Обновление каждую секунду
    updateClock(); // Мгновенный вызов при загрузке

    // ==========================================
    // 2. Переключатель тем (с localStorage)
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    // Установка темы при загрузке
    document.documentElement.setAttribute('data-theme', currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        let newTheme = theme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme); // Сохранение выбора
    });

    // ==========================================
    // 3. Имитация API-запроса
    // ==========================================
    const checkStatusBtn = document.getElementById('check-status-btn');
    const statusIndicator = document.getElementById('status-indicator');
    const statusText = document.getElementById('status-text');
    const loader = document.getElementById('loader');

    checkStatusBtn.addEventListener('click', () => {
        // Показываем лоадер, блокируем кнопку
        loader.classList.remove('hidden');
        checkStatusBtn.disabled = true;
        statusText.textContent = "Проверка...";
        statusIndicator.className = "indicator";

        // Имитация задержки сети
        const simulatedRequest = new Promise((resolve) => {
            setTimeout(() => {
                const statuses = [
                    { code: '200 OK', colorClass: 'green' },
                    { code: '500 Error', colorClass: 'red' },
                    { code: '404 Not Found', colorClass: 'orange' }
                ];
                // Выбор случайного статуса
                const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
                resolve(randomStatus);
            }, 1500); // 1.5 секунды
        });

        // Обработка "ответа" от API
        simulatedRequest.then((result) => {
            loader.classList.add('hidden');
            checkStatusBtn.disabled = false;
            
            statusText.textContent = result.code;
            statusIndicator.classList.add(result.colorClass);
        });
    });

    // ==========================================
    // 4. Обработка форм с валидацией
    // ==========================================
    const form = document.getElementById('profile-form');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const usernameError = document.getElementById('username-error');
    const emailError = document.getElementById('email-error');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Отмена перезагрузки страницы
        
        let isValid = true;

        // Сброс предыдущих ошибок
        usernameError.textContent = "";
        emailError.textContent = "";
        usernameInput.classList.remove('invalid');
        emailInput.classList.remove('invalid');

        // Валидация имени
        if (usernameInput.value.trim().length < 3) {
            usernameError.textContent = "Имя должно содержать минимум 3 символа.";
            usernameInput.classList.add('invalid');
            isValid = false;
        }

        // Валидация email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailError.textContent = "Введите корректный адрес электронной почты.";
            emailInput.classList.add('invalid');
            isValid = false;
        }

        // Если все поля прошли валидацию
        if (isValid) {
            alert("Форма успешно отправлена!");
            form.reset(); // Очистка формы
        }
    });
});