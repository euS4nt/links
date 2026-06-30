document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.animate-up');
    elements.forEach(el => {
        const delay = el.style.getPropertyValue('--delay') || 0;
        el.style.animationDelay = `${delay * 0.15}s`;
        setTimeout(() => el.classList.add('is-visible'), 50);
    });
});
