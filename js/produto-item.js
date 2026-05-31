// 1. Preloader
        window.addEventListener('load', () => {
            const preloader = document.getElementById('preloader');
            setTimeout(() => {
                preloader.classList.add('hidden');
                document.body.classList.remove('loading');
                
                setTimeout(() => {
                    document.querySelectorAll('.reveal').forEach(el => {
                        if (el.getBoundingClientRect().top < window.innerHeight) {
                            el.classList.add('active');
                        }
                    });
                }, 100);
            }, 600); // RÃ¡pido para pÃ¡ginas de produto
        });

        // 2. AnimaÃ§Ã£o no Scroll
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

        // 3. Tema Claro/Escuro
        const themeToggleBtn = document.getElementById('theme-toggle');
        const themeIcon = themeToggleBtn.querySelector('i');
        const htmlElement = document.documentElement;

        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            htmlElement.setAttribute('data-theme', savedTheme);
            updateIcon(savedTheme);
        }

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
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        }

        // 4. Galeria de Imagens
        function changeImage(element, src) {
            // Atualiza a imagem principal com fade
            const mainImg = document.getElementById('main-product-image');
            mainImg.style.opacity = '0';
            
            setTimeout(() => {
                mainImg.src = src;
                mainImg.style.opacity = '1';
            }, 150);

            // Atualiza o estado ativo na thumbnail
            document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
            element.classList.add('active');
        }

        // 5. SeleÃ§Ã£o de Variantes
        function selectColor(btn, name) {
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('color-name').textContent = name;
        }

        function selectStorage(btn) {
            document.querySelectorAll('.storage-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }

        // 6. Tabs / Separadores
        function openTab(evt, tabId) {
            // Esconder todas as tabs
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            // Remover classe active dos botÃµes
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            // Mostrar a tab selecionada
            document.getElementById(tabId).classList.add('active');
            evt.currentTarget.classList.add('active');
        }


// Extracted inline click handlers
document.querySelectorAll('.js-action-001').forEach((element) => {
    element.addEventListener('click', function(event) { changeImage(this, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600&auto=format&fit=crop') });
});
document.querySelectorAll('.js-action-002').forEach((element) => {
    element.addEventListener('click', function(event) { changeImage(this, 'https://images.unsplash.com/photo-1695048064977-80fb229d4d5d?q=80&w=600&auto=format&fit=crop') });
});
document.querySelectorAll('.js-action-003').forEach((element) => {
    element.addEventListener('click', function(event) { changeImage(this, 'https://images.unsplash.com/photo-1696423737330-811c7501a357?q=80&w=600&auto=format&fit=crop') });
});
document.querySelectorAll('.js-action-004').forEach((element) => {
    element.addEventListener('click', function(event) { changeImage(this, 'https://images.unsplash.com/photo-1697217316174-8b4e74e4c489?q=80&w=600&auto=format&fit=crop') });
});
document.querySelectorAll('.js-action-005').forEach((element) => {
    element.addEventListener('click', function(event) { selectColor(this, 'Natural Titanium') });
});
document.querySelectorAll('.js-action-006').forEach((element) => {
    element.addEventListener('click', function(event) { selectColor(this, 'Blue Titanium') });
});
document.querySelectorAll('.js-action-007').forEach((element) => {
    element.addEventListener('click', function(event) { selectColor(this, 'Black Titanium') });
});
document.querySelectorAll('.js-action-008').forEach((element) => {
    element.addEventListener('click', function(event) { selectStorage(this) });
});
document.querySelectorAll('.js-action-009').forEach((element) => {
    element.addEventListener('click', function(event) { openTab(event, 'descricao') });
});
document.querySelectorAll('.js-action-010').forEach((element) => {
    element.addEventListener('click', function(event) { openTab(event, 'especificacoes') });
});
document.querySelectorAll('.js-action-011').forEach((element) => {
    element.addEventListener('click', function(event) { openTab(event, 'avaliacoes') });
});

