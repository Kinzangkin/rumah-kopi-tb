import './style.css'

console.log('Rumah Kopi website loaded.');

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');

            // Toggle icons
            const iconMenu = document.getElementById('icon-menu');
            const iconClose = document.getElementById('icon-close');

            if (iconMenu && iconClose) {
                iconMenu.classList.toggle('hidden');
                iconClose.classList.toggle('hidden');
            }
        });
    }
});
