document.addEventListener('DOMContentLoaded', () => {
    const timeElement = document.getElementById('clock-time');
    const dateElement = document.getElementById('clock-date');

    function updateClock() {
        const now = new Date();
        timeElement.textContent = now.toLocaleTimeString('ru-RU');
        dateElement.textContent = now.toLocaleDateString('ru-RU');
    }

    setInterval(updateClock, 1000);
    updateClock();

    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    document.documentElement.setAttribute('data-theme', currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme');
        const newTheme = theme === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    const checkStatusBtn = document.getElementById('check-status-btn');
    const statusIndicator = document.getElementById('status-indicator');
    const statusText = document.getElementById('status-text');
    const loader = document.getElementById('loader');

    checkStatusBtn.addEventListener('click', () => {
        loader.classList.remove('hidden');
        checkStatusBtn.disabled = true;
        statusText.textContent = 'Проверка...';
        statusIndicator.className = 'indicator';

        const simulatedRequest = new Promise((resolve) => {
            setTimeout(() => {
                const statuses = [
                    { code: '200 OK', colorClass: 'green' },
                    { code: '500 Error', colorClass: 'red' },
                    { code: '404 Not Found', colorClass: 'orange' }
                ];
                const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
                resolve(randomStatus);
            }, 1500);
        });

        simulatedRequest.then((result) => {
            loader.classList.add('hidden');
            checkStatusBtn.disabled = false;
            statusText.textContent = result.code;
            statusIndicator.classList.add(result.colorClass);
        });
    });

    const form = document.getElementById('profile-form');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const usernameError = document.getElementById('username-error');
    const emailError = document.getElementById('email-error');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;

        usernameError.textContent = '';
        emailError.textContent = '';
        usernameInput.classList.remove('invalid');
        emailInput.classList.remove('invalid');

        if (usernameInput.value.trim().length < 3) {
            usernameError.textContent = 'Имя должно содержать минимум 3 символа.';
            usernameInput.classList.add('invalid');
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(emailInput.value.trim())) {
            emailError.textContent = 'Введите корректный адрес электронной почты.';
            emailInput.classList.add('invalid');
            isValid = false;
        }

        if (isValid) {
            alert('Форма успешно отправлена!');
            form.reset();
        }
    });
});