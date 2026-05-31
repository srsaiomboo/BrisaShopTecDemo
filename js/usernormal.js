const CLIENT_CREDENTIALS = {
    email: 'cliente@brisashoptech.ao',
    password: 'ClienteDemo2026'
};

function setupLogin() {
    const login = document.getElementById('client-login');
    const app = document.getElementById('client-app');
    const form = document.getElementById('client-login-form');
    const error = document.getElementById('client-login-error');
    const isLogged = sessionStorage.getItem('brisa-client-demo') === 'true';

    function showApp() {
        login.classList.add('hidden');
        app.classList.add('is-visible');
        setTimeout(() => {
            document.querySelectorAll('.reveal').forEach(el => {
                if (el.getBoundingClientRect().top < window.innerHeight) {
                    el.classList.add('active');
                }
            });
        }, 100);
    }

    if (isLogged) showApp();

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const email = document.getElementById('client-email').value.trim();
        const password = document.getElementById('client-password').value.trim();

        if (email === CLIENT_CREDENTIALS.email && password === CLIENT_CREDENTIALS.password) {
            sessionStorage.setItem('brisa-client-demo', 'true');
            showApp();
            return;
        }

        error.classList.add('is-visible');
    });
}

function setupLogout() {
    const logoutBtn = document.querySelector('.nav-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('brisa-client-demo');
            window.location.reload();
        });
    }
}

function setupSidebarNav() {
    const navItems = document.querySelectorAll('.nav-menu .nav-item');
    function setActive(hash) {
        navItems.forEach(item => item.classList.remove('active'));
        const target = hash ? document.querySelector(`.nav-menu a[href="${hash}"]`) : null;
        if (target) target.classList.add('active');
    }
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });
    window.addEventListener('hashchange', () => setActive(window.location.hash));
    setActive(window.location.hash);
}

document.addEventListener('DOMContentLoaded', () => {
    setupLogin();
    setupLogout();
    setupSidebarNav();
});

// --- 1. Preloader ---
        window.addEventListener('load', () => {
            const preloader = document.getElementById('preloader');
            setTimeout(() => {
                preloader.classList.add('hidden');
                document.body.classList.remove('loading');
                
                // Activar reveals quando loader desaparece
                setTimeout(() => {
                    document.querySelectorAll('.reveal').forEach(el => {
                        if (el.getBoundingClientRect().top < window.innerHeight) {
                            el.classList.add('active');
                        }
                    });
                }, 100);
            }, 600); // RÃ¡pido para boa UX de dashboard
        });

        // --- 2. AnimaÃ§Ãµes de Scroll ---
        const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        document.querySelectorAll('.reveal').forEach(el => { observer.observe(el); });

        // --- 3. Tema Claro/Escuro ---
        const themeToggleBtn = document.getElementById('theme-toggle');
        const themeIcon = themeToggleBtn.querySelector('i');
        const htmlElement = document.documentElement;

        // Recuperar tema
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            htmlElement.setAttribute('data-theme', savedTheme);
            updateIcon(savedTheme);
        }

        // Toggle
        themeToggleBtn.addEventListener('click', () => {
            themeIcon.style.transform = 'rotate(360deg)';
            setTimeout(() => { themeIcon.style.transform = 'rotate(0deg)'; }, 300);

            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateIcon(newTheme);
        });

        function updateIcon(theme) {
            if (theme === 'light') {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
            } else {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
            }
        }

