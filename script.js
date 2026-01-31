document.addEventListener('DOMContentLoaded', () => {
    const tabsButtons = document.querySelectorAll('.tabs__btn');
    const tabsContents = document.querySelectorAll('.tabs__content');
    const cvForm = document.getElementById('cvForm');
    const submitBtn = document.getElementById('submitBtn');

    // Переключение вкладок (Табов)
    tabsButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');

            // Снимаем активность со всех кнопок и контента
            tabsButtons.forEach(b => b.classList.remove('tabs__btn--active'));
            tabsContents.forEach(c => c.classList.remove('tabs__content--active'));

            // Активируем нужную
            btn.classList.add('tabs__btn--active');
            document.getElementById(`tab-${targetId}`).classList.add('tabs__content--active');
        });
    });

    // Обработка формы
    cvForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Эффект загрузки на кнопке
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';

        setTimeout(() => {
            alert('Ваше резюме успешно получено! Мы свяжемся с вами.');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            cvForm.reset();
        }, 1500);
    });
});