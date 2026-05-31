const money = new Intl.NumberFormat('pt-AO', {
    style: 'currency', currency: 'AOA', maximumFractionDigits: 0
});
const compact = (v) => v >= 1000000 ? `${(v / 1000000).toFixed(1)}M` : v >= 1000 ? `${Math.round(v / 1000)}k` : v;

const demoData = {
    kpis: {
        receita: 5420000,
        pedidos: 184,
        clientes: 1250,
        conversao: 3.2
    },
    vendas: {
        '7d': [
            { label: 'Seg', value: 420000 },
            { label: 'Ter', value: 780000 },
            { label: 'Qua', value: 350000 },
            { label: 'Qui', value: 910000 },
            { label: 'Sex', value: 650000 },
            { label: 'Sáb', value: 1150000 },
            { label: 'Dom', value: 850000 }
        ],
        mes: [
            { label: 'S1', value: 3850000 },
            { label: 'S2', value: 4720000 },
            { label: 'S3', value: 5180000 },
            { label: 'S4', value: 5420000 }
        ],
        ano: [
            { label: 'Jan', value: 11800000 },
            { label: 'Fev', value: 14200000 },
            { label: 'Mar', value: 12800000 },
            { label: 'Abr', value: 15500000 },
            { label: 'Mai', value: 16800000 },
            { label: 'Jun', value: 16100000 }
        ]
    },
    topProducts: [
        { rank: 1, name: 'iPhone 15 Pro Max 256GB', brand: 'Apple', sales: 47, revenue: 58750000 },
        { rank: 2, name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', sales: 38, revenue: 44840000 },
        { rank: 3, name: 'MacBook Pro 14" M3 Pro', brand: 'Apple', sales: 22, revenue: 53900000 },
        { rank: 4, name: 'Sony WH-1000XM5', brand: 'Sony', sales: 31, revenue: 9222500 },
        { rank: 5, name: 'LG OLED C3 55" 4K', brand: 'LG', sales: 18, revenue: 15750000 }
    ],
    geo: [
        { city: 'Talatona', pct: 28 },
        { city: 'Maianga', pct: 22 },
        { city: 'Kilamba', pct: 18 },
        { city: 'Miramar', pct: 15 },
        { city: 'Ingombota', pct: 10 },
        { city: 'Outros', pct: 7 }
    ],
    orders: [
        { id: '#BR-9856', customer: 'João Silva', product: 'iPhone 15 Pro Max', total: 1250000 },
        { id: '#BR-9855', customer: 'Maria Costa', product: 'PlayStation 5 Slim', total: 450000 },
        { id: '#BR-9854', customer: 'Carlos Ngola', product: 'Samsung S24 Ultra', total: 1180000 },
        { id: '#BR-9853', customer: 'Helena Pedro', product: 'LG OLED C3 55"', total: 875000 },
        { id: '#BR-9852', customer: 'António Lopes', product: 'MacBook Pro 14"', total: 2450000 }
    ],
    categories: [
        { name: 'Smartphones', icon: 'fa-mobile-screen', pct: 38, color: '#ffd400' },
        { name: 'Laptops', icon: 'fa-laptop', pct: 24, color: '#3b82f6' },
        { name: 'Áudio', icon: 'fa-headphones', pct: 16, color: '#10b981' },
        { name: 'Smart TVs', icon: 'fa-tv', pct: 12, color: '#ef4444' },
        { name: 'Gaming', icon: 'fa-gamepad', pct: 10, color: '#8b5cf6' }
    ],
    crescimento: [
        { label: 'Jul', value: 8200000 },
        { label: 'Ago', value: 9400000 },
        { label: 'Set', value: 10500000 },
        { label: 'Out', value: 11800000 },
        { label: 'Nov', value: 13200000 },
        { label: 'Dez', value: 15800000 },
        { label: 'Jan', value: 11800000 },
        { label: 'Fev', value: 14200000 },
        { label: 'Mar', value: 12800000 },
        { label: 'Abr', value: 15500000 },
        { label: 'Mai', value: 16800000 },
        { label: 'Jun', value: 16100000 }
    ],
    customers: [
        { name: 'Kiela Fernandes', type: 'Cliente VIP', orders: 8, spent: 5250000, initials: 'KF' },
        { name: 'Mauro Afonso', type: 'Empresa Tech', orders: 5, spent: 4100000, initials: 'MA' },
        { name: 'Edna Tavares', type: 'Cliente Recorrente', orders: 3, spent: 1750000, initials: 'ET' },
        { name: 'Samuel Dias', type: 'Revendedor', orders: 12, spent: 8900000, initials: 'SD' }
    ],
    goals: [
        { label: 'Receita Q2', current: 16100000, target: 20000000 },
        { label: 'Clientes Novos', current: 85, target: 120 },
        { label: 'Encomendas', current: 184, target: 250 }
    ],
    stockAlerts: [
        { name: 'Samsung S24 Ultra 512GB', qty: 3, status: 'warning' },
        { name: 'Sony WH-1000XM5', qty: 5, status: 'warning' },
        { name: 'MacBook Pro 16 M3 Max', qty: 1, status: 'danger' },
        { name: 'AirPods Pro 2nd Gen', qty: 2, status: 'danger' }
    ]
};

window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('loading');
    }, 700);
});

