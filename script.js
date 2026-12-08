// =========================================================================
// DATA MENU ANGKRINGAN PENDOPO
// =========================================================================

const PENYET_REGULER = [
  { id: 'reg-gurame', name: 'Gurame', note: 'Goreng / Bakar + Sambal Lalapan', priceNasi: 30, priceLauk: 25, img: 'assets/gurame-bakar.jpg' },
  { id: 'reg-bebek', name: 'Bebek', note: 'Goreng / Bakar + Sambal Lalapan', priceNasi: 30, priceLauk: 25, img: 'assets/bebek-penyet.jpg' },
  { id: 'reg-bandeng', name: 'Bandeng Presto', note: 'Goreng Duri Lunak + Sambal Lalapan', priceNasi: 20, priceLauk: 15, icon: '🐟' },
  { id: 'reg-bawal', name: 'Bawal', note: 'Goreng / Bakar + Sambal Lalapan', priceNasi: 17, priceLauk: 14, icon: '🐟' },
  { id: 'reg-nila', name: 'Nila', note: 'Goreng / Bakar + Sambal Lalapan', priceNasi: 17, priceLauk: 14, img: 'assets/nila-goreng.jpg' },
  { id: 'reg-udang', name: 'Udang', note: 'Goreng Crispy / Bakar + Sambal', priceNasi: 15, priceLauk: 13, icon: '🍤' },
  { id: 'reg-ayam', name: 'Ayam', note: 'Goreng / Bakar + Sambal Lalapan', priceNasi: 15, priceLauk: 13, img: 'assets/ayam-penyet.jpg' },
  { id: 'reg-kulit', name: 'Kulit Crispy', note: 'Renyah Gurih + Sambal Lalapan', priceNasi: 15, priceLauk: 13, img: 'assets/kulit-crispy.jpg' },
  { id: 'reg-lele', name: 'Lele', note: 'Goreng / Bakar + Sambal Lalapan', priceNasi: 14, priceLauk: 11, img: 'assets/lele-penyet.jpg' },
  { id: 'reg-tahubakso', name: 'Tahu Bakso', note: 'Goreng + Sambal Lalapan', priceNasi: 14, priceLauk: 11, icon: '🧆' },
  { id: 'reg-jamur', name: 'Jamur', note: 'Jamur Crispy + Sambal Lalapan', priceNasi: 13, priceLauk: 11, icon: '🍄' },
  { id: 'reg-galatin', name: 'Galatin', note: 'Goreng + Sambal Lalapan', priceNasi: 13, priceLauk: 10, icon: '🥩' },
  { id: 'reg-usus', name: 'Usus', note: 'Usus Goreng + Sambal Lalapan', priceNasi: 13, priceLauk: 10, img: 'assets/usus-goreng.jpg' },
  { id: 'reg-terong', name: 'Terong', note: 'Terong Penyet + Sambal Segar', priceNasi: 13, priceLauk: 10, icon: '🍆' },
  { id: 'reg-ati', name: 'Ati Ampela', note: 'Goreng / Bakar + Sambal Lalapan', priceNasi: 12, priceLauk: 9, icon: '🍖' },
  { id: 'reg-telur', name: 'Telur', note: 'Goreng / Bakar + Sambal Lalapan', priceNasi: 11, priceLauk: 8, icon: '🍳' },
  { id: 'reg-tahu', name: 'Tahu', note: 'Tahu Penyet + Sambal Lalapan', priceNasi: 9, priceLauk: 7, img: 'assets/tahu-tempe.jpg' },
  { id: 'reg-tempe', name: 'Tempe', note: 'Tempe Penyet + Sambal Lalapan', priceNasi: 9, priceLauk: 7, img: 'assets/tahu-tempe.jpg' }
];

