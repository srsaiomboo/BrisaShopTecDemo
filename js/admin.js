const DEMO_CREDENTIALS = {
    email: 'admin@brisashoptech.ao',
    password: 'BrisaDemo2026'
};

const demoProducts = [
    {
        name: 'iPhone 15 Pro Max 256GB Titanio Natural',
        brand: 'Apple',
        sku: 'IP15PM-256-NT',
        price: 1250000,
        stock: 12,
        status: 'Bom',
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=300&auto=format&fit=crop'
    },
    {
        name: 'Samsung Galaxy S24 Ultra 512GB Titanium Black',
        brand: 'Samsung',
        sku: 'SS-S24U-512-TB',
        price: 1180000,
        stock: 3,
        status: 'Baixo',
        image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=300&auto=format&fit=crop'
    },
    {
        name: 'MacBook Pro 16 M3 Max 36GB/1TB',
        brand: 'Apple',
        sku: 'MBP-M3M-16-1TB',
        price: 2450000,
        stock: 0,
        status: 'Esgotado',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=300&auto=format&fit=crop'
    },
    {
        name: 'Sony WH-1000XM5 Wireless Noise Cancelling',
        brand: 'Sony',
        sku: 'SONY-XM5-BLK',
        price: 297500,
        stock: 5,
        status: 'Baixo',
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=300&auto=format&fit=crop'
    },
    {
        name: 'LG OLED C3 55 polegadas 4K Smart TV',
        brand: 'LG',
        sku: 'LG-OLED-C3-55',
        price: 875000,
        stock: 9,
        status: 'Bom',
        image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=300&auto=format&fit=crop'
    },
    {
        name: 'PlayStation 5 Slim Standard Edition',
        brand: 'Sony',
        sku: 'PS5-SLIM-STD',
        price: 450000,
        stock: 7,
        status: 'Bom',
        image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?q=80&w=300&auto=format&fit=crop'
    }
];

const demoOrders = [
    { id: '#BR-9856', customer: 'Joao Silva', product: 'iPhone 15 Pro Max', city: 'Talatona', total: 1250000, status: 'Pago' },
    { id: '#BR-9855', customer: 'Maria Costa', product: 'PlayStation 5 Slim', city: 'Maianga', total: 450000, status: 'Pendente' },
    { id: '#BR-9854', customer: 'Carlos Ngola', product: 'Samsung S24 Ultra', city: 'Kilamba', total: 1180000, status: 'Enviado' },
    { id: '#BR-9853', customer: 'Helena Pedro', product: 'LG OLED C3 55', city: 'Miramar', total: 875000, status: 'Pago' }
];

const demoCustomers = [
    { name: 'Kiela Fernandes', type: 'Cliente VIP', orders: 8, spent: 5250000, initials: 'KF' },
    { name: 'Mauro Afonso', type: 'Empresa', orders: 5, spent: 4100000, initials: 'MA' },
    { name: 'Edna Tavares', type: 'Novo cliente', orders: 2, spent: 1750000, initials: 'ET' }
];

const demoCampaigns = [
    { title: 'Entrega 24h Luanda', metric: '+32% conversao', icon: 'fa-truck-fast' },
    { title: 'Smartphones Premium', metric: '18 pedidos ativos', icon: 'fa-mobile-screen-button' },
    { title: 'Ofertas Smart TV', metric: '12 carrinhos criados', icon: 'fa-tv' }
];

const salesData = {
    '7d': [
        ['Seg', 450000],
        ['Ter', 820000],
        ['Qua', 310000],
        ['Qui', 950000],
        ['Sex', 680000],
        ['Sab', 1200000],
        ['Dom', 890000]
    ],
    mes: [
        ['S1', 3950000],
        ['S2', 4870000],
        ['S3', 5210000],
        ['S4', 5870000]
    ],
    ano: [
        ['Jan', 12200000],
        ['Fev', 14600000],
        ['Mar', 13100000],
        ['Abr', 15800000],
        ['Mai', 17100000],
        ['Jun', 16400000]
    ]
};

const money = new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: 'AOA',
    maximumFractionDigits: 0
});

window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('loading');
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('active'));
    }, 600);
});

document.addEventListener('DOMContentLoaded', () => {
    setupLogin();
    setupTheme();
    setupMobileMenu();
    setupActions();
    renderDashboard();
});

function setupLogin() {
    const login = document.getElementById('demo-login');
    const app = document.getElementById('admin-app');
    const form = document.getElementById('demo-login-form');
    const error = document.getElementById('login-error');
    const isLogged = sessionStorage.getItem('brisa-admin-demo') === 'true';

    function showApp() {
        login.classList.add('hidden');
        app.classList.add('is-visible');
    }

    if (isLogged) showApp();

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const email = document.getElementById('demo-email').value.trim();
        const password = document.getElementById('demo-password').value.trim();

        if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
            sessionStorage.setItem('brisa-admin-demo', 'true');
            showApp();
            return;
        }

        error.classList.add('is-visible');
    });
}

function setupTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const htmlElement = document.documentElement;
    const savedTheme = localStorage.getItem('admin-theme');

    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateIcon(savedTheme);
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('admin-theme', newTheme);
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

