/* ==========================================================
   DATA
   ========================================================== */

const NAMA = {
  m: 'Makanan Utama',
  k: 'Kue & Jajanan',
  d: 'Minuman'
};

// [nama, asal, kategori, [tag], deskripsi, bahan, cerita, gambar(opsional)]
const DATA = [
  [
    'Laksa',
    'Kepulauan Riau dan pesisir Melayu',
    'm',
    ['Makanan Utama', 'Berkuah'],
    'Hidangan mi berkuah santan yang gurih dan harum rempah. Biasanya disajikan dengan ikan dan sayuran segar.',
    'Mi, santan, ikan, kunyit, serai, lengkuas',
    'Kuah santan kuning menjadi ciri khas hidangan pesisir yang kaya ikan.',
    'images/Laksa.webp'
  ],
  [
    'Mi Lendir',
    'Kepulauan Riau',
    'm',
    ['Makanan Utama', 'Sarapan'],
    'Mi kuning yang disiram kuah kacang dan ubi yang kental sehingga bertekstur \'lendir\'. Lazim disajikan dengan tauge, telur rebus, dan sambal.',
    'Mi kuning, kacang tanah, ubi jalar, tauge, telur',
    'Dikenal sebagai sarapan khas Tanjungpinang dan sekitarnya.',
    'images/Mi Lendir.jpg'
  ],
  [
    'Gonggong Rebus',
    'Kepulauan Riau',
    'm',
    ['Makanan Utama', 'Hasil Laut'],
    'Siput laut yang direbus sederhana lalu dinikmati dengan sambal. Teksturnya kenyal dengan rasa gurih alami.',
    'Siput gonggong, air, garam, sambal',
    'Menjadi ikon wisata kuliner pesisir Kepulauan Riau.',
    'images/Gonggong Rebus.webp'
  ],
  [
    'Otak-otak',
    'Kepulauan Riau dan Riau',
    'k',
    ['Kue & Jajanan', 'Hasil Laut'],
    'Adonan ikan berbumbu yang dibungkus daun lalu dibakar. Aromanya harum dengan rasa gurih dan sedikit pedas.',
    'Ikan tenggiri, sagu, santan, cabai, daun pisang',
    'Camilan khas yang mudah dijumpai di pasar dan pinggir jalan.',
    'images/otak-otak.jpg'
  ],
  [
    'Asam Pedas Ikan',
    'Riau, Kepulauan Riau, dan Semenanjung Melayu',
    'm',
    ['Makanan Utama', 'Berkuah'],
    'Ikan dimasak dalam kuah merah yang asam dan pedas. Rasanya segar dan membangkitkan selera.',
    'Ikan, cabai, asam jawa, tomat, kemangi',
    'Hidangan harian yang ada di hampir semua rumah Melayu pesisir.',
    'images/Asam Pedas Ikan.jpg'
  ],
  [
    'Nasi Lemak',
    'Dunia Melayu: Semenanjung, Sumatra, dan Kepulauan Riau',
    'm',
    ['Makanan Utama', 'Sarapan'],
    'Nasi gurih yang dimasak dengan santan dan daun pandan. Disajikan bersama sambal, ikan teri, kacang, dan telur.',
    'Beras, santan, pandan, sambal, teri, telur',
    'Dahulu bekal pelaut dan petani sebelum menjadi sarapan nasional.',
    'images/Nasi Lemak.jpg'
  ],
  [
    'Pulut Kuning',
    'Dunia Melayu',
    'm',
    ['Makanan Utama', 'Hidangan Adat'],
    'Ketan berwarna kuning dengan rasa gurih lembut. Disantap bersama lauk seperti serunding atau rendang.',
    'Ketan, kunyit, santan, garam',
    'Warna kuning melambangkan kemuliaan dalam adat Melayu.',
    'images/Pulut Kuning.jpeg'
  ],
  [
    'Luti Gendang',
    'Tarempa, Kepulauan Anambas',
    'k',
    ['Kue & Jajanan', 'Oleh-oleh'],
    'Roti goreng berbentuk lonjong dengan isian abon ikan berbumbu. Teksturnya renyah di luar dan lembut di dalam, dengan cita rasa gurih dan sedikit manis.',
    'Tepung terigu, ragi, gula, isian ikan atau kelapa berbumbu',
    'Jajanan khas Anambas yang kerap dijadikan buah tangan.',
    'images/Luti Gendang.jpeg'
  ],
  [
    'Kue Bangkit',
    'Riau dan Semenanjung Melayu',
    'k',
    ['Kue & Jajanan', 'Hari Raya'],
    'Kue kering yang renyah dan lumer di mulut. Aromanya harum dengan rasa manis lembut.',
    'Tepung sagu, santan, gula, telur',
    'Kue wajib di meja hari raya.',
    'images/Kue Bangkit.jpeg'
  ],
  [
    'Roti Jala',
    'Dunia Melayu',
    'k',
    ['Kue & Jajanan', 'Jamuan'],
    'Roti tipis berpola jala yang lembut. Biasanya dimakan dengan kuah kari.',
    'Tepung terigu, telur, susu, kunyit',
    'Hidangan jamuan hari raya dan acara keluarga.',
    'images/Roti Jala.jpeg'
  ],
  [
    'Mi Tarempa',
    'Tarempa, Kepulauan Anambas',
    'm',
    ['Makanan Utama', 'Hasil Laut'],
    'Mi berbentuk pipih dengan bumbu merah yang gurih dan pedas, dipadukan dengan potongan ikan tongkol. Tersedia dalam versi basah, lembap, atau kering.',
    'Mi pipih, ikan tongkol, cabai, bawang, tauge',
    'Berasal dari Tarempa di Kepulauan Anambas dan kini mudah dijumpai di berbagai daerah Kepri.',
    'images/Mi Tarempa.jpg'
  ],
  [
    'Lendot',
    'Kabupaten Karimun, Kepulauan Riau',
    'm',
    ['Makanan Utama', 'Makanan Tradisional'],
    'Hidangan tradisional berbahan sagu dengan kuah kental, sayuran, dan hasil laut yang memiliki cita rasa gurih.',
    'Sagu, udang, sayuran, cabai, bawang',
    'Makanan tradisional masyarakat pesisir Karimun yang memanfaatkan sagu dan hasil laut.',
    'images/Lendot.jpeg'
  ],
  [
    'Air Dohot',
    'Pulau Penyengat, Kepulauan Riau',
    'd',
    ['Minuman', 'Warisan Tradisional'],
    'Minuman tradisional Melayu berbahan campuran buah-buahan kering dan gula batu. Memiliki cita rasa manis dengan perpaduan rasa buah yang khas.',
    'Buah kering, gula batu, air',
    'Minuman tradisional yang lekat dengan Pulau Penyengat.',
    'images/Air Dohot.jpeg'
  ],
  [
    'Kopi Sekanak',
    'Kepulauan Riau',
    'd',
    ['Minuman', 'Warisan Tradisional'],
    'Kopi tradisional Melayu yang dipadukan dengan berbagai rempah pilihan. Memiliki aroma harum, cita rasa kuat, dan memberikan sensasi hangat.',
    'Kopi, rempah pilihan, gula',
    'Kopi berempah yang disajikan hangat untuk menjamu tamu.',
    'images/Kopi Sekanak.jpeg'
  ],
  [
    'Laksamana Mengamuk',
    'Riau dan Kepulauan Riau',
    'd',
    ['Minuman', 'Minuman Dingin'],
    'Minuman khas Melayu Riau berbahan dasar buah kuini yang dipadukan dengan santan dan gula, menghasilkan rasa manis, gurih, dan menyegarkan.',
    'Buah kuini, santan, gula, es',
    'Namanya unik dan sering menjadi pembuka obrolan tentang kuliner Riau.',
    'images/Laksamana Mengamuk.jpeg'
  ]
];

