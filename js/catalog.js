const placeholderImages = [
    'https://cdn.midjourney.com/5a29b67b-d7f1-4cd9-b451-7d8dbfe6f7c0/0_2.png',
    'https://cdn.midjourney.com/e313108a-0498-45c0-9c7c-497c11e39af1/0_0.png',
    'https://cdn.midjourney.com/71fd83e7-18a5-4505-8afc-1a7ffd519a2d/0_1.png',
    'https://cdn.midjourney.com/4d8f53d7-8581-4298-8a27-6441dc51b84e/0_2.png',
    'https://cdn.midjourney.com/bfc273bd-484a-4489-92d0-b87935c7326b/0_3.png',
    'https://cdn.midjourney.com/692ae4b7-5cb8-4f7a-b5f6-5f2ccbb7f582/0_3.png',
    'https://cdn.midjourney.com/8db6a190-9111-45bf-b1d2-f39d20f0d984/0_2.png',
    'https://cdn.midjourney.com/4eb6c4f4-f6d9-421f-9568-507ad0488e6e/0_2.png',
    'https://cdn.midjourney.com/e770e13f-83ad-4dfa-b0fc-4015fd896609/0_0.png'
];

const catalogItems = [
    { name: 'AURA-01', eth: 'Nordic', use: 'Cinematic', img: placeholderImages[0], brief: 'High-end cinematic consistency.', price: '$4,800 / license' },
    { name: 'KAI-88', eth: 'Europe', use: 'Action', img: placeholderImages[1], brief: 'Action-forward, dynamic range.', price: '$3,900 / license' },
    { name: 'NOVA-X', eth: 'Mixed', use: 'Fashion', img: placeholderImages[2], brief: 'Global fashion archetype.', price: '$5,200 / license' },
    { name: 'Karin', eth: 'Middle East', use: 'Corporate', img: placeholderImages[3], brief: 'Corporate and lifestyle specialist.', price: '$3,200 / license' },
    { name: 'Adela', eth: 'Latino', use: 'Commercial', img: placeholderImages[4], brief: 'Warm, authentic mass-market appeal.', price: '$3,600 / license' },
    { name: 'LUX-17', eth: 'Scandinavian', use: 'Luxury', img: placeholderImages[5], brief: 'Minimalist luxury editorial.', price: '$5,800 / license' },
    { name: 'RHEA', eth: 'South Asian', use: 'Tech', img: placeholderImages[3], brief: 'Tech-forward spokesperson.', price: '$4,200 / license' },
    { name: 'ONYX-5', eth: 'Afro-Caribbean', use: 'Sports', img: placeholderImages[6], brief: 'High-contrast cinematic profile.', price: '$4,400 / license' },
    { name: 'MIRA', eth: 'East Asian', use: 'Wellness', img: placeholderImages[7], brief: 'Lifestyle retail and wellness.', price: '$3,500 / license' },
    { name: 'VOLT', eth: 'North American', use: 'Sports', img: placeholderImages[5], brief: 'Sports energy, brand-ready.', price: '$4,100 / license' },
    { name: 'ARIA', eth: 'Mediterranean', use: 'Commercial', img: placeholderImages[6], brief: 'Soft light commercial profile.', price: '$3,400 / license' },
    { name: 'ZEN-2', eth: 'East Asian', use: 'Tech', img: placeholderImages[8], brief: 'Clean minimal tech aesthetic.', price: '$4,000 / license' },
    { name: 'AXIS', eth: 'Mixed', use: 'Cinematic', img: placeholderImages[7], brief: 'High contrast studio look.', price: '$4,600 / license' },
    { name: 'LYRA', eth: 'Nordic', use: 'Fashion', img: placeholderImages[0], brief: 'Editorial lighting and symmetry.', price: '$5,000 / license' },
    { name: 'SAGE', eth: 'Latino', use: 'Corporate', img: placeholderImages[4], brief: 'Warm, approachable tone.', price: '$3,300 / license' },
    { name: 'NOVA-2', eth: 'Mixed', use: 'Fashion', img: placeholderImages[2], brief: 'Global campaign versatility.', price: '$5,100 / license' },
    { name: 'DRIFT', eth: 'Europe', use: 'Cinematic', img: placeholderImages[1], brief: 'Neutral cinematic range.', price: '$4,200 / license' },
    { name: 'VANTA', eth: 'Afro-Caribbean', use: 'Luxury', img: placeholderImages[6], brief: 'Bold silhouette definition.', price: '$4,900 / license' },
    { name: 'ELLA', eth: 'Mediterranean', use: 'Beauty', img: placeholderImages[3], brief: 'Soft corporate elegance.', price: '$3,700 / license' },
    { name: 'ION', eth: 'East Asian', use: 'Tech', img: placeholderImages[8], brief: 'Tech keynote presence.', price: '$4,100 / license' },
    { name: 'SOL', eth: 'Latino', use: 'Commercial', img: placeholderImages[4], brief: 'Bright, optimistic persona.', price: '$3,800 / license' },
    { name: 'EMBER', eth: 'Middle East', use: 'Luxury', img: placeholderImages[3], brief: 'Luxury retail focus.', price: '$5,400 / license' },
    { name: 'ECHO', eth: 'Mixed', use: 'Corporate', img: placeholderImages[2], brief: 'Adaptive campaign delivery.', price: '$3,900 / license' },
    { name: 'ALIX', eth: 'Europe', use: 'Lifestyle', img: placeholderImages[1], brief: 'Lifestyle neutral base.', price: '$3,200 / license' },
    { name: 'ORBIT', eth: 'Scandinavian', use: 'Luxury', img: placeholderImages[5], brief: 'Premium fashion edge.', price: '$5,700 / license' },
    { name: 'NOIR', eth: 'Afro-Caribbean', use: 'Cinematic', img: placeholderImages[6], brief: 'High-contrast cinematic.', price: '$4,800 / license' },
    { name: 'PIXEL', eth: 'East Asian', use: 'Tech', img: placeholderImages[8], brief: 'Digital-first aesthetic.', price: '$4,300 / license' },
    { name: 'VIVI', eth: 'Mediterranean', use: 'Beauty', img: placeholderImages[7], brief: 'Beauty and wellness tone.', price: '$3,600 / license' },
    { name: 'RAZE', eth: 'North American', use: 'Sports', img: placeholderImages[5], brief: 'High-energy commercial.', price: '$4,300 / license' }
];

