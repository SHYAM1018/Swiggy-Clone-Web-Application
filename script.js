let currentIndex = 0;
const images = document.querySelectorAll('.slideind'); 
const totalImages = images.length; 
const nextButton = document.getElementById('next-btn'); 
const prevButton = document.getElementById('prev-btn'); 
const indicatorContainer = document.getElementById('indicator-container'); 

function showImage(index) {
    
    images.forEach((image, i) => {
        image.style.transition = 'opacity 0.5s ease'; 
        image.style.opacity = i === index ? '1' : '0'; 
    });
    
    updateIndicators(index); 
}

function showNextImage() {
    currentIndex = (currentIndex + 1) % totalImages; 
    showImage(currentIndex);
}

function showPrevImage() {
    currentIndex = (currentIndex - 1 + totalImages) % totalImages; 
    showImage(currentIndex);
}

function createIndicators() {
    indicatorContainer.innerHTML = '';
    
    for (let i = 0; i < totalImages; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        
        dot.addEventListener('click', () => {
            currentIndex = i;
            showImage(currentIndex);
        });
        
        indicatorContainer.appendChild(dot);
    }
}

function updateIndicators(index) {
    const dots = indicatorContainer.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

showImage(currentIndex);
createIndicators(); 

setInterval(showNextImage, 3000);

nextButton.addEventListener('click', showNextImage);
prevButton.addEventListener('click', showPrevImage);

images.forEach(item => {
    item.addEventListener('mouseover', function () {
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
    });
    item.addEventListener('mouseout', function () {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'none';
    });
});
