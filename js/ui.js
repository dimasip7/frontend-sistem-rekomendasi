// Theme and UI functionality
function setupUI() {
    // Theme toggle
    const toggleDesktop = document.getElementById('theme-toggle-desktop');
    const toggleMobile = document.getElementById('theme-toggle-mobile');
    const lightDesk = document.getElementById('theme-toggle-light-icon');
    const darkDesk = document.getElementById('theme-toggle-dark-icon');
    const lightMob = document.getElementById('theme-toggle-light-icon-mobile');
    const darkMob = document.getElementById('theme-toggle-dark-icon-mobile');
    
    // Set initial theme
    const isDark = localStorage.theme === 'dark' || 
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    document.documentElement.classList.toggle('dark', isDark);

    function updateIcons(isDarkMode) {
        lightDesk.classList.toggle('hidden', isDarkMode);
        darkDesk.classList.toggle('hidden', !isDarkMode);
        lightMob.classList.toggle('hidden', isDarkMode);
        darkMob.classList.toggle('hidden', !isDarkMode);
    }
    updateIcons(isDark);

    // Theme toggle handler
    function toggleTheme() {
        const isDarkMode = !document.documentElement.classList.contains('dark');
        document.documentElement.classList.toggle('dark', isDarkMode);
        localStorage.theme = isDarkMode ? 'dark' : 'light';

        updateIcons(isDarkMode);
    }

    if (toggleDesktop) {
        toggleDesktop.addEventListener('click', toggleTheme);
    }

    if (toggleMobile) {
        toggleMobile.addEventListener('click', toggleTheme);
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Mobile menu toggle
    const menuButton = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('flex');
        });
    }
}

export { setupUI };