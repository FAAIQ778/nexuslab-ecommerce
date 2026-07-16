window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loading-screen');
    const mainContent = document.getElementById('main-content');
    

    setTimeout(function() {
        if (loadingScreen) loadingScreen.classList.add('fade-out');
        if (mainContent) mainContent.classList.add('show-content');
        
        document.body.style.overflow = 'auto';
        
        setTimeout(function() {
            if (loadingScreen) loadingScreen.remove();
        }, 500);
        
    }, 3000); 
});