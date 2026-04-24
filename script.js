const tovary = [
    { id: 1, kategory: 'makeup', podkat: 'face', name: 'Dior Foundation', name_kz: 'Dior тональді кремі', name_en: 'Dior Foundation', price: 21000, oldPrice: 24000, isSale: true, img: 'image/dior.jpg' },
    { id: 12, kategory: 'makeup', podkat: 'face', name: 'Rare Beauty Blush', name_kz: 'Rare Beauty опасы', name_en: 'Rare Beauty Blush', price: 16000, img: 'image/rare beauty.jpg' },
    { id: 34, kategory: 'makeup', podkat: 'face', name: 'Пудра Laura Mercier', name_kz: 'Laura Mercier опасы', name_en: 'Laura Mercier Powder', price: 24000, img: 'image/laura.jpg' },
    { id: 40, kategory: 'makeup', podkat: 'face', name: 'Консилер Tarte Shape Tape', name_kz: 'Tarte консилері', name_en: 'Tarte Shape Tape', price: 14500, img: 'image/tarte.jpg' },
    { id: 41, kategory: 'makeup', podkat: 'face', name: "Праймер Charlotte Tilbury", name_kz: "Charlotte Tilbury праймері", name_en: "Hollywood Flawless Filter", price: 28000, img: 'image/ct_filter.jpg' },
    { id: 8, kategory: 'makeup', podkat: 'lips', name: 'Dior Lip Shine', name_kz: 'Dior ерін далабы', name_en: 'Dior Lip Shine', price: 22000, img: 'image/dior-lip.jpg' },
    { id: 21, kategory: 'makeup', podkat: 'lips', name: 'Trend Lip Kit', name_kz: 'Ерінге арналған жиынтық', name_en: 'Trend Lip Kit', price: 12000, img: 'image/lip kit.jpg' },
    { id: 35, kategory: 'makeup', podkat: 'lips', name: 'Масло для губ Clarins', name_kz: 'Clarins ерін майы', name_en: 'Clarins Lip Oil', price: 13500, img: 'image/clarins_oil.jpg' },
    { id: 42, kategory: 'makeup', podkat: 'lips', name: "Помада MAC Matte", name_kz: "MAC ерін далабы", name_en: "MAC Matte Lipstick", price: 11000, img: 'image/mac_lips.jpg' },
    { id: 43, kategory: 'makeup', podkat: 'lips', name: "Блеск Fenty Beauty", name_kz: "Fenty Beauty жылтырағы", name_en: "Fenty Gloss Bomb", price: 14000, img: 'image/fenty_gloss.jpg' },
    { id: 5, kategory: 'makeup', podkat: 'eyes', name: 'Тушь MAC', name_kz: 'MAC тушы', name_en: 'MAC Mascara', price: 12000, img: 'image/mac.jpg' },
    { id: 13, kategory: 'makeup', podkat: 'eyes', name: 'Huda Palette', name_kz: 'Huda бояулар жинағы', name_en: 'Huda Palette', price: 30000, oldPrice: 34000, isSale: true, img: 'image/huda.jpg' },
    { id: 36, kategory: 'makeup', podkat: 'eyes', name: 'Подводка Tom Ford', name_kz: 'Tom Ford контурлағышы', name_en: 'Tom Ford Eyeliner', price: 28000, img: 'image/tf_liner.jpg' },
    { id: 44, kategory: 'makeup', podkat: 'eyes', name: "Тени Urban Decay Naked", name_kz: "Urban Decay бояулары", name_en: "Naked Palette", price: 32000, img: 'image/ud_naked.jpg' },
    { id: 45, kategory: 'makeup', podkat: 'eyes', name: "Карандаш для бровей ABH", name_kz: "ABH қас қарындашы", name_en: "Anastasia Brow Wiz", price: 12500, img: 'image/abh_brow.jpg' },
    { id: 101, kategory: 'care', podkat: 'face-care', name: 'Крем Aravia', name_kz: 'Aravia кремі', name_en: 'Aravia Cream', price: 7500, img: 'image/aravia.jpg' },
    { id: 106, kategory: 'care', podkat: 'face-care', name: 'Тоник Pixi', name_kz: 'Pixi тонигі', name_en: 'Pixi Tonic', price: 9000, img: 'image/pixi.jpg' },
    { id: 109, kategory: 'care', podkat: 'face-care', name: 'The Ordinary HA', name_kz: 'Ordinary сарысуы', name_en: 'The Ordinary HA', price: 7000, img: 'image/ordinary.jpg' },
    { id: 114, kategory: 'care', podkat: 'face-care', name: 'La Mer Cream', name_kz: 'La Mer кремі', name_en: 'La Mer Cream', price: 115000, img: 'image/lamer.jpg' },
    { id: 115, kategory: 'care', podkat: 'face-care', name: 'Laneige Mask', name_kz: 'Laneige маскасы', name_en: 'Laneige Mask', price: 14500, img: 'image/laneige.jpg' },
    { id: 137, kategory: 'care', podkat: 'face-care', name: 'Estee Lauder Night', name_kz: 'Estee Lauder түнгі', name_en: 'Night Repair', price: 48000, img: 'image/estee.jpg' },
    { id: 116, kategory: 'care', podkat: 'body', name: 'CeraVe Gel', name_kz: 'CeraVe гелі', name_en: 'CeraVe Gel', price: 8500, img: 'image/cerave.jpg' },
    { id: 138, kategory: 'care', podkat: 'body', name: 'Скраб Rituals', name_kz: 'Rituals скрабы', name_en: 'Rituals Body Scrub', price: 11000, img: 'image/rituals.jpg' },
    { id: 146, kategory: 'care', podkat: 'body', name: "Лосьон Sol de Janeiro", name_kz: "Sol de Janeiro лосьоны", name_en: "Bum Bum Cream", price: 22000, img: 'image/sol_j.jpg' },
    { id: 147, kategory: 'care', podkat: 'body', name: "Масло для тела Bio-Oil", name_kz: "Bio-Oil майы", name_en: "Bio-Oil Body", price: 6500, img: 'image/bio_oil.jpg' },
    { id: 148, kategory: 'care', podkat: 'body', name: "Крем для рук Chanel", name_kz: "Chanel қол кремі", name_en: "Chanel Hand Cream", price: 29000, img: 'image/chanel_hand.jpg' },
    { id: 23, kategory: 'care', podkat: 'spf', name: 'Beauty of Joseon SPF', name_kz: 'Joseon SPF кремі', name_en: 'Beauty of Joseon SPF', price: 7800, isSale: true, oldPrice: 9500, img: 'image/spf1.jpg' },
    { id: 39, kategory: 'care', podkat: 'spf', name: 'La Roche-Posay SPF', name_kz: 'La Roche-Posay SPF', name_en: 'LRP Anthelios', price: 9800, img: 'image/lrp_spf.jpg' },
    { id: 49, kategory: 'care', podkat: 'spf', name: "Shiseido Expert Sun", name_kz: "Shiseido SPF", name_en: "Shiseido SPF 50", price: 18500, img: 'image/shiseido_spf.jpg' },
    { id: 50, kategory: 'care', podkat: 'spf', name: "SPF Стик Abib", name_kz: "Abib SPF стигі", name_en: "Abib Quick Sunstick", price: 8200, img: 'image/abib_spf.jpg' },
    { id: 51, kategory: 'care', podkat: 'spf', name: "SPF Dr.Ceuracle", name_kz: "Ceuracle SPF", name_en: "Ceuracle Cica SPF", price: 11000, img: 'image/ceuracle_spf.jpg' },
    { id: 3, kategory: 'perfume', podkat: 'niche', name: 'Byredo Ghost', name_kz: 'Byredo Ghost', name_en: 'Byredo Ghost', price: 95000, img: 'image/byredo.jpg' },
    { id: 7, kategory: 'perfume', podkat: 'niche', name: 'Baccarat Rouge 540', name_kz: 'Baccarat 540', name_en: 'Baccarat 540', price: 130000, oldPrice: 150000, isSale: true, img: 'image/baccarad.jpg' },
    { id: 10, kategory: 'perfume', podkat: 'woman', name: 'TF Lost Cherry', name_kz: 'TF Lost Cherry', name_en: 'TF Lost Cherry', price: 125000, img: 'image/tf cherry.jpg' },
    { id: 11, kategory: 'perfume', podkat: 'woman', name: 'Chanel No.5', name_kz: 'Chanel No.5', name_en: 'Chanel No.5', price: 82000, img: 'image/chanel5.jpg' },
    { id: 24, kategory: 'perfume', podkat: 'man', name: 'Bleu de Chanel', name_kz: 'Bleu de Chanel', name_en: 'Bleu de Chanel', price: 62000, img: 'image/bleu.jpg' },
    { id: 32, kategory: 'vits', name: 'Омега-3 Solgar', name_kz: 'Solgar Омега-3', name_en: 'Solgar Omega-3', price: 12500, img: 'image/solgar.jpg' },
    { id: 33, kategory: 'vits', name: 'Коллаген Powder', name_kz: 'Коллаген ұнтағы', name_en: 'Collagen Powder', price: 15000, img: 'image/collagen.jpg' },
    { id: 52, kategory: 'vits', name: "Витамин D3 5000", name_kz: "D3 дәрумені", name_en: "Vitamin D3 Now", price: 5500, img: 'image/now_d3.jpg' },
    { id: 53, kategory: 'vits', name: "Магний B6", name_kz: "Магний B6", name_en: "Magnesium B6", price: 8000, img: 'image/magnesium.jpg' },
    { id: 54, kategory: 'vits', name: "Цинк Solgar", name_kz: "Solgar Цинк", name_en: "Solgar Zinc", price: 7200, img: 'image/zinc.jpg' },
    { id: 30, kategory: 'asia', name: 'Cosrx Snail Mucin', name_kz: 'Ұлу муцині', name_en: 'Snail Mucin Essence', price: 8900, img: 'image/cosrx.jpg' },
    { id: 31, kategory: 'asia', name: 'Патчи Petitfee', name_kz: 'Petitfee патчилері', name_en: 'Petitfee Patches', price: 6500, img: 'image/patches.jpg' },
    { id: 55, kategory: 'asia', name: "Гидрофильное масло", name_kz: "Manyo тазарту майы", name_en: "Manyo Cleansing Oil", price: 12000, img: 'image/manyo.jpg' },
    { id: 56, kategory: 'asia', name: "Маски Mediheal (10шт)", name_kz: "Mediheal маскалары", name_en: "Mediheal Masks set", price: 9500, img: 'image/mediheal.jpg' },
    { id: 57, kategory: 'asia', name: "Пенка Dr.Jart+", name_kz: "Dr.Jart+ көбігі", name_en: "Dr.Jart+ Foam", price: 8800, img: 'image/dr_jart_foam.jpg' },
    { id: 28, kategory: 'men', name: 'Гель Gillette', name_kz: 'Gillette гелі', name_en: 'Gillette Gel', price: 4500, img: 'image/gillette.jpg' },
    { id: 29, kategory: 'men', name: 'Sauvage Dior', name_kz: 'Sauvage Dior әтірі', name_en: 'Sauvage Dior', price: 55000, isSale: true, oldPrice: 62000, img: 'image/sauvage.jpg' },
    { id: 58, kategory: 'men', name: "Шампунь American Crew", name_kz: "American Crew сусабыны", name_en: "American Crew Shampoo", price: 7800, img: 'image/crew.jpg' },
    { id: 59, kategory: 'men', name: "Лосьон Proraso", name_kz: "Proraso лосьоны", name_en: "Proraso Aftershave", price: 6200, img: 'image/proraso.jpg' },
    { id: 60, kategory: 'men', name: "Скраб Clinique Men", name_kz: "Clinique Men скрабы", name_en: "Clinique Face Scrub", price: 13500, img: 'image/clinique_men.jpg' },
    { id: 25, kategory: 'kids', name: 'Mustela Baby', name_kz: 'Mustela балаларға', name_en: 'Mustela Baby', price: 11000, img: 'image/mustela.jpg' },
    { id: 26, kategory: 'kids', name: 'Детский Weleda', name_kz: 'Weleda балаларға', name_en: 'Weleda Baby', price: 5800, img: 'image/weleda_baby.jpg' },
    { id: 27, kategory: 'kids', name: 'Bubchen Shampoo', name_kz: 'Bubchen сусабыны', name_en: 'Bubchen Shampoo', price: 3200, img: 'image/bubchen.jpg' },
    { id: 61, kategory: 'kids', name: "Масло Johnson's", name_kz: "Детское масло", name_en: "Johnson's Baby Oil", price: 2500, img: 'image/johnsons.jpg' },
    { id: 62, kategory: 'kids', name: "Крем Bepanthen", name_kz: "Бепантен кремі", name_en: "Bepanthen Baby", price: 4200, img: 'image/bepanthen.jpg' }
];