// Seluruh 72 Paket Spesial Penyetan Pendopo (Urutan resmi Paket 1 s/d Paket 72)
const SPESIAL_PAKET = [
  // Halaman 1
  { no: 1, lauk: 'Ayam', desc: 'Nasi + Ayam Goreng/Bakar + Tempe + Es Teh', price: 20 },
  { no: 2, lauk: 'Ayam', desc: 'Nasi + Ayam Goreng/Bakar + Tahu + Es Teh', price: 20 },
  { no: 3, lauk: 'Ayam', desc: 'Nasi + Ayam Goreng/Bakar + Jamur + Es Teh', price: 20 },
  { no: 4, lauk: 'Lele', desc: 'Nasi + Lele Goreng/Bakar + Tahu + Es Teh', price: 20 },
  { no: 5, lauk: 'Lele', desc: 'Nasi + Lele Goreng/Bakar + Tempe + Es Teh', price: 20 },
  { no: 6, lauk: 'Nila', desc: 'Nasi + Nila Goreng/Bakar + Tahu + Es Teh', price: 20 },
  { no: 7, lauk: 'Nila', desc: 'Nasi + Nila Goreng/Bakar + Tempe + Es Teh', price: 20 },
  { no: 8, lauk: 'Lele', desc: 'Nasi + Lele Goreng/Bakar + Jamur + Es Teh', price: 20 },
  { no: 9, lauk: 'Nila', desc: 'Nasi + Nila Goreng/Bakar + Jamur + Es Teh', price: 20 },
  { no: 10, lauk: 'Ayam', desc: 'Nasi + Ayam Goreng/Bakar + Terong + Es Teh', price: 20 },
  { no: 11, lauk: 'Lele', desc: 'Nasi + Lele Goreng/Bakar + Terong + Es Teh', price: 20 },
  { no: 12, lauk: 'Nila', desc: 'Nasi + Nila Goreng/Bakar + Terong + Es Teh', price: 20 },
  { no: 13, lauk: 'Ayam', desc: 'Nasi + Ayam Goreng/Bakar + Tahu Bakso + Es Teh', price: 20 },
  { no: 14, lauk: 'Ayam', desc: 'Nasi + Ayam Goreng/Bakar + Galatin + Es Teh', price: 20 },
  { no: 15, lauk: 'Lele', desc: 'Nasi + Lele Goreng/Bakar + Tahu Bakso + Es Teh', price: 20 },
  { no: 16, lauk: 'Lele', desc: 'Nasi + Lele Goreng/Bakar + Galatin + Es Teh', price: 20 },
  { no: 17, lauk: 'Nila', desc: 'Nasi + Nila Goreng/Bakar + Tahu Bakso + Es Teh', price: 20 },
  { no: 18, lauk: 'Nila', desc: 'Nasi + Nila Goreng/Bakar + Galatin + Es Teh', price: 20 },
  { no: 19, lauk: 'Ati Ampela', desc: 'Nasi + Ati Ampela + Tahu Bakso + Es Teh', price: 18 },
  { no: 20, lauk: 'Ati Ampela', desc: 'Nasi + Ati Ampela + Galatin + Es Teh', price: 18 },
  { no: 21, lauk: 'Ati Ampela', desc: 'Nasi + Ati Ampela + Tahu + Es Teh', price: 18 },
  { no: 22, lauk: 'Ati Ampela', desc: 'Nasi + Ati Ampela + Jamur + Es Teh', price: 18 },
  { no: 23, lauk: 'Ati Ampela', desc: 'Nasi + Ati Ampela + Terong + Es Teh', price: 18 },
  { no: 24, lauk: 'Ati Ampela', desc: 'Nasi + Ati Ampela + Tempe + Es Teh', price: 18 },

  // Halaman 2
  { no: 25, lauk: 'Bawal', desc: 'Nasi + Bawal Goreng/Bakar + Tempe + Es Teh', price: 20 },
  { no: 26, lauk: 'Bawal', desc: 'Nasi + Bawal Goreng/Bakar + Tahu + Es Teh', price: 20 },
  { no: 27, lauk: 'Bawal', desc: 'Nasi + Bawal Goreng/Bakar + Jamur + Es Teh', price: 20 },
  { no: 28, lauk: 'Bawal', desc: 'Nasi + Bawal Goreng/Bakar + Terong + Es Teh', price: 20 },
  { no: 29, lauk: 'Bawal', desc: 'Nasi + Bawal Goreng/Bakar + Galatin + Es Teh', price: 20 },
  { no: 30, lauk: 'Bawal', desc: 'Nasi + Bawal Goreng/Bakar + Tahu Bakso + Es Teh', price: 20 },
  { no: 31, lauk: 'Telor', desc: 'Nasi + Telor Goreng/Bakar + Tempe + Es Teh', price: 16 },
  { no: 32, lauk: 'Telor', desc: 'Nasi + Telor Goreng/Bakar + Tahu + Es Teh', price: 16 },
  { no: 33, lauk: 'Telor', desc: 'Nasi + Telor Goreng/Bakar + Jamur + Es Teh', price: 16 },
  { no: 34, lauk: 'Telor', desc: 'Nasi + Telor Goreng/Bakar + Terong + Es Teh', price: 16 },
  { no: 35, lauk: 'Telor', desc: 'Nasi + Telor Goreng/Bakar + Galatin + Es Teh', price: 16 },
  { no: 36, lauk: 'Telor', desc: 'Nasi + Telor Goreng/Bakar + Tahu Bakso + Es Teh', price: 16 },
  { no: 37, lauk: 'Gurame', desc: 'Nasi + Gurame Goreng/Bakar + Tempe + Es Teh', price: 35 },
  { no: 38, lauk: 'Gurame', desc: 'Nasi + Gurame Goreng/Bakar + Tahu + Es Teh', price: 35 },
  { no: 39, lauk: 'Gurame', desc: 'Nasi + Gurame Goreng/Bakar + Jamur + Es Teh', price: 35 },
  { no: 40, lauk: 'Gurame', desc: 'Nasi + Gurame Goreng/Bakar + Terong + Es Teh', price: 35 },
  { no: 41, lauk: 'Gurame', desc: 'Nasi + Gurame Goreng/Bakar + Galatin + Es Teh', price: 35 },
  { no: 42, lauk: 'Gurame', desc: 'Nasi + Gurame Goreng/Bakar + Tahu Bakso + Es Teh', price: 35 },
  { no: 43, lauk: 'Udang', desc: 'Nasi + Udang + Tempe + Es Teh', price: 20 },
  { no: 44, lauk: 'Udang', desc: 'Nasi + Udang + Tahu + Es Teh', price: 20 },
  { no: 45, lauk: 'Udang', desc: 'Nasi + Udang + Jamur + Es Teh', price: 20 },
  { no: 46, lauk: 'Udang', desc: 'Nasi + Udang + Terong + Es Teh', price: 20 },
  { no: 47, lauk: 'Udang', desc: 'Nasi + Udang + Galatin + Es Teh', price: 20 },
  { no: 48, lauk: 'Udang', desc: 'Nasi + Udang + Tahu Bakso + Es Teh', price: 20 },

  // Halaman 3
  { no: 49, lauk: 'Kulit Crispy', desc: 'Nasi + Kulit Crispy + Tempe + Es Teh', price: 20 },
  { no: 50, lauk: 'Kulit Crispy', desc: 'Nasi + Kulit Crispy + Tahu + Es Teh', price: 20 },
  { no: 51, lauk: 'Kulit Crispy', desc: 'Nasi + Kulit Crispy + Jamur + Es Teh', price: 20 },
  { no: 52, lauk: 'Kulit Crispy', desc: 'Nasi + Kulit Crispy + Terong + Es Teh', price: 20 },
  { no: 53, lauk: 'Kulit Crispy', desc: 'Nasi + Kulit Crispy + Galatin + Es Teh', price: 20 },
  { no: 54, lauk: 'Kulit Crispy', desc: 'Nasi + Kulit Crispy + Tahu Bakso + Es Teh', price: 20 },
  { no: 55, lauk: 'Bebek', desc: 'Nasi + Bebek Goreng/Bakar + Tempe + Es Teh', price: 35 },
  { no: 56, lauk: 'Bebek', desc: 'Nasi + Bebek Goreng/Bakar + Tahu + Es Teh', price: 35 },
  { no: 57, lauk: 'Bebek', desc: 'Nasi + Bebek Goreng/Bakar + Jamur + Es Teh', price: 35 },
  { no: 58, lauk: 'Bebek', desc: 'Nasi + Bebek Goreng/Bakar + Terong + Es Teh', price: 35 },
  { no: 59, lauk: 'Bebek', desc: 'Nasi + Bebek Goreng/Bakar + Galatin + Es Teh', price: 35 },
  { no: 60, lauk: 'Bebek', desc: 'Nasi + Bebek Goreng/Bakar + Tahu Bakso + Es Teh', price: 35 },
  { no: 61, lauk: 'Usus Goreng', desc: 'Nasi + Usus Goreng + Tempe + Es Teh', price: 16 },
  { no: 62, lauk: 'Usus Goreng', desc: 'Nasi + Usus Goreng + Tahu + Es Teh', price: 16 },
  { no: 63, lauk: 'Usus Goreng', desc: 'Nasi + Usus Goreng + Jamur + Es Teh', price: 16 },
  { no: 64, lauk: 'Usus Goreng', desc: 'Nasi + Usus Goreng + Terong + Es Teh', price: 16 },
  { no: 65, lauk: 'Usus Goreng', desc: 'Nasi + Usus Goreng + Galatin + Es Teh', price: 16 },
  { no: 66, lauk: 'Usus Goreng', desc: 'Nasi + Usus Goreng + Tahu Bakso + Es Teh', price: 16 },
  { no: 67, lauk: 'Bandeng Presto', desc: 'Nasi + Bandeng Presto Goreng + Tempe + Es Teh', price: 25 },
  { no: 68, lauk: 'Bandeng Presto', desc: 'Nasi + Bandeng Presto Goreng + Tahu + Es Teh', price: 25 },
  { no: 69, lauk: 'Bandeng Presto', desc: 'Nasi + Bandeng Presto Goreng + Jamur + Es Teh', price: 25 },
  { no: 70, lauk: 'Bandeng Presto', desc: 'Nasi + Bandeng Presto Goreng + Terong + Es Teh', price: 25 },
  { no: 71, lauk: 'Bandeng Presto', desc: 'Nasi + Bandeng Presto Goreng + Galatin + Es Teh', price: 25 },
  { no: 72, lauk: 'Bandeng Presto', desc: 'Nasi + Bandeng Presto Goreng + Tahu Bakso + Es Teh', price: 25 }
];

