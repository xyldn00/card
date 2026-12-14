const cardTilt = document.getElementById('cardTilt');
        const card = document.getElementById('businessCard');
        let isDragging = false;
        let startX = 0;
        let startY = 0;


        function updateGlareAndTilt(clientX, clientY) {
            const rect = cardTilt.getBoundingClientRect();
            const x = clientX - rect.left;
            const y = clientY - rect.top;

            const percentX = Math.max(0, Math.min(100, (x / rect.width) * 100));
            const percentY = Math.max(0, Math.min(100, (y / rect.height) * 100));
            const rotateY = ((percentX - 50) / 50) * 6;
            const rotateX = ((50 - percentY) / 50) * 6;

            cardTilt.style.setProperty('--glare-x', `${percentX}%`);
            cardTilt.style.setProperty('--glare-y', `${percentY}%`);
            cardTilt.style.setProperty('--glare-opacity', '1');
            cardTilt.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }

        function resetGlareAndTilt() {
            cardTilt.style.setProperty('--glare-opacity', '0');
            cardTilt.style.transform = 'rotateX(0deg) rotateY(0deg)';
        }

        cardTilt.addEventListener('mousemove', (e) => {
            updateGlareAndTilt(e.clientX, e.clientY);
        });

        cardTilt.addEventListener('mouseleave', () => {
            resetGlareAndTilt();
        });

        cardTilt.addEventListener('touchstart', (e) => {
            isDragging = false;
            const touch = e.touches[0];
            startX = touch.clientX;
            startY = touch.clientY;
            updateGlareAndTilt(touch.clientX, touch.clientY);
        }, { passive: true });

        cardTilt.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            if (Math.abs(touch.clientX - startX) > 8 || Math.abs(touch.clientY - startY) > 8) {
                isDragging = true;
            }
            updateGlareAndTilt(touch.clientX, touch.clientY);
        }, { passive: true });

        cardTilt.addEventListener('touchend', () => {
            resetGlareAndTilt();
        });

        cardTilt.addEventListener('click', () => {
            if (!isDragging) {
                card.classList.toggle('is-flipped');
            }
            isDragging = false;
        });

        function flipTo(showBack) {
            if (showBack) {
                card.classList.add('is-flipped');
            } else {
                card.classList.remove('is-flipped');
            }
        }