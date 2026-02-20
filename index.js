const btnEl = document.querySelector('.btn.btn-primary');
const iconEl = btnEl.querySelector('i');
const videoEl = document.querySelector('video');
const preloader = document.getElementById('preloader');

// Preloader
window.addEventListener('load', () => {
    // fade out the overlay, then remove it from the flow
    preloader.classList.add('hidden');
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 10000);
});

btnEl.addEventListener('click', () => {
    if (iconEl.classList.contains('fa-pause')) {
        iconEl.classList.remove('fa-pause');
        videoEl.pause();
        iconEl.classList.add('fa-play');
    } else {
        iconEl.classList.remove('fa-play');
        videoEl.play();
        iconEl.classList.add('fa-pause');
    }
});