const SEJARAH = [
  [
    'Perdagangan Rempah',
    'Kawasan Melayu sejak lama menjadi bagian dari perdagangan rempah Nusantara. Lada, cengkih, pala, dan kayu manis memperkaya masakan sekaligus menjadi komoditas berharga.'
  ],
  [
    'Jalur Maritim Selat Malaka',
    'Pelabuhan di sepanjang selat ramai disinggahi pedagang dari berbagai penjuru. Dari sinilah bahan, bumbu, dan teknik memasak baru masuk ke dapur masyarakat pesisir.'
  ],
  [
    'Akulturasi dengan Arab',
    'Pedagang dan ulama dari Timur Tengah membawa pengaruh pada olahan berempah, penggunaan samin, serta tradisi jamuan, berpadu dengan nilai-nilai Islam dalam adat makan Melayu.'
  ],
  [
    'Akulturasi dengan India',
    'Hubungan dengan pedagang India memperkaya penggunaan rempah kering dan masakan berkuah kental seperti kari. Pengaruhnya terasa pada gulai, roti, dan minuman teh.'
  ],
  [
    'Akulturasi dengan Tionghoa',
    'Komunitas Tionghoa memperkenalkan beragam olahan mi serta teknik menumis. Perpaduannya dengan santan dan rempah lokal melahirkan hidangan khas pesisir.'
  ],
  [
    'Pengaruh Eropa',
    'Kedatangan Portugis, Belanda, dan Inggris turut membawa bahan dan teknik baru, termasuk tanaman dari benua Amerika seperti cabai yang kini lekat dengan rasa pedas Melayu.'
  ],
  [
    'Kesultanan Malaka',
    'Malaka berkembang sebagai bandar dagang besar pada abad ke-15. Kota ini menjadi pusat pertemuan budaya, termasuk tradisi makan yang kemudian menyebar ke wilayah Melayu lainnya.'
  ],
  [
    'Johor-Riau',
    'Setelah Malaka jatuh, tradisi istana dan adat Melayu dilanjutkan oleh Kesultanan Johor-Riau. Dapur kerajaan turut menjaga resep dan tata cara jamuan.'
  ],
  [
    'Riau-Lingga',
    'Pada masa Riau-Lingga, Pulau Penyengat dan Daik Lingga dikenal sebagai pusat budaya dan sastra Melayu. Tradisi kuliner pesisir kepulauan terus hidup hingga kini.'
  ]
];