const grid = document.getElementById('catalog-grid');
const pagination = document.getElementById('catalog-pagination');
const ethFilter = document.getElementById('filter-ethnicity');
const useFilter = document.getElementById('filter-use');
const selectedCard = document.getElementById('catalog-selected');
const selectedContent = document.getElementById('catalog-selected-content');
const pageSize = 8;

function getFilteredItems() {
    const eth = ethFilter.value;
    const use = useFilter.value;
    return catalogItems.filter(item => {
        const ethOk = eth === 'all' || item.eth === eth;
        const useOk = use === 'all' || item.use === use;
        return ethOk && useOk;
    });
}

function renderSelected(item) {
    selectedContent.innerHTML = `
        <div class="selected-card__media">
            <img src="${item.img}" alt="${item.name} portrait">
        </div>
        <div class="selected-card__content">
            <h3>${item.name}</h3>
            <p class="selected-card__tag">${item.eth} • ${item.use}</p>
            <p class="selected-card__brief">${item.brief}</p>
            <div class="selected-card__meta">
                <span>Usage</span>
                <strong>${item.use}</strong>
            </div>
            <div class="selected-card__price">
                <span>Price</span>
                <strong>${item.price}</strong>
            </div>
            <button class="btn-solid selected-card__cta" type="button">Use this actor</button>
        </div>
    `;
    selectedCard.classList.add('is-visible');
}

function renderPage(page) {
    const itemsSource = getFilteredItems();
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const items = itemsSource.slice(start, end);
    grid.innerHTML = '';
    items.forEach(item => {
        const card = document.createElement('article');
        card.className = 'catalog-card';
        card.addEventListener('click', () => renderSelected(item));
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name} portrait">
            <div class="catalog-card__body">
                <h3>${item.name}</h3>
                <p class="catalog-eth">${item.eth} • ${item.use}</p>
                <p class="catalog-brief">${item.brief}</p>
                <p class="catalog-price">${item.price}</p>
            </div>
        `;
        grid.appendChild(card);
    });
    pagination.querySelectorAll('.page-btn').forEach(btn => {
        btn.classList.toggle('is-active', Number(btn.dataset.page) === page);
    });
}

function refreshPagination() {
    const total = getFilteredItems().length;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    pagination.querySelectorAll('.page-btn').forEach(btn => {
        const page = Number(btn.dataset.page);
        btn.disabled = page > pages;
        btn.classList.toggle('is-disabled', page > pages);
    });
}

pagination.addEventListener('click', (e) => {
    const btn = e.target.closest('.page-btn');
    if (!btn) return;
    if (btn.disabled) return;
    renderPage(Number(btn.dataset.page));
});

ethFilter.addEventListener('change', () => {
    refreshPagination();
    renderPage(1);
});
useFilter.addEventListener('change', () => {
    refreshPagination();
    renderPage(1);
});

refreshPagination();
renderPage(1);