let korzina = [];
let izbrannoe = [];
let lang = 'ru';
let curKat = 'all';
let curPodKat = 'all';

const dict = {
    ru: {
        fav: "Избранное", cart: "Корзина", cats: "Категории", all: "Все товары", total: "Итого", confirm: "Заказать сейчас", sale: "Акции",
        makeup: "Макияж", face: "Для лица", lips: "Для губ", eyes: "Для глаз", care: "Уход", facecare: "Лицо", body: "Тело", spf: "SPF защита",
        perfume: "Парфюм", woman: "Женский", man: "Мужской", niche: "Ниша", vits: "БАДы", asia: "Азия", men: "Мужчинам", kids: "Детям",
        payTitle: "Способ оплаты:", otherBank: "Другой банк", buy: "В корзину", rev: "Отзывы", revTitle: "Оставить отзыв", send: "Отправить",
        namePh: "Ваше имя", cityPh: "Город", phonePh: "Номер телефона", formTitle: "Оформление заказа"
    },
    kz: {
        fav: "Таңдаулылар", cart: "Себет", cats: "Санаттар", all: "Барлық тауарлар", total: "Барлығы", confirm: "Тапсырыс беру", sale: "Акциялар",
        makeup: "Макияж", face: "Бетке арналған", lips: "Ерінге арналған", eyes: "Көзге арналған", care: "Күтім", facecare: "Бет", body: "Дене", spf: "SPF қорғаныс",
        perfume: "Парфюм", woman: "Әйелдерге", man: "Ерлерге", niche: "Ниша", vits: "БАД-тар", asia: "Азия", men: "Ерлерге", kids: "Балаларға",
        payTitle: "Төлем түрі:", otherBank: "Басқа банк", buy: "Себетке", rev: "Пікірлер", revTitle: "Пікір қалдыру", send: "Жіберу",
        namePh: "Есіміңіз", cityPh: "Қала", phonePh: "Телефон нөмірі", formTitle: "Тапсырысты рәсімдеу"
    },
    en: {
        fav: "Favorites", cart: "Cart", cats: "Categories", all: "All Products", total: "Total", confirm: "Confirm Order", sale: "Sale",
        makeup: "Makeup", face: "Face", lips: "Lips", eyes: "Eyes", care: "Skin Care", facecare: "Face", body: "Body", spf: "SPF Protect",
        perfume: "Perfume", woman: "Women", man: "Men", niche: "Niche", vits: "Vitamins", asia: "Asia", men: "Men", kids: "Kids",
        payTitle: "Payment Method:", otherBank: "Other bank", buy: "To Cart", rev: "Reviews", revTitle: "Leave a Review", send: "Send",
        namePh: "Your Name", cityPh: "City", phonePh: "Phone number", formTitle: "Checkout"
    }
};

