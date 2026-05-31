const money = new Intl.NumberFormat('pt-AO', {
    style: 'currency', currency: 'AOA', maximumFractionDigits: 0
});

let currentStep = 1;
const cart = [
    { id: 0, name: 'iPhone 15 Pro Max 256GB', variant: 'Titânio Natural', price: 1250000, qty: 1, img: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=200&auto=format&fit=crop' },
    { id: 1, name: 'PlayStation 5 Slim', variant: 'Standard Edition', price: 450000, qty: 1, img: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=200&auto=format&fit=crop' }
];

window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
    }, 100);
});

document.addEventListener('DOMContentLoaded', () => {
    setupTheme();
    renderCart();
    updateSummary();
    setupNavigation();
    setupDeliveryToggle();
    setupPaymentToggle();
    setupQtyButtons();
    setupRemoveButtons();
    setupFormValidation();
});

function setupTheme() {
    const btn = document.getElementById('theme-toggle');
    const icon = btn.querySelector('i');
    const html = document.documentElement;
    const saved = localStorage.getItem('theme');

    if (saved) {
        html.setAttribute('data-theme', saved);
        icon.className = saved === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }

    btn.addEventListener('click', () => {
        const cur = html.getAttribute('data-theme');
        const next = cur === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        icon.className = next === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    });
}

function renderCart() {
    const list = document.getElementById('cart-list');
    list.innerHTML = cart.map(item => `
        <div class="cart-item" data-cart-id="${item.id}">
            <div class="item-img">
                <img src="${item.img}" alt="${item.name}">
            </div>
            <div class="item-details">
                <h3 class="item-title">${item.name}</h3>
                <p class="item-variant">${item.variant}</p>
                <div class="qty-controls">
                    <button class="qty-btn js-qty-down" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
                    <span class="qty-value">${item.qty}</span>
                    <button class="qty-btn js-qty-up" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
            <div class="item-price" data-price="${item.price}">${money.format(item.price * item.qty)}</div>
            <button class="item-remove js-remove-item" data-id="${item.id}" title="Remover"><i class="fa-solid fa-trash-can"></i></button>
        </div>
    `).join('');
}

function updateSummary() {
    const container = document.getElementById('summary-items');
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const count = cart.reduce((sum, item) => sum + item.qty, 0);

    container.innerHTML = cart.map(item => `
        <div class="summary-row text-muted">
            <span>${item.name} × ${item.qty}</span>
            <span>${money.format(item.price * item.qty)}</span>
        </div>
    `).join('');

    document.getElementById('summary-total').textContent = money.format(total);
}

function setupNavigation() {
    const btn = document.getElementById('btn-main-action');

    btn.addEventListener('click', () => {
        if (currentStep === 1) {
            currentStep = 2;
            showStep(2);
        } else if (currentStep === 2) {
            if (!validateForm()) return;
            currentStep = 3;
            showStep(3);
        } else if (currentStep === 3) {
            confirmOrder();
        }
    });
}

function showStep(step) {
    document.querySelectorAll('[data-step-content]').forEach(el => el.style.display = 'none');
    document.querySelector(`[data-step-content="${step}"]`).style.display = 'block';

    document.querySelectorAll('.step-ind').forEach(el => el.classList.remove('active'));
    document.querySelectorAll(`.step-ind[data-step]`).forEach(el => {
        if (parseInt(el.dataset.step) <= step) el.classList.add('active');
    });

    const btn = document.getElementById('btn-main-action');
    if (step < 3) {
        btn.innerHTML = `<i class="fa-solid fa-arrow-right"></i> Continuar`;
    } else {
        btn.innerHTML = `<i class="fa-solid fa-lock"></i> CONFIRMAR PEDIDO`;
    }
}

function setupDeliveryToggle() {
    document.querySelectorAll('.js-delivery-method').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.js-delivery-method').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const method = btn.dataset.method;
            const addressGroup = document.getElementById('field-address-group');
            const municipioGroup = document.getElementById('field-municipio-group');

            if (method === 'loja') {
                addressGroup.style.display = 'none';
                municipioGroup.style.display = 'none';
                document.getElementById('summary-delivery').textContent = 'Recolha na Loja';
            } else {
                addressGroup.style.display = 'block';
                municipioGroup.style.display = 'block';
                document.getElementById('summary-delivery').textContent = 'GRÁTIS';
            }
        });
    });
}

function setupPaymentToggle() {
    document.querySelectorAll('.js-payment-method').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.js-payment-method').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const detail = document.getElementById('payment-detail');
            const method = btn.dataset.method;

            const messages = {
                multicaixa: 'Pagamento seguro via referência Multicaixa Express. Receberá as instruções por email e SMS após confirmação.',
                transferencia: 'Faça a transferência para o IBAN da BrisaShopTech. O prazo de confirmação é de 24h úteis.',
                entrega: 'Pague em dinheiro ou TPA no momento da entrega. Apenas disponível em Luanda.'
            };

            detail.innerHTML = `
                <p><i class="fa-solid fa-circle-check"></i> ${messages[method]}</p>
                <p class="payment-note">Seu pedido só será processado após confirmação do pagamento.</p>
            `;
        });
    });
}

