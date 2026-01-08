const lightbox = document.getElementById('lightbox');
const fullImg = document.getElementById('full-img');
const galleryImages = document.querySelectorAll('.gallery-item img');
const closeBtn = document.querySelector('.close');

// Open Lightbox
galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        fullImg.src = img.src;
    });
});

// Close Lightbox
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Close Lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target !== fullImg) {
        lightbox.style.display = 'none';
    }
});