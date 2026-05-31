const SUPPLIER_CREDENTIALS = {
    email: 'fornecedor@brisashoptech.ao',
    password: 'FornecedorDemo2026'
};

const supplierStock = [
    {
        name: 'iPhone 15 Pro Max 256GB',
        detail: 'Titanio Natural',
        sku: 'BSP-APL-I15PM-256NT',
        price: '1.100.000 Kz',
        stock: 15,
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=160&auto=format&fit=crop'
    },
    {
        name: 'MacBook Pro 16 M3 Max',
        detail: '36GB RAM, 1TB SSD',
        sku: 'BSP-APL-MBP16M3-361T',
        price: '3.200.000 Kz',
        stock: 5,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=160&auto=format&fit=crop'
    },
    {
        name: 'AirPods Max Space Gray',
        detail: 'Audio premium',
        sku: 'BSP-APL-APM-GRY',
        price: '510.000 Kz',
        stock: 9,
        image: 'https://images.unsplash.com/photo-1606741965429-8d76ff50bb2f?q=80&w=160&auto=format&fit=crop'
    }
];

const supplierAlerts = [
    ['fa-triangle-exclamation', 'Stock Baixo: MacBook Pro', 'Restam apenas 5 unidades no armazem central Brisa.', 'u-style-010'],
    ['fa-circle-check', 'Relatorio de Vendas Disponivel', 'O relatorio consolidado de Maio 2026 ja pode ser descarregado.', 'u-style-007'],
    ['fa-boxes-stacked', 'Reposicao sugerida', 'Enviar mais 20 unidades de iPhone 15 Pro Max ate sexta-feira.', 'u-style-009']
];

const supplierInvoices = [
    ['FAT-SUP-0526-01', 'Lote Apple Premium', 'Emitida', '8.500.000 Kz'],
    ['FAT-SUP-0526-02', 'Acessorios e audio', 'Em validacao', '1.240.000 Kz'],
    ['FAT-SUP-0426-09', 'MacBooks corporativos', 'Pago', '12.800.000 Kz']
];

const supplierModalData = {
    profile: {
        title: 'Apple Angola - Perfil fornecedor',
        body: 'Fornecedor premium com SLA de reposicao em 48h, margem acordada de 12% e prioridade em campanhas de lancamento.',
        meta: ['ID: SUP-APL-LA', 'Contrato: Ativo ate 31/12/2026', 'Categoria: Smartphones, laptops e audio']
    },
    payment: {
        title: 'Proximo pagamento',
        body: 'Pagamento demo previsto para 05 Jun 2026. Inclui vendas liquidadas de 18 a 31 Maio 2026.',
        meta: ['Valor bruto: 9.100.000 Kz', 'Comissao marketplace: 600.000 Kz', 'Liquido fornecedor: 8.500.000 Kz']
    },
    support: {
        title: 'Conversa demo com gestor',
        body: 'Carla Mendes abriu uma solicitacao de reposicao para o lote de MacBooks M3 Max.',
        meta: ['Prioridade: Alta', 'Canal: WhatsApp Business', 'Tempo medio de resposta: 12 min']
    }
};

window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('loading');
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('active'));
    }, 600);
});

document.addEventListener('DOMContentLoaded', () => {
    setupSupplierLogin();
    setupTheme();
    setupMobileMenu();
    setupSupplierModal();
    renderSupplierData();
});

function setupSupplierLogin() {
    const login = document.getElementById('supplier-login');
    const app = document.getElementById('supplier-app');
    const form = document.getElementById('supplier-login-form');
    const error = document.getElementById('supplier-login-error');

    function showApp() {
        login.classList.add('hidden');
        app.classList.add('is-visible');
    }

    if (sessionStorage.getItem('brisa-supplier-demo') === 'true') showApp();

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const email = document.getElementById('supplier-email').value.trim();
        const password = document.getElementById('supplier-password').value.trim();

        if (email === SUPPLIER_CREDENTIALS.email && password === SUPPLIER_CREDENTIALS.password) {
            sessionStorage.setItem('brisa-supplier-demo', 'true');
            showApp();
            return;
        }

        error.classList.add('is-visible');
    });

    document.querySelector('.js-supplier-logout').addEventListener('click', () => {
        sessionStorage.removeItem('brisa-supplier-demo');
        window.location.reload();
    });
}

function setupTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const htmlElement = document.documentElement;
    const savedTheme = localStorage.getItem('supplier-theme');

    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateIcon(savedTheme);
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('supplier-theme', newTheme);
        updateIcon(newTheme);
    });

    function updateIcon(theme) {
        themeIcon.classList.toggle('fa-sun', theme === 'light');
        themeIcon.classList.toggle('fa-moon', theme !== 'light');
    }
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const sidebar = document.getElementById('sidebar');

    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        menuToggle.querySelector('i').classList.toggle('fa-bars');
        menuToggle.querySelector('i').classList.toggle('fa-xmark');
    });
}

function setupSupplierModal() {
    const modal = document.getElementById('supplier-modal');
    const content = document.getElementById('supplier-modal-content');

    document.querySelectorAll('.js-open-supplier-modal').forEach((button) => {
        button.addEventListener('click', () => {
            const data = supplierModalData[button.dataset.modal];
            content.innerHTML = `
                <span class="modal-kicker">Demo fornecedor</span>
                <h2>${data.title}</h2>
                <p>${data.body}</p>
                <ul>${data.meta.map((item) => `<li>${item}</li>`).join('')}</ul>
            `;
            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
        });
    });

    document.getElementById('supplier-modal-close').addEventListener('click', closeSupplierModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) closeSupplierModal();
    });

    function closeSupplierModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
    }
}

function renderSupplierData() {
    document.getElementById('supplier-stock-body').innerHTML = supplierStock.map((item) => `
        <tr>
            <td>
                <div class="prod-cell">
                    <div class="prod-img-td"><img src="${item.image}" alt="${item.name}"></div>
                    <div><div class="u-style-013">${item.name}</div><div class="u-style-002">${item.detail}</div></div>
                </div>
            </td>
            <td>${item.sku}</td>
            <td>${item.price}</td>
            <td class="u-style-014">${item.stock}</td>
            <td><span class="stock-badge ${item.stock <= 5 ? 'stock-low' : 'stock-ok'}">${item.stock <= 5 ? 'Baixo' : 'Estavel'}</span></td>
        </tr>
    `).join('');

    document.getElementById('supplier-alerts').innerHTML = supplierAlerts.map(([icon, title, text, color]) => `
        <div class="alert-item">
            <i class="fa-solid ${icon} alert-icon ${color}"></i>
            <div class="alert-content"><h4>${title}</h4><p>${text}</p></div>
        </div>
    `).join('');

    document.getElementById('supplier-invoices').innerHTML = supplierInvoices.map(([code, title, status, value]) => `
        <button class="invoice-item js-open-supplier-modal" data-modal="payment">
            <div><strong>${code}</strong><span>${title}</span></div>
            <div><em>${status}</em><b>${value}</b></div>
        </button>
    `).join('');

    document.querySelectorAll('#supplier-invoices .js-open-supplier-modal').forEach((button) => {
        button.addEventListener('click', () => document.querySelector('[data-modal="payment"]').click());
    });
}