const BUDAYA = [
  [
    'Kenduri',
    'Kenduri adalah jamuan bersama untuk syukuran, doa selamat, atau peringatan. Hidangan disiapkan secara gotong royong oleh keluarga dan tetangga.'
  ],
  [
    'Hari Raya',
    'Saat Lebaran, rumah dipenuhi juadah seperti kue kering, lemang, dan aneka masakan. Menyuguhkan hidangan kepada tamu adalah silaturahmi.'
  ],
  [
    'Pernikahan',
    'Pesta pernikahan menghadirkan hidangan istimewa, sering kali dengan pulut kuning dan aneka lauk. Kuning dipandang sebagai warna kebesaran dalam adat Melayu.'
  ],
  [
    'Tepak Sirih',
    'Tepak sirih adalah wadah sirih pinang yang disuguhkan untuk menyambut tamu dan dalam upacara adat. Ia melambangkan penghormatan, keramahan, dan persaudaraan.'
  ],
  [
    'Makan Bersaprah',
    'Makan bersaprah berarti duduk bersama menghadap hidangan yang dihamparkan di atas kain saprah. Tradisi ini menumbuhkan kebersamaan, kesetaraan, dan sopan santun di meja makan.'
  ]
];

/* ==========================================================
   UTILITAS & STATE
   ========================================================== */

const $ = s => document.querySelector(s);

const esc = s => s.replace(/[&<>"]/g, c => ({
  '&': '&',
  '<': '<',
  '>': '>',
  '"': '"'
}[c]));

let filter = 'semua';
let kata = '';

/* ==========================================================
   KONTEN STATIS
   ========================================================== */