window.onload = () => { smenitYazyk('ru'); };

function smenitYazyk(l) {
    lang = l;
    const d = dict[l];
    document.getElementById('txt-fav-btn').innerText = d.fav;
    document.getElementById('txt-cart-btn').innerText = d.cart;
    document.getElementById('txt-cat-title').innerText = d.cats;
    document.getElementById('btn-all').innerText = d.all;
    document.getElementById('btn-sale').innerText = d.sale;

    document.getElementById('cat-makeup').innerHTML = d.makeup + ' <i class="fas fa-chevron-down"></i>';
    document.getElementById('cat-face').innerText = d.face;
    document.getElementById('cat-lips').innerText = d.lips;
    document.getElementById('cat-eyes').innerText = d.eyes;
    document.getElementById('cat-care').innerHTML = d.care + ' <i class="fas fa-chevron-down"></i>';
    document.getElementById('cat-facecare').innerText = d.facecare;
    document.getElementById('cat-body').innerText = d.body;
    document.getElementById('cat-spf').innerText = d.spf;
    document.getElementById('cat-perfume').innerHTML = d.perfume + ' <i class="fas fa-chevron-down"></i>';
    document.getElementById('cat-woman').innerText = d.woman;
    document.getElementById('cat-man').innerText = d.man;
    document.getElementById('cat-niche').innerText = d.niche;
    document.getElementById('cat-vits').innerText = d.vits;
    document.getElementById('cat-asia').innerText = d.asia;
    document.getElementById('cat-men').innerText = d.men;
    document.getElementById('cat-kids').innerText = d.kids;

    document.getElementById('txt-form-title').innerText = d.formTitle;
    document.getElementById('order-name').placeholder = d.namePh;
    document.getElementById('order-city').placeholder = d.cityPh;
    document.getElementById('order-phone').placeholder = d.phonePh;
    document.getElementById('txt-pay-title').innerText = d.payTitle;
    document.getElementById('txt-other-bank').innerText = d.otherBank;
    document.getElementById('txt-total').innerText = d.total;
    document.getElementById('btn-confirm').innerText = d.confirm;

    sortiruy();
}

