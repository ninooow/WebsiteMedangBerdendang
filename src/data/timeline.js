/**
 * Timeline Data - KKN-PPM UGM Medang Berdendang 2026
 * Project journey from preparation to evaluation
 */

export const timelineEvents = [
  {
    id: 1,
    phase: 'Persiapan',
    icon: '📋',
    date: 'Januari - Februari 2026',
    description: 'Fase persiapan matang meliputi riset literatur, pembentukan tim, koordinasi dengan stakeholder, dan desain program komprehensif.',
    activities: [
      'Pembentukan tim KKN-PPM',
      'Riset kebutuhan masyarakat',
      'Koordinasi dengan pemerintah desa',
      'Desain dan perencanaan program',
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    phase: 'Survei & Immersion',
    icon: '🔍',
    date: 'Maret 2026',
    description: 'Survei mendalam ke Pulau Medang untuk memahami konteks sosial, budaya, ekonomi, dan lingkungan masyarakat lokal.',
    activities: [
      'Field survey ke Desa Bugis & Bajo',
      'Focus Group Discussion',
      'Pemetaan potensi lokal',
      'Baseline assessment',
    ],
    color: 'from-purple-500 to-violet-500',
  },
  {
    id: 3,
    phase: 'Implementasi',
    icon: '🚀',
    date: 'April - Mei 2026',
    description: 'Pelaksanaan penuh 10 program KKN-PPM dengan melibatkan partisipasi aktif masyarakat dan stakeholder lokal.',
    activities: [
      'Peluncuran semua program utama',
      'Workshop & pelatihan komunitas',
      'Implementasi proyek infrastruktur',
      'Aktivasi ekonomi lokal',
    ],
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    phase: 'Monitoring & Engagement',
    icon: '📊',
    date: 'Juni - Agustus 2026',
    description: 'Monitoring berkelanjutan, evaluasi progress, dan engagement intensif untuk memastikan keberlanjutan program.',
    activities: [
      'Monitoring berkala setiap program',
      'Pendampingan intensif kelompok sasaran',
      'Penyesuaian strategi berdasarkan feedback',
      'Dokumentasi kemajuan',
    ],
    color: 'from-orange-500 to-amber-500',
  },
  {
    id: 5,
    phase: 'Evaluasi & Sustainability',
    icon: '🎯',
    date: 'September - Oktober 2026',
    description: 'Evaluasi komprehensif dampak program, pembelajaran, dan rencana keberlanjutan untuk fase pasca-KKN.',
    activities: [
      'Evaluasi dampak program',
      'Learning workshop bersama stakeholder',
      'Rencana keberlanjutan program',
      'Laporan akhir & rekomendasi',
    ],
    color: 'from-red-500 to-pink-500',
  },
];

export const milestones = [
  { date: '15 Januari', event: 'Kick-off Meeting', status: 'completed' },
  { date: '28 Februari', event: 'Tim Berangkat ke Pulau Medang', status: 'completed' },
  { date: '15 Maret', event: 'Community Meeting Pertama', status: 'in-progress' },
  { date: '01 April', event: 'Peluncuran Semua Program', status: 'upcoming' },
  { date: '30 Oktober', event: 'Penutupan & Evaluasi Akhir', status: 'upcoming' },
];

export default timelineEvents;