const TRETHAN_UTAMA = [
  { id: 'trt-bebek-hitam', name: 'Nasi Bebek Bumbu Hitam Besar', note: 'Spesial bumbu hitam rempah khas Madura', price: 35 },
  { id: 'trt-bebek-goreng', name: 'Nasi Bebek Goreng', note: 'Bebek ungkep goreng gurih + nasi + sambal', price: 35 },
  { id: 'trt-ayam-kampung', name: 'Nasi Ayam Kampung Goreng', note: 'Ayam kampung asli + nasi hangat + sambal', price: 27 },
  { id: 'trt-paru-sapi', name: 'Nasi Paru Sapi', note: 'Paru sapi goreng bumbu rempah + nasi', price: 25 },
  { id: 'trt-nasgor-bebek', name: 'Nasi Goreng Bebek', note: 'Nasi goreng rempah suwiran bebek', price: 17 },
  { id: 'trt-nasgor-ayam', name: 'Nasi Goreng Ayam', note: 'Nasi goreng gurih suwiran ayam', price: 17 },
  { id: 'trt-nasgor-ati', name: 'Nasi Goreng Ati Ampela', note: 'Nasi goreng spesial potongan ati ampela', price: 17 }
];

const TRETHAN_ALACARTE = [
  { id: 'trt-ala-hitam', name: 'Bebek Bumbu Hitam Besar', note: 'Tanpa nasi (Alacarte)', price: 32 },
  { id: 'trt-ala-ungkep', name: 'Bebek Ungkep Goreng', note: 'Tanpa nasi (Alacarte)', price: 32 },
  { id: 'trt-ala-ayam', name: 'Ayam Kampung Goreng', note: 'Tanpa nasi (Alacarte)', price: 24 },
  { id: 'trt-nasi-putih', name: 'Nasi Putih', note: 'Porsi tambahan nasi hangat', price: 4 }
];

