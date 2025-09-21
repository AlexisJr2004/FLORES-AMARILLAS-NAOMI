onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
    
    // Manejar la reproducción de audio
    const audio = document.getElementById('backgroundMusic');
    
    // Intentar reproducir el audio automáticamente
    const playAudio = () => {
        audio.muted = false; // Desmutear
        audio.play().catch(error => {
            console.log('Autoplay falló:', error);
            // Si falla el autoplay, mostrar un botón para que el usuario inicie la música
            showPlayButton();
        });
    };
    
    // Función para mostrar un botón de play si el autoplay no funciona
    const showPlayButton = () => {
        const playButton = document.createElement('button');
        playButton.innerHTML = '🎵 Reproducir Música';
        playButton.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ffd700;
            border: none;
            padding: 10px 20px;
            border-radius: 25px;
            cursor: pointer;
            font-size: 16px;
            z-index: 1000;
            box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        `;
        
        playButton.onclick = () => {
            audio.muted = false;
            audio.play();
            playButton.remove();
        };
        
        document.body.appendChild(playButton);
    };
    
    // Intentar reproducir después de un pequeño delay
    setTimeout(playAudio, 500);
    
    // También intentar reproducir cuando el usuario haga clic en cualquier parte
    document.addEventListener('click', () => {
        if (audio.paused) {
            playAudio();
        }
    }, { once: true });
  };