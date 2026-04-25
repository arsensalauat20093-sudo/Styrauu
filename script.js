function showApp() {
    document.getElementById('introScreen').classList.add('hidden');
    document.getElementById('appScreen').classList.remove('hidden');
    window.scrollTo(0, 0);
}

function showIntro() {
    document.getElementById('appScreen').classList.add('hidden');
    document.getElementById('introScreen').classList.remove('hidden');
    document.getElementById('resultArea').classList.add('hidden');
}

function updateVal(id, val) {
    document.getElementById(id).innerText = val;
}

const styleDb = {
    "Streetwear": {
        male: { img: "32a040284ec3caa9e781b291fae82374.jpg", desc: "Свободный крой и объемный верх. Стиль улиц и движения." },
        female: { img: "19fa230aa679d7a1b72e969aa588c235 (1).jpg", desc: "Street Style: Яркие акценты и смелые сочетания." }
    },
    "Grunge": {
        male: { img: "6d569ad9d9a24999b00a8a2618beda0d.jpg", desc: "Дух свободы 90-х. Клетчатые рубашки и рваный деним." },
        female: { img: "e283b89cb9e5571e538750c2173689d6.jpg", desc: "Эстетика рок-культуры. Грубые ботинки и кожа." }
    },
    "OldMoney": {
        male: { img: "17147f55fa85582856f3a0a36a0c0c21.jpg", desc: "Тихая роскошь. Лаконичность и безупречная посадка." },
        female: { img: "i.jfif", desc: "Элегантность и классические силуэты вне времени." }
    },
    "Casual": {
        male: { img: "3d25fe5a100eb28e37ca61f2901e4fb4.jpg", desc: "Повседневный комфорт. Чиносы и качественные лонгсливы." },
        female: { img: "maxresdefault (2).jpg", desc: "Smart Casual. Базовый гардероб, который выглядит стильно." }
    },
    "Sporty": {
        male: { img: "380ec861c9384370bd1c6e20b3135f36.jpg", desc: "Techwear: Влагозащитные ткани и футуристичный крой." },
        female: { img: "237c13146f69b729ffda6310d0bcc22fe1eb9793_original.jpeg", desc: "Эстетика атлетизма и активного образа жизни." }
    }
};

const atyrauShops = {
    low: [
        { name: "Рынок 'Дина'", address: "пр. Азаттык, 97" },
        { name: "ТД 'Насиха'", address: "ул. Сатпаева, 19" },
        { name: "ТД 'Коктем'", address: "Привокзальный" }
    ],
    mid: [
        { name: "ТРЦ 'Baizaar' (Koton, DeFacto)", address: "ул. Сатпаева, 17а" },
        { name: "ТЦ 'Тамаша'", address: "ул. Сатпаева, 37" }
    ],
    high: [
        { name: "Infinity Mall (Reserved)", address: "пр. Абилкайыр Хана, 58" },
        { name: "Бутики на Сатпаева", address: "Центр" }
    ]
};

function generateStyle() {
    const gender = document.getElementById('gender').value;
    const style = document.getElementById('styleChoice').value;
    const budget = document.getElementById('budget').value;
    const h = document.getElementById('height').value;
    const w = document.getElementById('weight').value;

    const look = styleDb[style][gender];
    const shops = atyrauShops[budget];

    // BMI Совет
    const bmi = w / ((h/100)**2);
    let advice = bmi > 25 ? "Совет: Выбирайте 'Relaxed Fit' для комфорта." : "Совет: Вам подходят стандартные силуэты.";

    document.getElementById('styleImages').innerHTML = `<img src="${look.img}" alt="Look" style="width:100%; border-radius:8px;">`;
    document.getElementById('resDesc').innerText = look.desc;
    document.getElementById('fitAdvice').innerText = advice;
    
    document.getElementById('resShops').innerHTML = shops.map(s => {
        const q = encodeURIComponent(`Атырау ${s.name}`);
        return `<a href="https://2gis.kz/atyrau/search/${q}" target="_blank" class="shop-link">📍 ${s.name}<br><small>${s.address}</small></a>`;
    }).join('');

    const prices = { low: "От 10 000 ₸", mid: "30 000 ₸ +", high: "80 000 ₸ +" };
    document.getElementById('resPrice').innerText = prices[budget];

    document.getElementById('resultArea').classList.remove('hidden');
    window.scrollTo({ top: document.getElementById('resultArea').offsetTop, behavior: 'smooth' });
}