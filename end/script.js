document.addEventListener('DOMContentLoaded', function() {
    const boss = document.getElementById('boss');
    const player = document.getElementById('player');
    const healthDisplay = document.getElementById('health');
    const scoreDisplay = document.getElementById('score');
    
    let bossHealth = 100;
    let playerHealth = 3;
    let playerScore = 0;
    let bullets = [];
    let gameInterval;
    let bossDirection = 1;
    
    const BULLET_SPEED = 5;
    const FIRE_RATE = 1000;
    const RICOCHET_DAMAGE = 10;
    const BOSS_SPEED = 2;
    
    document.addEventListener('mousemove', function(e) {
        player.style.left = (e.clientX - 15) + 'px';
        player.style.top = (e.clientY - 15) + 'px';
    });
    
    function moveBoss() {
        const bossRect = boss.getBoundingClientRect();
        let newX = parseInt(boss.style.left) || window.innerWidth / 2;
        
        newX += BOSS_SPEED * bossDirection;
        
        if (newX <= 0 || newX >= window.innerWidth - bossRect.width) {
            bossDirection *= -1;
            newX = Math.max(0, Math.min(window.innerWidth - bossRect.width, newX));
        }
        
        boss.style.left = newX + 'px';
    }
    
    function createBullet() {
        const bullet = document.createElement('div');
        bullet.className = 'bullet';
        
        const bossRect = boss.getBoundingClientRect();
        const bossX = bossRect.left + bossRect.width / 2;
        const bossY = bossRect.bottom;
        
        const playerRect = player.getBoundingClientRect();
        const playerX = playerRect.left + playerRect.width / 2;
        const playerY = playerRect.top;
        
        const dx = playerX - bossX;
        const dy = playerY - bossY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        const velocity = {
            x: (dx / distance) * BULLET_SPEED,
            y: (dy / distance) * BULLET_SPEED
        };
        
        bullet.style.left = (bossX - 15) + 'px';
        bullet.style.top = (bossY - 15) + 'px';
        
        document.body.appendChild(bullet);
        
        bullets.push({
            element: bullet,
            x: bossX - 15,
            y: bossY - 15,
            velocity: velocity,
            ricocheted: false
        });
    }
    
    function updateGame() {
        moveBoss();
        
        bullets.forEach((bullet, index) => {
            bullet.x += bullet.velocity.x;
            bullet.y += bullet.velocity.y;
            
            bullet.element.style.left = bullet.x + 'px';
            bullet.element.style.top = bullet.y + 'px';
            
            if (bullet.y <= 0 && !bullet.ricocheted) {
                bullet.velocity.y = Math.abs(bullet.velocity.y);
                bullet.ricocheted = true;
            }
            
            if (bullet.x <= 0 || bullet.x >= window.innerWidth) {
                bullet.velocity.x = -bullet.velocity.x;
                bullet.ricocheted = true;
            }
            
            const playerRect = player.getBoundingClientRect();
            if (bullet.x + 15 > playerRect.left && bullet.x - 15 < playerRect.right &&
                bullet.y + 15 > playerRect.top && bullet.y - 15 < playerRect.bottom) {
                
                hitPlayer();
                removeBullet(index);
                return;
            }
            
            if (bullet.ricocheted) {
                const bossRect = boss.getBoundingClientRect();
                if (bullet.x > bossRect.left && bullet.x < bossRect.right &&
                    bullet.y > bossRect.top && bullet.y < bossRect.bottom) {
                    
                    hitBoss();
                    removeBullet(index);
                    return;
                }
            }
            
            if (bullet.y > window.innerHeight || bullet.x < -50 || bullet.x > window.innerWidth + 50) {
                removeBullet(index);
            }
        });
    }
    
    function hitBoss() {
        bossHealth -= RICOCHET_DAMAGE;
        playerScore++;
        
        healthDisplay.textContent = `❤️ ХП босса: ${Math.max(0, bossHealth)}%`;
        scoreDisplay.textContent = `🎯 Твоих попаданий: ${playerScore}`;
        
        boss.classList.add('boss-hit');
        setTimeout(() => boss.classList.remove('boss-hit'), 300);
        
        if (bossHealth <= 0) {
            endGame(true);
        }
    }
    
    function hitPlayer() {
        playerHealth--;
        updatePlayerHealth();
        
        player.classList.add('player-hit');
        setTimeout(() => player.classList.remove('player-hit'), 500);
        
        if (playerHealth <= 0) {
            endGame(false);
        }
    }
    
    function updatePlayerHealth() {
        const healthElement = document.querySelector('.health');
        let hearts = '';
        for (let i = 0; i < 3; i++) {
            hearts += i < playerHealth ? '❤️' : '💔';
        }
        healthElement.textContent = hearts;
    }
    
    function removeBullet(index) {
        if (bullets[index]) {
            document.body.removeChild(bullets[index].element);
            bullets.splice(index, 1);
        }
    }
    
    function endGame(victory) {
        clearInterval(gameInterval);
        
        if (victory) {
            setTimeout(() => {
                alert('🎉 Победа! Ты победил босса! Он обронил листочек: "Секретный код - FINAL999"');
                restartGame();
            }, 500);
        } else {
            setTimeout(() => {
                alert('💀 Тебя настиг призрак, но ты еле как смог выбежать оттуда живым! Попробуй ещё разок.');
                restartGame();
            }, 500);
        }
    }
    
    function restartGame() {
        bullets.forEach(bullet => {
            document.body.removeChild(bullet.element);
        });
        bullets = [];
        
        bossHealth = 100;
        playerHealth = 3;
        playerScore = 0;
        
        healthDisplay.textContent = `❤️ ХП босса: 100%`;
        scoreDisplay.textContent = `🎯 Твоих попаданий: 0`;
        updatePlayerHealth();
        
        startGame();
    }
    
    function startGame() {
        const healthElement = document.createElement('div');
        healthElement.className = 'health';
        document.body.appendChild(healthElement);
        updatePlayerHealth();
        
        setInterval(createBullet, FIRE_RATE);
        
        gameInterval = setInterval(updateGame, 16);
    }
    
    startGame();
});