function pokazatStranitsu(id) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => {
        p.style.display = 'none';
        p.classList.remove('active');
    });

    const activePage = document.getElementById(id);
    if (activePage) {
        activePage.style.display = 'block';
        activePage.classList.add('active');
    }

    if (id === 'fav-page') pokazatTovary(izbrannoe, 'fav-list');
    if (id === 'cart-page') obnovitKorzinu();
    window.scrollTo(0, 0);
}

function filtruyKategoriyu(k) {
    curKat = k;
    curPodKat = 'all';
    document.querySelectorAll('.sub-cats').forEach(s => s.classList.remove('active'));
    let sub = document.getElementById('sub-' + k);
    if(sub) sub.classList.add('active');
    pokazatStranitsu('catalog-page');
    sortiruy();
}

function filtruyPodkategoriyu(pk) {
    curPodKat = pk;
    sortiruy();
}

function sortiruy() {
    let res = [...tovary];
    if(curKat === 'sale') res = res.filter(t => t.isSale);
    else if(curKat !== 'all') res = res.filter(t => t.kategory === curKat);
    if(curPodKat !== 'all') res = res.filter(t => t.podkat === curPodKat);

    const poisk = document.getElementById('searchInput').value.toLowerCase();
    if(poisk) res = res.filter(t => t.name.toLowerCase().includes(poisk));

    const s = document.getElementById('priceSort').value;
    if(s === 'low') res.sort((a, b) => a.price - b.price);
    if(s === 'high') res.sort((a, b) => b.price - a.price);

    pokazatTovary(res, 'product-list');
}