function setupActions() {
    document.querySelector('.js-logout').addEventListener('click', () => {
        sessionStorage.removeItem('brisa-admin-demo');
        window.location.reload();
    });

    document.querySelector('.js-scroll-inventory').addEventListener('click', () => {
        document.getElementById('inventario').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('low-stock-filter').addEventListener('click', () => {
        renderInventory(demoProducts.filter((product) => product.stock <= 5));
    });

    document.getElementById('admin-search').addEventListener('input', (event) => {
        const term = event.target.value.toLowerCase();
        const products = demoProducts.filter((product) => {
            return [product.name, product.brand, product.sku].some((value) => value.toLowerCase().includes(term));
        });
        renderInventory(products);
    });

    document.getElementById('period-select').addEventListener('change', (event) => {
        renderChart(event.target.value);
    });

    document.getElementById('inventory-body').addEventListener('click', (event) => {
        const viewButton = event.target.closest('.js-view-product');
        if (viewButton) window.location.href = 'produto-item.html';
    });
}

function renderDashboard() {
    renderKpis();
    renderChart('7d');
    renderOrders();
    renderInventory(demoProducts);
    renderCustomers();
    renderCampaigns();
}

function renderKpis() {
    const monthlyRevenue = demoOrders.reduce((sum, order) => sum + order.total, 0);
    const lowStock = demoProducts.filter((product) => product.stock > 0 && product.stock <= 5).length;
    const pending = demoOrders.filter((order) => order.status === 'Pendente').length;

    const cards = [
        ['RECEITA TOTAL (ESTE MES)', money.format(monthlyRevenue), '12.5% vs mes passado', 'up', 'fa-money-bill-wave icon-vendas'],
        ['PEDIDOS PENDENTES', pending.toString(), '3 novos na ultima hora', 'down', 'fa-cart-shopping icon-pedidos'],
        ['ALERTAS DE STOCK BAIXO', lowStock.toString(), 'Requer atencao imediata', 'down u-style-009', 'fa-triangle-exclamation icon-produtos'],
        ['NOVOS CLIENTES (ESTE MES)', '85', '8.2% vs mes passado', 'up', 'fa-users icon-clientes']
    ];

    document.getElementById('kpi-grid').innerHTML = cards.map(([label, value, change, status, icon]) => `
        <div class="kpi-card">
            <div class="kpi-header">
                <span>${label}</span>
                <i class="fa-solid ${icon}"></i>
            </div>
            <h3>${value}</h3>
            <div class="kpi-change ${status}"><i class="fa-solid fa-caret-up"></i> ${change}</div>
        </div>
    `).join('');
}

function renderChart(period) {
    const data = salesData[period];
    const max = Math.max(...data.map((item) => item[1]));

    document.getElementById('sales-chart').innerHTML = data.map(([label, value], index) => {
        const height = Math.max(18, Math.round((value / max) * 100));
        return `
            <div class="chart-bar-wrapper">
                <div class="chart-bar" style="height:${height}%" data-value="${compactMoney(value)}"></div>
                <span class="chart-label">${label}</span>
            </div>
        `;
    }).join('');
}

function renderOrders() {
    document.getElementById('recent-orders').innerHTML = demoOrders.map((order) => `
        <div class="order-item-admin">
            <div class="order-info-admin">
                <h4>${order.id} - ${order.customer}</h4>
                <p>${order.product} - ${order.city}</p>
            </div>
            <div class="order-meta-admin">
                <span class="order-price-admin">${money.format(order.total)}</span>
                <span class="badge-status ${statusClass(order.status)}">${order.status}</span>
            </div>
        </div>
    `).join('');
}

function renderInventory(products) {
    document.getElementById('inventory-body').innerHTML = products.map((product) => `
        <tr>
            <td>
                <div class="prod-cell">
                    <div class="prod-img-td"><img src="${product.image}" alt="${product.name}"></div>
                    <div>
                        <div class="prod-name-td">${product.name}</div>
                        <div class="prod-sku-td">${product.brand}</div>
                    </div>
                </div>
            </td>
            <td>${product.sku}</td>
            <td>${money.format(product.price)}</td>
            <td class="u-style-014">${product.stock}</td>
            <td><span class="stock-badge ${stockClass(product.stock)}">${stockLabel(product.stock)}</span></td>
            <td>
                <div class="actions-td">
                    <button title="Editar"><i class="fa-solid fa-pen"></i></button>
                    <button class="js-view-product" title="Ver produto"><i class="fa-solid fa-eye"></i></button>
                    <button class="u-style-015" title="Remover"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
}

function renderCustomers() {
    document.getElementById('customer-list').innerHTML = demoCustomers.map((customer) => `
        <div class="customer-item">
            <div class="avatar-sm">${customer.initials}</div>
            <div>
                <h3>${customer.name}</h3>
                <p>${customer.type} - ${customer.orders} encomendas</p>
            </div>
            <strong>${money.format(customer.spent)}</strong>
        </div>
    `).join('');
}

function renderCampaigns() {
    document.getElementById('campaign-list').innerHTML = demoCampaigns.map((campaign) => `
        <div class="campaign-item">
            <i class="fa-solid ${campaign.icon}"></i>
            <div>
                <h3>${campaign.title}</h3>
                <p>${campaign.metric}</p>
            </div>
        </div>
    `).join('');
}

function compactMoney(value) {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    return `${Math.round(value / 1000)}k`;
}

function statusClass(status) {
    return {
        Pago: 'status-pago',
        Pendente: 'status-pendente',
        Enviado: 'status-enviado'
    }[status] || 'status-pendente';
}

function stockClass(stock) {
    if (stock === 0) return 'stock-out';
    if (stock <= 5) return 'stock-low';
    return 'stock-high';
}

function stockLabel(stock) {
    if (stock === 0) return 'Esgotado';
    if (stock <= 5) return 'Baixo';
    return 'Bom';
}