function setupQtyButtons() {
    document.addEventListener('click', (e) => {
        const down = e.target.closest('.js-qty-down');
        const up = e.target.closest('.js-qty-up');

        if (down) {
            const id = parseInt(down.dataset.id);
            const item = cart.find(i => i.id === id);
            if (item && item.qty > 1) item.qty--;
            renderCart();
            updateSummary();
            setupQtyButtons();
            setupRemoveButtons();
        }

        if (up) {
            const id = parseInt(up.dataset.id);
            const item = cart.find(i => i.id === id);
            if (item && item.qty < 99) item.qty++;
            renderCart();
            updateSummary();
            setupQtyButtons();
            setupRemoveButtons();
        }
    });
}

function setupRemoveButtons() {
    document.querySelectorAll('.js-remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const idx = cart.findIndex(i => i.id === id);
            if (idx > -1) cart.splice(idx, 1);
            renderCart();
            updateSummary();
            setupQtyButtons();
            setupRemoveButtons();

            if (cart.length === 0) {
                document.getElementById('cart-list').innerHTML = `
                    <div class="cart-empty">
                        <i class="fa-solid fa-cart-shopping"></i>
                        <p>Carrinho vazio</p>
                        <a href="produtos.html" class="btn-empty">Ver Produtos</a>
                    </div>
                `;
                document.getElementById('btn-main-action').disabled = true;
                document.getElementById('btn-main-action').style.opacity = '0.5';
            } else {
                document.getElementById('btn-main-action').disabled = false;
                document.getElementById('btn-main-action').style.opacity = '1';
            }
        });
    });
}

function validateForm() {
    let valid = true;
    const fields = [
        { id: 'field-name', error: 'Campo obrigatório' },
        { id: 'field-email', error: 'Email inválido', validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
        { id: 'field-phone', error: 'Telefone obrigatório' },
        { id: 'field-province', error: 'Seleccione a província' }
    ];

    const method = document.querySelector('.js-delivery-method.active');
    if (method && method.dataset.method === 'domicilio') {
        fields.push({ id: 'field-address', error: 'Endereço obrigatório' });
    }

    fields.forEach(f => {
        const el = document.getElementById(f.id);
        const errorEl = el.parentElement.querySelector('.field-error');
        if (!el) return;

        const val = el.value.trim();
        const isInvalid = !val || (f.validate && !f.validate(val));

        if (isInvalid) {
            el.classList.add('field-invalid');
            if (errorEl) errorEl.style.display = 'block';
            valid = false;
        } else {
            el.classList.remove('field-invalid');
            if (errorEl) errorEl.style.display = 'none';
        }
    });

    if (!valid) {
        const firstInvalid = document.querySelector('.field-invalid');
        if (firstInvalid) firstInvalid.focus();
    }

    return valid;
}

function setupFormValidation() {
    document.querySelectorAll('#delivery-form input, #delivery-form select, #delivery-form textarea').forEach(el => {
        el.addEventListener('input', () => {
            el.classList.remove('field-invalid');
            const errorEl = el.parentElement.querySelector('.field-error');
            if (errorEl) errorEl.style.display = 'none';
        });
        el.addEventListener('change', () => {
            el.classList.remove('field-invalid');
            const errorEl = el.parentElement.querySelector('.field-error');
            if (errorEl) errorEl.style.display = 'none';
        });
    });
}

function confirmOrder() {
    const orderId = '#BR-' + (8800 + Math.floor(Math.random() * 999));
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const name = document.getElementById('field-name').value.trim() || 'Cliente';
    const email = document.getElementById('field-email').value.trim();
    const phone = document.getElementById('field-phone').value.trim();
    const province = document.getElementById('field-province').value;
    const method = document.querySelector('.js-delivery-method.active');
    const deliveryMethod = method ? method.dataset.method : 'domicilio';
    const payment = document.querySelector('.js-payment-method.active');
    const paymentMethod = payment ? payment.dataset.method : 'multicaixa';

    const paymentLabels = {
        multicaixa: 'Multicaixa Express',
        transferencia: 'Transferência Bancária',
        entrega: 'Pagamento na Entrega'
    };
    const deliveryLabels = {
        domicilio: 'Entrega ao Domicílio',
        loja: 'Recolha na Loja'
    };

    document.getElementById('modal-order-id').textContent = orderId;
    document.getElementById('modal-details').innerHTML = `
        <div class="modal-detail-row"><span>Cliente</span><strong>${name}</strong></div>
        <div class="modal-detail-row"><span>Contacto</span><strong>${email} | ${phone}</strong></div>
        <div class="modal-detail-row"><span>Entrega</span><strong>${deliveryLabels[deliveryMethod]}</strong></div>
        ${deliveryMethod === 'domicilio' ? `<div class="modal-detail-row"><span>Província</span><strong>${province}</strong></div>` : ''}
        <div class="modal-detail-row"><span>Pagamento</span><strong>${paymentLabels[paymentMethod]}</strong></div>
        <div class="modal-detail-row"><span>Total</span><strong class="total-highlight">${money.format(total)}</strong></div>
    `;

    document.getElementById('success-modal').classList.add('is-visible');
}
