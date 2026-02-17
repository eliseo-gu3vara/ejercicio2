// Seleccionamos la imagen principal y todas las miniaturas
const featuredImg = document.getElementById('featured');
const thumbnails = document.querySelectorAll('.thumb');

thumbnails.forEach(thumb => {
    // Evento de clic
    thumb.addEventListener('click', function() {
        
        featuredImg.src = this.src;
        
        
        featuredImg.style.opacity = 0;
        setTimeout(() => {
            featuredImg.style.opacity = 1;
        }, 50);
    });
});