const MINUMAN_SPESIAL = [
  { id: 'spc-escampur', name: 'Es Campur', note: 'Es serut segar aneka buah, cincau & sirup susu', price: 10, img: 'assets/es-campur.jpg' },
  { id: 'spc-escapcin', name: 'Es Capcin', note: 'Cappuccino cincau hitam dingin creamy', price: 8, img: 'assets/es-capcin.jpg' },
  { id: 'spc-eskuwut', name: 'Es Kuwut', note: 'Segarnya melon, kelapa, selasih & jeruk nipis', price: 7, img: 'assets/es-kuwut.jpg' },
  { id: 'spc-jusbuah', name: 'Jus Buah Segar', note: 'Aneka jus buah segar pilihan (mulai 5k)', price: 5, img: 'assets/jus-buah.jpg' }
];

const JUS_BUAH = [
  { id: 'jus-alpukat', name: 'Jus Alpukat', note: 'Jus buah alpukat kental & lembut', price: 10 },
  { id: 'jus-naga', name: 'Jus Buah Naga', note: 'Buah naga merah segar alami', price: 8 },
  { id: 'jus-mangga', name: 'Jus Mangga', note: 'Manis segar buah mangga pilihan', price: 8 },
  { id: 'jus-strawberry', name: 'Jus Strawberry', note: 'Segar asam manis buah stroberi', price: 8 },
  { id: 'jus-tape', name: 'Jus Tape', note: 'Minuman blender tape manis dingin', price: 7 },
  { id: 'jus-jeruk', name: 'Jus Jeruk', note: 'Perasan jeruk segar diblender dingin', price: 5 },
  { id: 'jus-jambu', name: 'Jus Jambu', note: 'Jambu biji merah kaya vitamin', price: 5 },
  { id: 'jus-wortel', name: 'Jus Wortel', note: 'Jus wortel segar menyehatkan', price: 5 },
  { id: 'jus-tomat', name: 'Jus Tomat', note: 'Jus tomat segar dingin', price: 5 },
  { id: 'jus-popice', name: 'Pop Ice Blender', note: 'Aneka varian rasa Pop Ice dingin', price: 5 }
];

const MINUMAN_SEDUH = [
  { id: 'sdh-goodday-freez', name: 'Good Day Freez', note: 'Kopi susu dingin segar', price: 6 },
  { id: 'sdh-chocolatos', name: 'Chocolatos', note: 'Minuman cokelat Italia (Es / Panas)', price: 6 },
  { id: 'sdh-bengbeng', name: 'Beng-beng Drink', note: 'Cokelat malt creamy (Es / Panas)', price: 6 },
  { id: 'sdh-skm', name: 'Susu Kental Manis', note: 'Susu putih / cokelat (Es / Panas)', price: 4 },
  { id: 'sdh-kapalapi', name: 'Kopi Kapal Api', note: 'Kopi hitam klasik mantap', price: 4 },
  { id: 'sdh-nutrisari', name: 'Nutrisari', note: 'Minuman sari buah segar dingin', price: 4 },
  { id: 'sdh-goodday', name: 'Kopi Good Day', note: 'Kopi instan nikmat (Es / Panas)', price: 4 },
  { id: 'sdh-susujahe', name: 'Susu Jahe', note: 'Hangat menenangkan khas angkringan', price: 4 },
  { id: 'sdh-jeruk', name: 'Jeruk (Es / Panas)', note: 'Jeruk peras manis segar / hangat', price: 4 },
  { id: 'sdh-teh', name: 'Teh (Es / Panas)', note: 'Es teh manis segar / teh hangat', price: 3 },
  { id: 'sdh-air', name: 'Air Putih (Es / Panas)', note: 'Air es / air hangat gelas', price: 1 }
];