document.addEventListener('DOMContentLoaded', () => {
    setupLogin();
    setupTheme();
    setupFullscreen();
    setupResetLayout();
    setupDragAndDrop();
    setupPeriodSelect();
    enterDashboard();
});

function setupLogin() {
    const login = document.getElementById('demo-login');
    const app = document.getElementById('dashboard-app');
    const btn = document.getElementById('enter-dashboard');
    const isEntered = sessionStorage.getItem('brisa-dados-demo') === 'true';

    function show() {
        login.classList.add('hidden');
        app.classList.add('is-visible');
        setTimeout(() => {
            renderAll();
            setTimeout(() => animateBars(), 100);
        }, 100);
    }

    if (isEntered) show();

    btn.addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.setItem('brisa-dados-demo', 'true');
        show();
    });

    document.getElementById('btn-logout').addEventListener('click', () => {
        sessionStorage.removeItem('brisa-dados-demo');
        window.location.reload();
    });
}

function enterDashboard() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && document.activeElement === document.getElementById('enter-dashboard')) {
            document.getElementById('enter-dashboard').click();
        }
    });
}

function renderAll() {
    renderKpis();
    renderChart('mes');
    renderTopProducts();
    renderGeo();
    renderOrders();
    renderCategories();
    renderGrowth();
    renderCustomers();
    renderGoals();
    renderStockAlerts();
}

function renderKpis() {
    const { receita, pedidos, clientes, conversao } = demoData.kpis;
    document.getElementById('kpi-receita').textContent = money.format(receita);
    document.getElementById('kpi-pedidos').textContent = pedidos;
    document.getElementById('kpi-clientes').textContent = clientes;
    document.getElementById('kpi-conversao').textContent = `${conversao}%`;
}

function renderChart(period) {
    const data = demoData.vendas[period];
    if (!data) return;
    const max = Math.max(...data.map(d => d.value));
    const area = document.getElementById('chart-area');
    area.innerHTML = data.map(d => {
        const h = Math.max(6, Math.round((d.value / max) * 100));
        return `<div class="chart-col">
            <div class="chart-bar" style="height:${h}%" data-value="${compact(d.value)}"></div>
            <span class="chart-label">${d.label}</span>
        </div>`;
    }).join('');
}

function renderTopProducts() {
    const el = document.getElementById('top-products');
    el.innerHTML = demoData.topProducts.map(p => `
        <div class="product-item">
            <div class="product-rank">${p.rank}</div>
            <div class="product-info">
                <h4>${p.name}</h4>
                <p>${p.brand} • ${p.sales} vendas</p>
            </div>
            <div class="product-stat">
                <strong>${money.format(p.revenue)}</strong>
                <span>receita</span>
            </div>
        </div>
    `).join('');
}

function renderGeo() {
    const el = document.getElementById('geo-distribution');
    const max = Math.max(...demoData.geo.map(g => g.pct));
    el.innerHTML = demoData.geo.map(g => {
        const w = Math.max(4, Math.round((g.pct / max) * 100));
        return `<div class="geo-item">
            <span class="geo-name">${g.city}</span>
            <div class="geo-bar-track">
                <div class="geo-bar-fill" style="width:${w}%"></div>
            </div>
            <span class="geo-pct">${g.pct}%</span>
        </div>`;
    }).join('');
}

function renderOrders() {
    const el = document.getElementById('recent-orders');
    el.innerHTML = demoData.orders.map(o => `
        <div class="order-mini">
            <span class="order-id">${o.id}</span>
            <div class="order-info">
                <h4>${o.product}</h4>
                <p>${o.customer}</p>
            </div>
            <span class="order-amount">${money.format(o.total)}</span>
        </div>
    `).join('');
}

