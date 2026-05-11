/**
 * Location & Village Data - Desa Bugis & Desa Bajo
 */

export const villages = [
  {
    id: 1,
    name: 'Desa Bugis',
    image: '/images/desa-bugis.jpg',
    description: 'Desa Bugis adalah komunitas pesisir yang kaya dengan warisan budaya maritim yang kuat. Penduduk mayoritas adalah nelayan dan pengrajin tradisional.',
    population: 1500,
    culture: 'Maritim, Nelayan',
    challenges: [
      'Keterbatasan akses layanan kesehatan berkualitas',
      'Pendapatan nelayan yang fluktuatif',
      'Pendidikan anak-anak terbatas',
      'Potensi pariwisata belum dimaksimalkan',
    ],
    potentials: [
      'Kekayaan sumber daya laut',
      'Kerajinan tangan tradisional',
      'Budaya lokal yang unik',
      'Lokasi strategis untuk pariwisata berkelanjutan',
    ],
    coordinates: { lat: -8.4521, lng: 118.2345 },
    highlights: [
      '🐟 Nelayan tradisional',
      '🛶 Perahu layar khas',
      '🏘️ Kampung terpadu',
      '🎨 Kerajinan lokal',
    ],
  },
  {
    id: 2,
    name: 'Desa Bajo',
    image: '/images/desa-bajo.jpg',
    description: 'Desa Bajo adalah permukiman tradisional dengan masyarakat yang hidup harmonis bersama alam. Mayoritas masyarakat bekerja sebagai petani dan peternak.',
    population: 1500,
    culture: 'Agraris, Peternakan',
    challenges: [
      'Ketergantungan pada pertanian konvensional',
      'Akses pasar hasil pertanian terbatas',
      'Infrastruktur desa yang masih minimal',
      'Literasi digital masih rendah',
    ],
    potentials: [
      'Lahan pertanian yang subur',
      'Potensi agriturisme',
      'Produk lokal berkualitas tinggi',
      'Komunitas yang solid dan gotong royong',
    ],
    coordinates: { lat: -8.4634, lng: 118.2512 },
    highlights: [
      '🌾 Pertanian organik',
      '🐄 Peternakan tradisional',
      '🏞️ Pemandangan alam indah',
      '🤝 Komunitas kuat',
    ],
  },
];

export const logoPhilosophy = [
  {
    id: 1,
    title: 'Figur Manusia',
    description: 'Merepresentasikan kolaborasi, keterlibatan aktif, dan pemberdayaan masyarakat sebagai pusat dari seluruh program KKN-PPM.',
    meaning: 'Manusia sebagai agen perubahan dan inovator pembangunan berkelanjutan',
    icon: '👥',
  },
  {
    id: 2,
    title: 'Pohon Kelapa',
    description: 'Simbol ketangguhan, kesejahteraan, dan penghormatan terhadap kearifan lokal Pulau Medang yang telah ada turun temurun.',
    meaning: 'Pemberdayaan berkelanjutan dan pemanfaatan potensi lokal secara optimal',
    icon: '🌴',
  },
  {
    id: 3,
    title: 'Perahu Layar',
    description: 'Melambangkan pergerakan maju, inovasi, dan semangat menjelajahi peluang baru untuk kemajuan bersama.',
    meaning: 'Navigasi menuju masa depan yang lebih cerah dan berkelanjutan',
    icon: '⛵',
  },
  {
    id: 4,
    title: 'Gugusan Pulau & Laut',
    description: 'Mewakili kekayaan alam Nusa Tenggara, konektivitas, dan identitas geografis Pulau Medang yang unik.',
    meaning: 'Kesatuan dalam keberagaman dan kekuatan komunitas pulau-pulau',
    icon: '🏝️',
  },
  {
    id: 5,
    title: 'Gradasi Langit',
    description: 'Menggambarkan harapan, optimisme, dan visi cerah untuk masa depan masyarakat Medang yang sejahtera.',
    meaning: 'Dari gelap menuju terang: transformasi melalui pemberdayaan',
    icon: '🌅',
  },
  {
    id: 6,
    title: 'Lingkaran Biru',
    description: 'Mencerminkan kelestarian lingkungan, siklus keberlanjutan, dan komitmen terhadap pertumbuhan yang inklusif dan berkelanjutan.',
    meaning: 'Pembangunan berkelanjutan sebagai fondasi untuk generasi mendatang',
    icon: '♻️',
  },
];

export const villageStats = {
  'Desa Bugis': {
    population: 1500,
    households: 300,
    primaryOccupation: 'Nelayan',
    secondaryOccupation: 'Kerajinan Tangan',
  },
  'Desa Bajo': {
    population: 1500,
    households: 300,
    primaryOccupation: 'Pertanian',
    secondaryOccupation: 'Peternakan',
  },
};

export default {
  villages,
  logoPhilosophy,
  villageStats,
};