const MINUMAN_TRETHAN = [
  { id: 'mtr-cendol', name: 'Es Cendol Sehat (Tanpa Santan)', note: 'Segar, gurih & lebih ringan tanpa santan', price: 12 },
  { id: 'mtr-lemontea', name: 'Lemon Tea (Hot / Ice)', note: 'Teh lemon segar dingin / hangat', price: 6 },
  { id: 'mtr-jeruk', name: 'Jeruk (Hot / Ice)', note: 'Jeruk peras hangat / es', price: 5 },
  { id: 'mtr-tehpucuk', name: 'Teh Pucuk', note: 'Teh melati kemasan botol dingin', price: 5 },
  { id: 'mtr-fruittea', name: 'Fruit Tea', note: 'Teh rasa buah kemasan dingin', price: 5 },
  { id: 'mtr-torabicca', name: 'Torabicca (Hot / Ice)', note: 'Kopi susu Torabika nikmat', price: 5 },
  { id: 'mtr-milo', name: 'Milo (Hot / Ice)', note: 'Cokelat malt energi hangat / es', price: 5 },
  { id: 'mtr-mineral600', name: 'Air Mineral 600 ml', note: 'Botol sedang', price: 5 },
  { id: 'mtr-tehmanis', name: 'Teh Manis (Hot / Ice)', note: 'Teh manis hangat / es', price: 3 },
  { id: 'mtr-tehtawar', name: 'Teh Tawar (Hot / Ice)', note: 'Teh tawar hangat / es', price: 3 },
  { id: 'mtr-mineral330', name: 'Air Mineral 330 ml', note: 'Botol kecil', price: 3 }
];

// =========================================================================
// STATE & HELPERS
// =========================================================================

let activeType = 'all'; // 'all' | 'makanan' | 'minuman'
let activePaketLauk = 'Semua';
let showAllPakets = false;
let searchQuery = '';
const cart = new Map(); // id -> { id, name, priceK, qty }
let toastTimer = null;

function formatRp(priceK) {
  return 'Rp ' + (priceK * 1000).toLocaleString('id-ID');
}

function formatK(priceK) {
  return `${priceK}k`;
}

