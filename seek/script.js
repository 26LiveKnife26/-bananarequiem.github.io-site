document.addEventListener('DOMContentLoaded', function() {
    const pumpkin = document.getElementById('pumpkin');
    let foundCount = 0;
    const maxFinds = 10;
    
    function placePumpkin() {
        const minSize = 50;
        const maxSize = 150;
        const size = minSize + Math.random() * (maxSize - minSize);
        
        pumpkin.style.width = size + 'px';
        pumpkin.style.height = 'auto';
        
        const x = Math.random() * (window.innerWidth - size);
        const y = Math.random() * (window.innerHeight - size);
        
        pumpkin.style.left = x + 'px';
        pumpkin.style.top = y + 'px';
    }
    
    function changeSize() {
        const minSize = 50;
        const maxSize = 150;
        const size = minSize + Math.random() * (maxSize - minSize);
        
        pumpkin.style.width = size + 'px';
    }
    
    function updateCounter() {
        const counter = document.getElementById('counter') || createCounter();
        counter.textContent = `Найдено: ${foundCount}/${maxFinds}`;
    }
    
    function createCounter() {
        const counter = document.createElement('div');
        counter.id = 'counter';
        counter.style.position = 'fixed';
        counter.style.top = '10px';
        counter.style.right = '10px';
        counter.style.color = 'white';
        counter.style.fontSize = '18px';
        counter.style.fontFamily = 'Arial, sans-serif';
        counter.style.textShadow = '1px 1px 2px black';
        document.body.appendChild(counter);
        return counter;
    }
    
    placePumpkin();
    updateCounter();
    
    setInterval(changeSize, 2000);
    
    pumpkin.addEventListener('click', function() {
        foundCount++;
        updateCounter();
        
        if (foundCount >= maxFinds) {
            setTimeout(() => {
                window.location.href = '../end/end.html';
            }, 500);
        } else {
            placePumpkin();
        }
    });
});