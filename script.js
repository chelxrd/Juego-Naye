document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('game-board');
    const flipsDisplay = document.getElementById('flips');
    const matchesDisplay = document.getElementById('matches');
    const winScreen = document.getElementById('win-screen');
    const resetBtn = document.getElementById('reset-btn');
    const soundMatch = document.getElementById('sound-match');
    const soundWin = document.getElementById('sound-win');
    const heartsContainer = document.getElementById('bg-hearts-container');

    // Nombres de los 8 archivos de fotos que debes poner en tu carpeta
    const photoFiles = [
        'foto1.jpg', 'foto2.jpg', 'foto3.jpg', 'foto4.jpg',
        'foto5.jpg', 'foto6.jpg', 'foto7.jpg', 'foto8.jpg'
    ];

    let cardsData = [...photoFiles, ...photoFiles];

    let hasFlippedCard = false;
    let lockBoard = false;
    let firstCard, secondCard;
    let flips = 0;
    let matches = 0;

    // Generar corazones flotantes de fondo
    function createBackgroundHearts() {
        heartsContainer.innerHTML = '';
        const heartTypes = ['❤️', '💖', '💗', '💕'];
        for (let i = 0; i < 12; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart-bg');
            heart.innerText = heartTypes[Math.floor(Math.random() * heartTypes.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
            heart.style.animationDelay = (Math.random() * 6) + 's';
            heart.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
            heartsContainer.appendChild(heart);
        }
    }

    // Mezclar tarjetas
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // Construir el tablero
    function createBoard() {
        board.innerHTML = '';
        shuffle(cardsData);

        cardsData.forEach((photoName) => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.photo = photoName;

            const cardFront = document.createElement('div');
            cardFront.classList.add('card-front');

            const img = document.createElement('img');
            img.src = photoName;
            img.alt = 'Foto de amor';
            
            // Si la foto no existe aún, activa el recuadro tierno de prueba
            img.onerror = function() {
                this.style.display = 'none';
                const placeholder = document.createElement('div');
                placeholder.classList.add('card-placeholder');
                const num = photoName.replace('foto', '').replace('.jpg', '');
                placeholder.innerHTML = `📸 ${num} <span>¡Pon tu foto aquí!</span>`;
                cardFront.appendChild(placeholder);
            };

            cardFront.appendChild(img);

            const cardBack = document.createElement('div');
            cardBack.classList.add('card-back');
            cardBack.innerText = '❤️';

            card.appendChild(cardFront);
            card.appendChild(cardBack);
            
            card.addEventListener('click', flipCard);
            board.appendChild(card);
        });
    }

    function flipCard() {
        if (lockBoard) return;
        if (this === firstCard) return;

        this.classList.add('flip');

        if (!hasFlippedCard) {
            hasFlippedCard = true;
            firstCard = this;
            return;
        }

        secondCard = this;
        flips++;
        flipsDisplay.innerText = flips;

        checkForMatch();
    }

    function checkForMatch() {
        let isMatch = firstCard.dataset.photo === secondCard.dataset.photo;
        isMatch ? disableCards() : unflipCards();
    }

    function disableCards() {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        
        matches++;
        matchesDisplay.innerText = matches;

        soundMatch.currentTime = 0;
        soundMatch.play().catch(() => {});

        if (matches === 8) {
            setTimeout(() => {
                winScreen.style.display = 'flex';
                soundWin.currentTime = 0;
                soundWin.play().catch(() => {});
            }, 600);
        }

        resetBoardState();
    }

    function unflipCards() {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove('flip');
            secondCard.classList.remove('flip');
            resetBoardState();
        }, 1000);
    }

    function resetBoardState() {
        [hasFlippedCard, lockBoard] = [false, false];
        [firstCard, secondCard] = [null, null];
    }

    function resetGame() {
        winScreen.style.display = 'none';
        flips = 0;
        matches = 0;
        flipsDisplay.innerText = flips;
        matchesDisplay.innerText = matches;
        createBoard();
    }

    resetBtn.addEventListener('click', resetGame);
    createBackgroundHearts();
    createBoard();
});