$('#timeline').innerHTML = SEJARAH
  .map(([j, t]) => `<li><h3>${j}</h3><p>${t}</p></li>`)
  .join('');

$('#budayaGrid').innerHTML = BUDAYA
  .map(([j, t]) => `<article><h3>${j}</h3><p>${t}</p></article>`)
  .join('');

/* ==========================================================
   KARTU
   ========================================================== */

const thumb = (d, label) =>
  `<div class="thumb"${d[7] ? ` style="background-image:url('${d[7]}')"` : ''}>${label ? `<span>${esc(d[0])}</span>` : ''}</div>`;

const tags = d =>
  `<div class="tags">${d[3].map(t => `<span>${esc(t)}</span>`).join('')}</div>`;

const kartu = (d, i) =>
  `<button class="card" data-i="${i}">${thumb(d, true)}<div class="body"><h4>${esc(d[0])}</h4><p class="asal">${esc(d[1])}</p><p>${esc(d[4])}</p>${tags(d)}</div></button>`;

const grup = (judul, arr, id) =>
  `<div class="grup" id="${id}"><h3>${judul} (${arr.length})</h3>${
    arr.length
      ? `<div class="cards">${arr.map(d => kartu(d, DATA.indexOf(d))).join('')}</div>`
      : '<p class="kosong">Tidak ada hidangan yang cocok pada bagian ini.</p>'
  }</div>`;

function render() {
  const q = kata.trim().toLowerCase();

  const cocok = DATA.filter(d =>
    (filter === 'semua' || d[2] === filter) &&
    (!q || [d[0], d[1], d[4], d[5], d[3].join(' ')].join(' ').toLowerCase().includes(q))
  );

  const makanan = cocok.filter(d => d[2] !== 'd');
  const minuman = cocok.filter(d => d[2] === 'd');
  const judulMakanan = filter === 'm' || filter === 'k' ? NAMA[filter] : 'Makanan';
  const judulPencarian = q
    ? `<p class="intro">Hasil pencarian "${esc(kata.trim())}"</p>`
    : '';

  $('#hasil').innerHTML = judulPencarian +
    grup(judulMakanan, makanan, 'makanan') +
    grup('Minuman', minuman, 'minuman');
}

$('#chips').addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (!b) return;

  filter = b.dataset.f;
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
  render();
});

$('#q').addEventListener('input', e => {
  kata = e.target.value;
  render();
});

/* ==========================================================
   MODAL
   ========================================================== */

const modal = $('#modal');
let terakhir = null;

function buka(i) {
  const d = DATA[i];

  $('#mThumb').style.backgroundImage = d[7] ? `url('${d[7]}')` : '';
  $('#mJudul').textContent = d[0];
  $('#mAsal').textContent = d[1];
  $('#mDesc').textContent = d[4];
  $('#mBahan').textContent = d[5];
  $('#mCerita').textContent = d[6];
  $('#mTags').innerHTML = d[3].map(t => `<span>${esc(t)}</span>`).join('');

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#tutup').focus();
}

function tutup() {
  modal.hidden = true;
  document.body.style.overflow = '';
  terakhir && terakhir.focus();
}

$('#hasil').addEventListener('click', e => {
  const c = e.target.closest('.card');
  if (c) {
    terakhir = c;
    buka(+c.dataset.i);
  }
});

$('#tutup').addEventListener('click', tutup);

modal.addEventListener('click', e => {
  if (e.target === modal) tutup();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.hidden) tutup();
});

/* ==========================================================
   MENU AKTIF SAAT SCROLL
   ========================================================== */

const links = [...document.querySelectorAll('.nav nav a')];

function menuAktif() {
  const batas = window.innerHeight * 0.4;
  let aktif = 'beranda';

  ['beranda', 'sejarah', 'makanan', 'minuman', 'budaya', 'tentang'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= batas) aktif = id;
  });

  links.forEach(a => a.classList.toggle('on', a.hash === '#' + aktif));
}

window.addEventListener('scroll', menuAktif);
menuAktif();

/* ==========================================================
   INISIALISASI
   ========================================================== */

render();
