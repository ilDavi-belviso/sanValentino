const noButton = document.getElementById('no-button');
const testo = document.querySelector('h1');
const valentinoImage = document.querySelector('.valentino-image')
valentinoImage.style.display = 'none';

        noButton.addEventListener('mouseover', () => {
            const newX = Math.random() * (window.innerWidth - 100);
            const newY = Math.random() * (window.innerHeight - 50);
            noButton.style.position = 'absolute';
            noButton.style.left = `${newX}px`;
            noButton.style.top = `${newY}px`;
        });

        document.getElementById('yes-button').addEventListener('click', () => {
            testo.textContent = "ti amo";
            document.querySelector('.buttons').style.display = 'none';
            document.querySelector('.next-buttons').style.display = 'block';
        });

        document.getElementById('next-button-1').addEventListener('click', () => {
            document.getElementById('next-button-1').style.display = 'none';
            testo.textContent = "dato che hai accettato, voglio darti un piccolo regalino";
            document.getElementById('next-button-2').style.display = 'block';
        });

        document.getElementById('next-button-2').addEventListener('click', () => {
            document.getElementById('next-button-2').style.display = 'none';
            testo.textContent = "questo è un bonus per gli abbracci per quando ti senti triste, lo potrai attivare e io arriverò da te";
            document.getElementById('next-button-3').style.display = 'block';
        });

        document.getElementById('next-button-3').addEventListener('click', () => {
            document.getElementById('next-button-3').style.display = 'none';
            testo.textContent = "(ps hai 5 bonus, usali bene)"; 
            valentinoImage.style.display = 'block';
        });