function renderCategories() {
    const el = document.getElementById('category-breakdown');
    const max = Math.max(...demoData.categories.map(c => c.pct));
    el.innerHTML = `<div class="category-list">${demoData.categories.map(c => {
        const w = Math.max(4, Math.round((c.pct / max) * 100));
        return `<div class="cat-item">
            <div class="cat-icon"><i class="fa-solid ${c.icon}"></i></div>
            <div class="cat-info">
                <h4>${c.name}</h4>
                <div class="cat-bar"><span style="width:${w}%;background:${c.color}"></span></div>
            </div>
            <span class="cat-pct">${c.pct}%</span>
        </div>`;
    }).join('')}</div>`;
}

function renderGrowth() {
    const data = demoData.crescimento;
    const max = Math.max(...data.map(d => d.value));
    const el = document.getElementById('growth-chart');
    el.innerHTML = data.map(d => {
        const h = Math.max(6, Math.round((d.value / max) * 100));
        return `<div class="chart-col">
            <div class="chart-bar" style="height:${h}%" data-value="${compact(d.value)}"></div>
            <span class="chart-label">${d.label}</span>
        </div>`;
    }).join('');
}

function renderCustomers() {
    const el = document.getElementById('top-customers');
    el.innerHTML = demoData.customers.map(c => `
        <div class="customer-item">
            <div class="customer-avatar">${c.initials}</div>
            <div class="customer-info">
                <h4>${c.name}</h4>
                <p>${c.type} • ${c.orders} encomendas</p>
            </div>
            <span class="customer-spent">${money.format(c.spent)}</span>
        </div>
    `).join('');
}

function renderGoals() {
    const el = document.getElementById('goals-display');
    el.innerHTML = `<div class="goals-grid">${demoData.goals.map(g => {
        const pct = Math.min(100, Math.round((g.current / g.target) * 100));
        return `<div class="goal-item">
            <div class="goal-header">
                <span>${g.label}</span>
                <strong>${pct}%</strong>
            </div>
            <div class="goal-track">
                <div class="goal-fill" style="width:${pct}%"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.7rem;color:var(--text-muted)">
                <span>${g.label === 'Clientes Novos' ? g.current : money.format(g.current)}</span>
                <span>${g.label === 'Clientes Novos' ? 'Meta: ' + g.target : 'Meta: ' + money.format(g.target)}</span>
            </div>
        </div>`;
    }).join('')}</div>`;
}

function renderStockAlerts() {
    const el = document.getElementById('stock-alerts');
    el.innerHTML = demoData.stockAlerts.map(s => `
        <div class="stock-item">
            <div class="stock-icon ${s.status}">
                <i class="fa-solid fa-box"></i>
            </div>
            <div class="stock-info">
                <h4>${s.name}</h4>
                <p>Stock baixo • reposição necessária</p>
            </div>
            <span class="stock-qty ${s.status}">${s.qty} un.</span>
        </div>
    `).join('');
}

function animateBars() {
    document.querySelectorAll('.chart-bar, .geo-bar-fill, .goal-fill, .cat-bar span').forEach(el => {
        if (el.style.width) {
            const w = el.style.width;
            el.style.width = '0%';
            setTimeout(() => el.style.width = w, 50);
        }
        if (el.style.height && el.classList.contains('chart-bar')) {
            const h = el.style.height;
            el.style.height = '0%';
            setTimeout(() => el.style.height = h, 50);
        }
    });
}

function setupTheme() {
    const btn = document.getElementById('theme-toggle-dash');
    const icon = btn.querySelector('i');
    const html = document.documentElement;
    const saved = localStorage.getItem('dados-theme');

    if (saved) {
        html.setAttribute('data-theme', saved);
        icon.className = saved === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }

    btn.addEventListener('click', () => {
        const cur = html.getAttribute('data-theme');
        const next = cur === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('dados-theme', next);
        icon.className = next === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        showToast(next === 'light' ? 'Modo claro activo' : 'Modo escuro activo');
    });
}

function setupFullscreen() {
    const btn = document.getElementById('fullscreen-toggle');
    const icon = btn.querySelector('i');

    btn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
            icon.className = 'fa-solid fa-compress';
        } else {
            document.exitFullscreen().catch(() => {});
            icon.className = 'fa-solid fa-expand';
        }
    });

    document.addEventListener('fullscreenchange', () => {
        icon.className = document.fullscreenElement
            ? 'fa-solid fa-compress'
            : 'fa-solid fa-expand';
    });
}

