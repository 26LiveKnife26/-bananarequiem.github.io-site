document.addEventListener('DOMContentLoaded', function() {
    const enterButton = document.getElementById('enterCastle');
    const pageTransition = document.getElementById('pageTransition');
    
    // Параллакс эффект для фона
    document.addEventListener('mousemove', function(e) {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        
        document.querySelector('.landing-body').style.backgroundPosition = 
            `${50 + moveX}% ${50 + moveY}%`;
    });
    
    // Анимация входа
    enterButton.addEventListener('click', function() {
        // Добавляем звуковой эффект (если нужно)
        const clickSound = new Audio();
        clickSound.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==";
        clickSound.play().catch(e => {});
        
        // Анимация кнопки
        enterButton.style.transform = 'scale(0.95)';
        enterButton.textContent = '🚪 Входим...';
        
        // Запускаем переход
        setTimeout(() => {
            pageTransition.classList.add('active');
        }, 300);
        
        // Переходим на игровую страницу
        setTimeout(() => {
            window.location.href = 'game.html';
        }, 1500);
    });
    
    // Анимация плавающих призраков
    const ghosts = document.querySelectorAll('.floating-ghost');
    ghosts.forEach((ghost, index) => {
        ghost.style.animationDelay = `${index * 2}s`;
    });
    
    // Добавляем интерактивность карточкам
    const infoCards = document.querySelectorAll('.info-card');
    infoCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});