function matchesSearch(text) {
  if (!searchQuery) return true;
  return text.toLowerCase().includes(searchQuery);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// =========================================================================
// RENDER FUNCTIONS
// =========================================================================

function renderPaketFilters() {
  const lauks = ['Semua', ...new Set(SPESIAL_PAKET.map(p => p.lauk))];
  const container = document.getElementById('paketFilters');
  container.innerHTML = lauks.map(lauk => {
    const count = lauk === 'Semua'
      ? SPESIAL_PAKET.length
      : SPESIAL_PAKET.filter(p => p.lauk === lauk).length;
    const isActive = activePaketLauk === lauk ? 'active' : '';
    return `<button type="button" class="paket-chip ${isActive}" data-lauk="${escapeHtml(lauk)}">
      ${escapeHtml(lauk)} (${count})
    </button>`;
  }).join('');
}

function renderSimpleRow(item, prefixLabel = '') {
  const fullName = prefixLabel ? `${prefixLabel} - ${item.name}` : item.name;
  return `
    <div class="menu-row">
      <div>
        <h4 class="item-title">${escapeHtml(item.name)}</h4>
        ${item.note ? `<p class="item-note">${escapeHtml(item.note)}</p>` : ''}
      </div>
      <div class="item-action">
        <span class="price-tag">${formatK(item.price)}</span>
        <button
          type="button"
          class="add-btn"
          data-add-id="${escapeHtml(item.id)}"
          data-add-name="${escapeHtml(fullName)}"
          data-add-price="${item.price}"
          title="Tambah ${escapeHtml(item.name)} ke catatan pesanan"
          aria-label="Tambah ${escapeHtml(item.name)}"
        >+</button>
      </div>
    </div>
  `;
}

function renderAllMenus() {
  let totalVisibleItems = 0;

  // 1. Penyet Reguler
  const filteredReguler = PENYET_REGULER.filter(item =>
    matchesSearch(`${item.name} ${item.note} penyet reguler`)
  );
  const regulerSec = document.getElementById('sec-penyet-reguler');
  if (activeType !== 'minuman' && filteredReguler.length > 0) {
    regulerSec.classList.remove('hidden');
    totalVisibleItems += filteredReguler.length;
    document.getElementById('regulerGrid').innerHTML = filteredReguler.map(item => `
      <div class="reguler-card">
        <div class="reguler-left">
          ${item.img
            ? `<img class="reguler-thumb" src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" loading="lazy" />`
            : `<div class="reguler-badge-icon" aria-hidden="true">${item.icon || '🍽️'}</div>`
          }
          <div>
            <h3 class="reguler-name">${escapeHtml(item.name)}</h3>
            <p class="reguler-sub">${escapeHtml(item.note)}</p>
          </div>
        </div>
        <div class="reguler-prices">
          <button
            type="button"
            class="price-option-btn"
            data-add-id="${escapeHtml(item.id)}-nasi"
            data-add-name="Penyet ${escapeHtml(item.name)} (Lauk + Nasi)"
            data-add-price="${item.priceNasi}"
            title="Tambah ${escapeHtml(item.name)} + Nasi (${formatRp(item.priceNasi)})"
          >
            <span class="opt-label">+ Nasi</span>
            <span class="opt-val">${formatK(item.priceNasi)}</span>
          </button>
          <button
            type="button"
            class="price-option-btn"
            data-add-id="${escapeHtml(item.id)}-lauk"
            data-add-name="Penyet ${escapeHtml(item.name)} (Lauk Saja)"
            data-add-price="${item.priceLauk}"
            title="Tambah ${escapeHtml(item.name)} Lauk Saja (${formatRp(item.priceLauk)})"
          >
            <span class="opt-label">Lauk</span>
            <span class="opt-val">${formatK(item.priceLauk)}</span>
          </button>
        </div>
      </div>
    `).join('');
  } else {
    regulerSec.classList.add('hidden');
  }

  // 2. Spesial Paket 1 - 72
  const filteredPaketsAll = SPESIAL_PAKET.filter(p => {
    const matchText = matchesSearch(`paket ${p.no} paket${p.no} ${p.lauk} ${p.desc}`);
    const matchLauk = searchQuery ? true : (activePaketLauk === 'Semua' || p.lauk === activePaketLauk);
    return matchText && matchLauk;
  });

  const paketSec = document.getElementById('sec-penyet-paket');
  const paketFiltersEl = document.getElementById('paketFilters');
  const paketToggleWrap = document.getElementById('paketToggleWrap');
  const toggleBtn = document.getElementById('toggleAllPaketBtn');

  if (activeType !== 'minuman' && filteredPaketsAll.length > 0) {
    paketSec.classList.remove('hidden');
    totalVisibleItems += filteredPaketsAll.length;
    paketFiltersEl.classList.toggle('hidden', Boolean(searchQuery));

    const shouldCollapse = !searchQuery && activePaketLauk === 'Semua' && !showAllPakets;
    const visiblePakets = shouldCollapse ? filteredPaketsAll.slice(0, 12) : filteredPaketsAll;

    document.getElementById('paketGrid').innerHTML = visiblePakets.map(p => `
      <div class="paket-card">
        <div>
          <span class="paket-num">Paket ${p.no}</span>
          <p class="paket-desc">${escapeHtml(p.desc)}</p>
        </div>
        <div class="paket-right">
          <span class="price-tag">${formatK(p.price)}</span>
          <button
            type="button"
            class="add-btn"
            data-add-id="paket-${p.no}"
            data-add-name="Paket ${p.no} (${escapeHtml(p.desc)})"
            data-add-price="${p.price}"
            title="Tambah Paket ${p.no}"
            aria-label="Tambah Paket ${p.no}"
          >+</button>
        </div>
      </div>
    `).join('');

    if (!searchQuery && activePaketLauk === 'Semua' && filteredPaketsAll.length > 12) {
      paketToggleWrap.classList.remove('hidden');
      toggleBtn.textContent = showAllPakets
        ? 'Ringkas Tampilan Paket'
        : `Lihat Semua ${filteredPaketsAll.length} Paket`;
    } else {
      paketToggleWrap.classList.add('hidden');
    }
  } else {
    paketSec.classList.add('hidden');
  }

  // 3. Warung Trethan Dhibik - Bebek Khas Madura
  const filteredUtama = TRETHAN_UTAMA.filter(i =>
    matchesSearch(`${i.name} ${i.note} bebek madura warung trethan dhibik`)
  );
  const filteredAlacarte = TRETHAN_ALACARTE.filter(i =>
    matchesSearch(`${i.name} ${i.note} bebek madura alacarte warung trethan dhibik`)
  );
  const bebekSec = document.getElementById('sec-bebek-madura');

  if (activeType !== 'minuman' && (filteredUtama.length > 0 || filteredAlacarte.length > 0)) {
    bebekSec.classList.remove('hidden');
    totalVisibleItems += filteredUtama.length + filteredAlacarte.length;

    const utamaBox = document.getElementById('trethanUtamaBox');
    const alaBox = document.getElementById('trethanAlacarteBox');

    utamaBox.classList.toggle('hidden', filteredUtama.length === 0);
    alaBox.classList.toggle('hidden', filteredAlacarte.length === 0);

    document.getElementById('trethanUtamaList').innerHTML = filteredUtama
      .map(i => renderSimpleRow(i, 'Trethan Dhibik')).join('');
    document.getElementById('trethanAlacarteList').innerHTML = filteredAlacarte
      .map(i => renderSimpleRow(i, 'Alacarte')).join('');
  } else {
    bebekSec.classList.add('hidden');
  }

  // 4. Minuman Spesial
  const filteredSpecialDrinks = MINUMAN_SPESIAL.filter(i =>
    matchesSearch(`${i.name} ${i.note} minuman spesial`)
  );
  const spcDrinkSec = document.getElementById('sec-minuman-spesial');
  if (activeType !== 'makanan' && filteredSpecialDrinks.length > 0) {
    spcDrinkSec.classList.remove('hidden');
    totalVisibleItems += filteredSpecialDrinks.length;
    document.getElementById('specialDrinkGrid').innerHTML = filteredSpecialDrinks.map(item => `
      <article class="drink-photo-card">
        <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" loading="lazy" />
        <div class="drink-card-body">
          <div>
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.note)}</p>
          </div>
          <div class="drink-card-footer">
            <span class="price-tag">${formatK(item.price)}</span>
            <button
              type="button"
              class="add-btn"
              data-add-id="${escapeHtml(item.id)}"
              data-add-name="${escapeHtml(item.name)}"
              data-add-price="${item.price}"
              title="Tambah ${escapeHtml(item.name)}"
              aria-label="Tambah ${escapeHtml(item.name)}"
            >+</button>
          </div>
        </div>
      </article>
    `).join('');
  } else {
    spcDrinkSec.classList.add('hidden');
  }

  // 5. Jus Buah & Pop Ice
  const filteredJus = JUS_BUAH.filter(i =>
    matchesSearch(`${i.name} ${i.note} jus buah`)
  );
  const jusSec = document.getElementById('sec-jus-buah');
  if (activeType !== 'makanan' && filteredJus.length > 0) {
    jusSec.classList.remove('hidden');
    totalVisibleItems += filteredJus.length;
    document.getElementById('jusBuahList').innerHTML = filteredJus
      .map(i => renderSimpleRow(i)).join('');
  } else {
    jusSec.classList.add('hidden');
  }

  // 6. Minuman Seduh
  const filteredSeduh = MINUMAN_SEDUH.filter(i =>
    matchesSearch(`${i.name} ${i.note} minuman seduh kopi susu teh`)
  );
  const seduhSec = document.getElementById('sec-minuman-seduh');
  if (activeType !== 'makanan' && filteredSeduh.length > 0) {
    seduhSec.classList.remove('hidden');
    totalVisibleItems += filteredSeduh.length;
    document.getElementById('minumanSeduhList').innerHTML = filteredSeduh
      .map(i => renderSimpleRow(i)).join('');
  } else {
    seduhSec.classList.add('hidden');
  }

  // 7. Minuman Warung Trethan Dhibik
  const filteredMinumanTrethan = MINUMAN_TRETHAN.filter(i =>
    matchesSearch(`${i.name} ${i.note} minuman trethan cendol`)
  );
  const mtrSec = document.getElementById('sec-minuman-trethan');
  if (activeType !== 'makanan' && filteredMinumanTrethan.length > 0) {
    mtrSec.classList.remove('hidden');
    totalVisibleItems += filteredMinumanTrethan.length;
    document.getElementById('minumanTrethanList').innerHTML = filteredMinumanTrethan
      .map(i => renderSimpleRow(i, 'Trethan')).join('');
  } else {
    mtrSec.classList.add('hidden');
  }

  // Toggle group wrappers & quick nav pills
  const hasMakanan = !regulerSec.classList.contains('hidden') ||
                     !paketSec.classList.contains('hidden') ||
                     !bebekSec.classList.contains('hidden');
  const hasMinuman = !spcDrinkSec.classList.contains('hidden') ||
                     !jusSec.classList.contains('hidden') ||
                     !seduhSec.classList.contains('hidden') ||
                     !mtrSec.classList.contains('hidden');

  document.querySelector('[data-group="makanan"]').classList.toggle('hidden', !hasMakanan);
  document.querySelector('[data-group="minuman"]').classList.toggle('hidden', !hasMinuman);

  document.querySelectorAll('.sec-pill').forEach(pill => {
    const targetId = pill.getAttribute('href').slice(1);
    const targetEl = document.getElementById(targetId);
    pill.classList.toggle('hidden', !targetEl || targetEl.classList.contains('hidden'));
  });

  // Search Status & Empty State
  const searchStatus = document.getElementById('searchStatus');
  if (searchQuery) {
    searchStatus.classList.remove('hidden');
    searchStatus.textContent = `Menampilkan ${totalVisibleItems} menu untuk pencarian "${document.getElementById('searchInput').value.trim()}"`;
  } else {
    searchStatus.classList.add('hidden');
  }

  document.getElementById('emptyState').classList.toggle('hidden', totalVisibleItems > 0);
}

// =========================================================================
// ORDER CALCULATOR / CART
// =========================================================================

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 2000);
}

function addToCart(id, name, priceK) {
  const existing = cart.get(id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.set(id, { id, name, priceK: Number(priceK), qty: 1 });
  }
  updateCartUI();
  showToast(`✓ Ditambahkan: ${name}`);
}

function changeCartQty(id, delta) {
  const item = cart.get(id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart.delete(id);
  }
  updateCartUI();
}

function updateCartUI() {
  let totalQty = 0;
  let totalPriceK = 0;
  cart.forEach(item => {
    totalQty += item.qty;
    totalPriceK += item.qty * item.priceK;
  });

  const cartBar = document.getElementById('cartBar');
  const cartModal = document.getElementById('cartModal');

  if (totalQty === 0) {
    cartBar.classList.add('hidden');
    cartModal.classList.add('hidden');
    return;
  }

  cartBar.classList.remove('hidden');
  document.getElementById('cartCountBadge').textContent = totalQty;
  document.getElementById('cartTotalText').textContent = formatRp(totalPriceK);
  document.getElementById('modalTotalAmount').textContent = formatRp(totalPriceK);

  const listEl = document.getElementById('cartItemsList');
  listEl.innerHTML = Array.from(cart.values()).map(item => `
    <div class="cart-item-row">
      <div>
        <p class="cart-item-title">${escapeHtml(item.name)}</p>
        <p class="cart-item-sub">${formatRp(item.priceK)} × ${item.qty} = <strong>${formatRp(item.priceK * item.qty)}</strong></p>
      </div>
      <div class="qty-controls">
        <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-qty-delta="-1" aria-label="Kurangi jumlah">−</button>
        <span class="qty-val">${item.qty}</span>
        <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-qty-delta="1" aria-label="Tambah jumlah">+</button>
      </div>
    </div>
  `).join('');
}

function buildOrderText() {
  const tableInfo = document.getElementById('customerNameInput').value.trim();
  const lines = ['*PESANAN ANGKRINGAN PENDOPO*'];
  if (tableInfo) lines.push(`Meja/Nama: ${tableInfo}`);
  lines.push('------------------------------');

  let totalK = 0;
  cart.forEach(item => {
    const subK = item.qty * item.priceK;
    totalK += subK;
    lines.push(`• ${item.qty}x ${item.name} — ${formatRp(subK)}`);
  });

  lines.push('------------------------------');
  lines.push(`*Total Estimasi: ${formatRp(totalK)}*`);
  return lines.join('\n');
}

// =========================================================================
// EVENT LISTENERS
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {
  renderPaketFilters();
  renderAllMenus();

  // Type Tabs (Semua / Makanan / Minuman)
  document.querySelectorAll('.type-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      activeType = btn.dataset.type;
      document.querySelectorAll('.type-tab').forEach(b => {
        const selected = b === btn;
        b.classList.toggle('active', selected);
        b.setAttribute('aria-selected', String(selected));
      });
      renderAllMenus();
    });
  });

  // Search Input
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');

  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    clearSearchBtn.classList.toggle('hidden', !searchQuery);
    renderAllMenus();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.classList.add('hidden');
    searchInput.focus();
    renderAllMenus();
  });

  document.getElementById('resetFilterBtn').addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    activeType = 'all';
    activePaketLauk = 'Semua';
    clearSearchBtn.classList.add('hidden');
    document.querySelectorAll('.type-tab').forEach(b => {
      b.classList.toggle('active', b.dataset.type === 'all');
      b.setAttribute('aria-selected', String(b.dataset.type === 'all'));
    });
    renderPaketFilters();
    renderAllMenus();
  });

  // Paket Lauk Filter Delegation
  document.getElementById('paketFilters').addEventListener('click', e => {
    const chip = e.target.closest('.paket-chip');
    if (!chip) return;
    activePaketLauk = chip.dataset.lauk;
    renderPaketFilters();
    renderAllMenus();
  });

  // Toggle All 72 Pakets
  document.getElementById('toggleAllPaketBtn').addEventListener('click', () => {
    showAllPakets = !showAllPakets;
    renderAllMenus();
  });

  // Add to Cart Delegation
  document.body.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      addToCart(addBtn.dataset.addId, addBtn.dataset.addName, Number(addBtn.dataset.addPrice));
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-id]');
    if (qtyBtn) {
      changeCartQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta));
    }
  });

  // Modal Controls
  const cartModal = document.getElementById('cartModal');
  document.getElementById('openCartBtn').addEventListener('click', () => {
    cartModal.classList.remove('hidden');
  });

  document.getElementById('closeCartBtn').addEventListener('click', () => {
    cartModal.classList.add('hidden');
  });

  cartModal.addEventListener('click', e => {
    if (e.target === cartModal) cartModal.classList.add('hidden');
  });

  document.getElementById('clearCartBtn').addEventListener('click', () => {
    cart.clear();
    updateCartUI();
    showToast('Catatan pesanan dikosongkan');
  });

  document.getElementById('copyOrderBtn').addEventListener('click', async () => {
    const text = buildOrderText();
    try {
      await navigator.clipboard.writeText(text);
      showToast('✓ Daftar pesanan berhasil disalin!');
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('✓ Daftar pesanan berhasil disalin!');
    }
  });
});
