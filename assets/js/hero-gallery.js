const gallery = document.querySelector('[data-hero-gallery]');
const slides = Array.from(gallery.querySelectorAll('[data-hero-slide]'));
const slideButtons = Array.from(gallery.querySelectorAll('[data-hero-index]'));
const slideCaption = gallery.querySelector('[data-hero-current]');
const galleryControls = gallery.querySelector('[data-hero-controls]');
let currentSlide = 0;

function showResearchSlide(index) {
    const nextSlide = (index + slides.length) % slides.length;
    if (nextSlide === currentSlide) return;

    slides[currentSlide].hidden = true;
    slideButtons[currentSlide].removeAttribute('aria-current');
    slides[nextSlide].hidden = false;
    slideButtons[nextSlide].setAttribute('aria-current', 'true');
    slideCaption.textContent = slides[nextSlide].dataset.heroCaption;
    currentSlide = nextSlide;
}

if (slides.length > 1) {
    galleryControls.hidden = false;

    galleryControls.addEventListener('click', event => {
        const control = event.target.closest('button');
        if (!control) return;

        const { heroIndex, heroStep } = control.dataset;
        showResearchSlide(heroIndex === undefined ? currentSlide + Number(heroStep) : Number(heroIndex));
    });

    galleryControls.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            showResearchSlide(currentSlide + (event.key === 'ArrowLeft' ? -1 : 1));
        }
    });
}
