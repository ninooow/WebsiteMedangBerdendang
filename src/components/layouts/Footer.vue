<template>
  <footer class="footer">
    <div class="footer-content max-w-container container-fluid">
      <!-- Main Footer Grid -->
      <div class="footer-grid">
        <!-- Brand Column -->
        <div class="footer-column">
          <div class="footer-logo">
            <span class="logo-text">Medang</span>
            <span class="logo-subtext">Berdendang 2026</span>
          </div>
          <p class="footer-mission">
            Dari Pulau Medang, kami belajar bahwa pemberdayaan bukan sekadar program, tetapi
            tentang tumbuh dan bergerak bersama masyarakat.
          </p>
          <div class="footer-social">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.url"
              :title="social.name"
              class="social-icon"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ social.icon }}
            </a>
          </div>
        </div>

        <!-- Navigation Column -->
        <div class="footer-column">
          <h4 class="footer-column-title">Navigasi</h4>
          <ul class="footer-links">
            <li v-for="link in navLinks" :key="link.label">
              <a :href="link.href" class="footer-link">{{ link.label }}</a>
            </li>
          </ul>
        </div>

        <!-- Program Column -->
        <div class="footer-column">
          <h4 class="footer-column-title">Program Utama</h4>
          <ul class="footer-links">
            <li><a href="#program" class="footer-link">GEMARI</a></li>
            <li><a href="#program" class="footer-link">Medang Care</a></li>
            <li><a href="#program" class="footer-link">MedangUp!</a></li>
            <li><a href="#program" class="footer-link">SAMPAN</a></li>
          </ul>
        </div>

        <!-- Contact Column -->
        <div class="footer-column">
          <h4 class="footer-column-title">Hubungi Kami</h4>
          <div class="footer-contact">
            <p class="contact-item">
              <span class="contact-icon">📧</span>
              medang@ugm.ac.id
            </p>
            <p class="contact-item">
              <span class="contact-icon">📱</span>
              +62 812-3456-7890
            </p>
            <p class="contact-item">
              <span class="contact-icon">📍</span>
              Pulau Medang, Sumbawa
            </p>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <div class="footer-bottom-content">
          <p class="copyright">
            © 2026 KKN-PPM UGM Medang Berdendang. Semua Hak Dilindungi.
          </p>
          <div class="footer-bottom-links">
            <a href="#" class="bottom-link">Kebijakan Privasi</a>
            <span class="divider">|</span>
            <a href="#" class="bottom-link">Syarat & Ketentuan</a>
          </div>
        </div>

        <!-- UGM Credit -->
        <div class="ugm-credit">
          <p class="text-sm text-white/70">
            Inisiatif dari <span class="font-semibold">Universitas Gadjah Mada</span>
          </p>
        </div>
      </div>
    </div>

    <!-- Back to Top Button -->
    <button
      class="back-to-top"
      :class="{ visible: showBackToTop }"
      @click="scrollToTop"
      title="Kembali ke Atas"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 14l-7-7m0 0L5 14m7-7v12"
        />
      </svg>
    </button>
  </footer>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useSmoothScroll } from '@/composables/useSmoothScroll';

const { scrollToTop, scrollY } = useSmoothScroll();
const showBackToTop = ref(false);

const socials = [
  { name: 'Instagram', icon: '📸', url: 'https://instagram.com/medangberdendang' },
  { name: 'Facebook', icon: '👍', url: '#' },
  { name: 'YouTube', icon: '▶️', url: '#' },
  { name: 'LinkedIn', icon: '💼', url: '#' },
];

const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Program', href: '#program' },
  { label: 'Lokasi', href: '#lokasi' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Tim', href: '#tim' },
];

const handleScroll = () => {
  showBackToTop.value = scrollY.value > 300;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.footer { position: relative; background: linear-gradient(180deg,#04263b,#00131b); color: #fff; }
.footer-content { padding-top: 4rem; padding-bottom: 4rem; }
.footer-grid { display: grid; gap: 2rem; padding-bottom: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.06); }
@media (min-width: 768px) { .footer-grid { grid-template-columns: repeat(2,1fr); } }
@media (min-width: 1024px) { .footer-grid { grid-template-columns: repeat(4,1fr); } }
.footer-column { display:block; }
.footer-logo { display:flex; flex-direction:column; line-height:1; font-weight:700; font-size:1rem; margin-bottom:1rem; }
.logo-text { color: #06b6d4; }
.logo-subtext { font-size:0.75rem; color: rgba(255,255,255,0.6); }
.footer-mission { font-size: 0.875rem; color: rgba(255,255,255,0.7); line-height:1.6; }
.footer-social { display:flex; gap:0.75rem; padding-top:0.5rem; }
.social-icon { font-size:1.25rem; opacity:0.7; transition: opacity 0.15s ease; }
.social-icon:hover { opacity: 1; }
.footer-column-title { font-weight:600; margin-bottom: 1rem; font-size:1.125rem; }
.footer-links { display:block; }
.footer-link { display:block; font-size:0.875rem; color: rgba(255,255,255,0.7); margin-bottom:0.5rem; transition: color 0.15s ease; }
.footer-link:hover { color: #06b6d4; }
.footer-contact { display:block; }
.contact-item { font-size:0.875rem; color: rgba(255,255,255,0.7); display:flex; gap:0.5rem; align-items:center; }
.contact-icon { font-size:1rem; }
.footer-bottom { display:flex; flex-direction:column; gap:1rem; padding-top:2rem; }
@media (min-width: 768px) { .footer-bottom { flex-direction:row; align-items:center; justify-content:space-between; } }
.footer-bottom-content { display:flex; flex-direction:column; gap:0.75rem; color: rgba(255,255,255,0.6); font-size:0.875rem; }
@media (min-width: 768px) { .footer-bottom-content { flex-direction:row; align-items:center; gap:1.5rem; } }
.copyright { text-align: center; }
@media (min-width: 768px) { .copyright { text-align: left; } }
.footer-bottom-links { display:flex; align-items:center; gap:1rem; }
.bottom-link { color: rgba(255,255,255,0.7); transition: color 0.15s ease; }
.bottom-link:hover { color: #06b6d4; }
.divider { opacity: 0.3; }
.ugm-credit { text-align:center; color: rgba(255,255,255,0.5); }

/* Back to Top Button */
.back-to-top { position: fixed; right: 2rem; bottom: 2rem; z-index: 40; width: 3rem; height: 3rem; display: inline-flex; align-items:center; justify-content:center; border-radius: 9999px; background: #0284C7; color: #fff; box-shadow: 0 8px 30px rgba(2,6,23,0.25); transition: all 0.3s ease; opacity: 0; visibility: hidden; }
.back-to-top:hover { background: #0b83b5; }
.back-to-top.visible { opacity: 1; visibility: visible; }

@media (max-width: 768px) {
  .footer-grid { grid-template-columns: repeat(2,1fr); }
  .footer-bottom { flex-direction: column; }
  .footer-bottom-content { flex-direction: column; }
  .copyright { text-align: center; }
}
</style>