function pokazatTovary(arr, containerId) {
    const box = document.getElementById(containerId);
    if(!box) return;
    box.innerHTML = "";
    arr.forEach(t => {
        const isFav = izbrannoe.some(f => f.id === t.id);
        const name = lang === 'ru' ? t.name : (lang === 'kz' ? t.name_kz : t.name_en);
        const priceClass = t.isSale ? 'price-sale' : 'price';

        box.innerHTML += `
            <div class="card">
                ${t.isSale ? `<div class="badge">SALE</div>` : ""}
                <button class="fav-card-btn ${isFav ? 'active' : ''}" onclick="toggleFav(${t.id})"><i class="fas fa-heart"></i></button>
                <img src="${t.img}" alt="${name}">
                <h4>${name}</h4>
                <div class="price-box">
                    ${t.isSale ? 
                        `<span class="old-price">${t.oldPrice} ₸</span> <span class="${priceClass}">${t.price} ₸</span>` : 
                        `<span class="${priceClass}">${t.price} ₸</span>`}
                </div>
                <button class="buy-btn" onclick="dobavitVKorzinu(${t.id})">${dict[lang].buy}</button>
                <button class="rev-link" onclick="otkrytReview()">${dict[lang].rev}</button>
            </div>`;
    });
}

function toggleFav(id) {
    const idx = izbrannoe.findIndex(f => f.id === id);
    if(idx === -1) izbrannoe.push(tovary.find(t => t.id === id));
    else izbrannoe.splice(idx, 1);
    document.getElementById('favCount').innerText = izbrannoe.length;
    sortiruy();
}

function dobavitVKorzinu(id) {
    korzina.push(tovary.find(t => t.id === id));
    document.getElementById('cartCount').innerText = korzina.length;
}

function obnovitKorzinu() {
    const list = document.getElementById('cart-items');
    let sum = 0; list.innerHTML = "";
    korzina.forEach((t, i) => {
        sum += t.price;
        const name = lang === 'ru' ? t.name : (lang === 'kz' ? t.name_kz : t.name_en);
        list.innerHTML += `
            <div class="cart-item">
                <img src="${t.img}">
                <div class="cart-info">
                    <p>${name}</p>
                    <b>${t.price} ₸</b>
                </div>
                <button onclick="udalit(${i})" class="del-btn">×</button>
            </div>`;
    });
    document.getElementById('finalSum').innerText = sum;
}

function udalit(i) {
    korzina.splice(i, 1);
    document.getElementById('cartCount').innerText = korzina.length;
    obnovitKorzinu();
}

function podtverditZakaz() {
    const name = document.getElementById('order-name').value;
    const city = document.getElementById('order-city').value;
    const phone = document.getElementById('order-phone').value;
    const pay = document.querySelector('input[name="payment"]:checked').value;
    if(!name || !city || !phone) return alert("Заполните все данные!");
    alert(`Заказ принят!\nИмя: ${name}\nГород: ${city}\nОплата: ${pay}`);
    korzina = [];
    location.reload();
}

function otkrytReview() { document.getElementById('review-modal').style.display = 'block'; }
function zakrytReview() { document.getElementById('review-modal').style.display = 'none'; }
function setStar(n) { document.querySelectorAll('.star-rating i').forEach((s, i) => s.style.color = i < n ? "gold" : "gray"); }
function saveReview() { alert("Спасибо!"); zakrytReview(); }