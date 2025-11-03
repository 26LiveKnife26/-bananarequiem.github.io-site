document.addEventListener('DOMContentLoaded', function() {
    const ghost = document.querySelector('.ghost-image');
    let isEscaping = false;
    let escapeTimeout;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let ghostCaught = false;
    let escapeCount = 0;

    document.addEventListener('mousemove', function(e) {
        if (ghostCaught) return;
        
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
        
        if (isEscaping) return;

        const ghostRect = ghost.getBoundingClientRect();
        const ghostCenterX = ghostRect.left + ghostRect.width / 2;
        const ghostCenterY = ghostRect.top + ghostRect.height / 2;
        
        const distance = Math.sqrt(
            Math.pow(e.clientX - ghostCenterX, 2) + 
            Math.pow(e.clientY - ghostCenterY, 2)
        );
        
        const isMovingTowardGhost = isMovingToward(ghostCenterX, ghostCenterY, e.movementX, e.movementY);
        
        const escapeDistance = 300 - (escapeCount * 10);
        const predictionDistance = 350 - (escapeCount * 15);
        
        if (distance < escapeDistance || (distance < predictionDistance && isMovingTowardGhost)) {
            escapeFromMouse(e.clientX, e.clientY, ghostRect);
        }
    });

    function isMovingToward(ghostX, ghostY, moveX, moveY) {
        if (Math.abs(moveX) < 1 && Math.abs(moveY) < 1) return false;
        const mouseSpeed = Math.sqrt(moveX * moveX + moveY * moveY);
        const toGhostX = ghostX - lastMouseX;
        const toGhostY = ghostY - lastMouseY;
        const dotProduct = moveX * toGhostX + moveY * toGhostY;
        return dotProduct > 0 && mouseSpeed > 2;
    }

    function escapeFromMouse(mouseX, mouseY, ghostRect) {
        isEscaping = true;
        ghost.classList.add('ghost-escaping');
        escapeCount++;
        
        const ghostCenterX = ghostRect.left + ghostRect.width / 2;
        const ghostCenterY = ghostRect.top + ghostRect.height / 2;
        
        let escapeX = ghostCenterX - mouseX;
        let escapeY = ghostCenterY - mouseY;
        
        escapeX += (Math.random() - 0.5) * (150 + escapeCount * 10);
        escapeY += (Math.random() - 0.5) * (150 + escapeCount * 10);
        
        const length = Math.sqrt(escapeX * escapeX + escapeY * escapeY);
        const escapeDistance = 250 + Math.random() * 150 + (escapeCount * 20);
        const normalizedX = escapeX / length;
        const normalizedY = escapeY / length;
        
        let newX = ghostRect.left + normalizedX * escapeDistance;
        let newY = ghostRect.top + normalizedY * escapeDistance;
        
        if (newX < 0 || newX > window.innerWidth - ghostRect.width ||
            newY < 0 || newY > window.innerHeight - ghostRect.height) {
            teleportGhost();
            return;
        }
        
        ghost.style.left = newX + 'px';
        ghost.style.top = newY + 'px';
        
        clearTimeout(escapeTimeout);
        const escapeTime = Math.max(400, 600 - (escapeCount * 50));
        escapeTimeout = setTimeout(() => {
            isEscaping = false;
            ghost.classList.remove('ghost-escaping');
        }, escapeTime);
    }

    function teleportGhost() {
        const newX = Math.random() * (window.innerWidth - 250);
        const newY = Math.random() * (window.innerHeight - 250);
        ghost.style.left = newX + 'px';
        ghost.style.top = newY + 'px';
        isEscaping = false;
        ghost.classList.remove('ghost-escaping');
    }

    ghost.addEventListener('click', function(e) {
        e.stopPropagation();
        
        if (!ghostCaught) {
            ghostCaught = true;
            showNote();
            ghost.style.display = 'none';
        }
    });

    function showNote() {
    const noteContainer = document.createElement('div');
    noteContainer.className = 'note-container';
    noteContainer.innerHTML = `
        <div class="note-paper">
            <div class="note-tab">📜</div>
            <div class="note-content">
                <h2>Ты поймал призрака!</h2>
                <p>Он пытался убежать ${escapeCount} раз(а)!</p>
                <p>Тебе открыт доступ к следующей странице...<p>
                <button id="nextPageBtn" class="next-page-btn">Перейти дальше</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(noteContainer);
    
    setTimeout(() => {
        noteContainer.classList.add('open');
    }, 100);
    
    const noteTab = noteContainer.querySelector('.note-tab');
    const noteContent = noteContainer.querySelector('.note-content');
    
    noteTab.addEventListener('click', function() {
        noteContent.classList.add('revealed');
        noteTab.style.display = 'none';
        const nextPageBtn = document.getElementById('nextPageBtn');
        nextPageBtn.addEventListener('click', function() {
            window.location.href = 'seek/seek.html';
        });
    });
}

    function randomWander() {
        if (!isEscaping && !ghostCaught && Math.random() > 0.6) {
            const ghostRect = ghost.getBoundingClientRect();
            const wanderDistance = 100 + (escapeCount * 10);
            const wanderX = ghostRect.left + (Math.random() - 0.5) * wanderDistance;
            const wanderY = ghostRect.top + (Math.random() - 0.5) * wanderDistance;
            
            const boundedX = Math.max(0, Math.min(window.innerWidth - ghostRect.width, wanderX));
            const boundedY = Math.max(0, Math.min(window.innerHeight - ghostRect.height, wanderY));
            
            ghost.style.left = boundedX + 'px';
            ghost.style.top = boundedY + 'px';
        }
        
        setTimeout(randomWander, 1500 + Math.random() * 2000);
    }
    
    randomWander();
});