function setupResetLayout() {
    document.getElementById('reset-layout').addEventListener('click', () => {
        const grid = document.getElementById('widget-grid');
        const widgets = [...grid.querySelectorAll('.widget')];
        widgets.sort((a, b) => {
            const order = ['vendas', 'produtos', 'geografia', 'pedidos', 'categorias', 'crescimento', 'clientes', 'metas', 'stock'];
            return order.indexOf(a.dataset.widget) - order.indexOf(b.dataset.widget);
        });
        widgets.forEach(w => grid.appendChild(w));
        localStorage.removeItem('dados-widget-order');
        showToast('Disposição reposta ao original');
    });
}

function setupDragAndDrop() {
    const grid = document.getElementById('widget-grid');
    let dragEl = null;
    let clone = null;
    let offsetX = 0, offsetY = 0;

    const savedOrder = localStorage.getItem('dados-widget-order');
    if (savedOrder) {
        try {
            const order = JSON.parse(savedOrder);
            const widgets = grid.querySelectorAll('.widget');
            const map = {};
            widgets.forEach(w => { map[w.dataset.widget] = w; });
            order.forEach(key => {
                if (map[key]) grid.appendChild(map[key]);
            });
        } catch (e) {}
    }

    grid.addEventListener('mousedown', (e) => {
        const widget = e.target.closest('.widget');
        if (!widget) return;
        if (e.target.closest('.widget-header h2') || e.target.closest('.widget-header')) {
            if (e.target.closest('select') || e.target.closest('a') || e.target.closest('button')) return;
            dragEl = widget;
            const rect = dragEl.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
            clone = dragEl.cloneNode(true);
            clone.style.position = 'fixed';
            clone.style.width = rect.width + 'px';
            clone.style.pointerEvents = 'none';
            clone.style.zIndex = 1000;
            clone.style.opacity = '0.85';
            clone.style.transform = 'rotate(2deg) scale(1.02)';
            clone.style.left = (e.clientX - offsetX) + 'px';
            clone.style.top = (e.clientY - offsetY) + 'px';
            clone.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5)';
            clone.style.borderRadius = getComputedStyle(dragEl).borderRadius;
            clone.style.background = getComputedStyle(dragEl).background;
            document.body.appendChild(clone);
            dragEl.classList.add('dragging');
            e.preventDefault();
        }
    });

    document.addEventListener('mousemove', (e) => {
        if (!clone || !dragEl) return;
        clone.style.left = (e.clientX - offsetX) + 'px';
        clone.style.top = (e.clientY - offsetY) + 'px';

        const widgets = grid.querySelectorAll('.widget:not(.dragging)');
        let target = null;
        widgets.forEach(w => {
            const r = w.getBoundingClientRect();
            if (e.clientX >= r.left && e.clientX <= r.right &&
                e.clientY >= r.top && e.clientY <= r.bottom) {
                target = w;
            }
        });
        widgets.forEach(w => w.classList.remove('drag-over'));
        if (target) target.classList.add('drag-over');
    });

    document.addEventListener('mouseup', (e) => {
        if (!dragEl || !clone) return;
        document.querySelectorAll('.widget').forEach(w => w.classList.remove('drag-over'));

        const widgets = grid.querySelectorAll('.widget:not(.dragging)');
        let target = null;
        widgets.forEach(w => {
            const r = w.getBoundingClientRect();
            if (e.clientX >= r.left && e.clientX <= r.right &&
                e.clientY >= r.top && e.clientY <= r.bottom) {
                target = w;
            }
        });

        if (target && target !== dragEl) {
            const targetRect = target.getBoundingClientRect();
            const dragRect = dragEl.getBoundingClientRect();
            const dragCenterY = dragRect.top + dragRect.height / 2;
            const targetCenterY = targetRect.top + targetRect.height / 2;

            if (dragCenterY < targetCenterY) {
                grid.insertBefore(dragEl, target.nextSibling);
            } else {
                grid.insertBefore(dragEl, target);
            }

            saveWidgetOrder();
            showToast('Widget movido com sucesso');
        }

        dragEl.classList.remove('dragging');
        if (clone.parentNode) clone.parentNode.removeChild(clone);
        dragEl = null;
        clone = null;
    });
}

function saveWidgetOrder() {
    const grid = document.getElementById('widget-grid');
    const order = [...grid.querySelectorAll('.widget')].map(w => w.dataset.widget);
    localStorage.setItem('dados-widget-order', JSON.stringify(order));
}

function setupPeriodSelect() {
    document.getElementById('period-select').addEventListener('change', (e) => {
        renderChart(e.target.value);
        setTimeout(() => animateBars(), 50);
    });
}

function showToast(msg) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${msg}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(60px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}
