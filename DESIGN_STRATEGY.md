# MEDANG BERDENDANG 2026 - STRATEGIC DESIGN DOCUMENT

**KKN-PPM UGM Platform Pemberdayaan Masyarakat Pulau Medang**

---

## EXECUTIVE SUMMARY

Medang Berdendang 2026 adalah **cinematic storytelling platform** yang mengkomunikasikan visi pemberdayaan masyarakat melalui pengalaman digital yang immersive, emosional, dan memorable.

**Project Goal:**
Menciptakan digital presence yang **premium, impactful, dan emotionally engaging** untuk KKN-PPM UGM yang terasa seperti award-winning NGO campaign website, bukan generic government portal.

---

## DESIGN PHILOSOPHY

### Core Emotions We're Communicating

| Emotion | Design Element | Implementation |
|---------|---------------|-----------------|
| **Warmth** | Sunset colors, soft shadows | Gradient backgrounds, rounded corners |
| **Collaboration** | Connected elements, split layouts | Grid systems, layered compositions |
| **Empowerment** | Upward movement, growth metaphors | Fade-up animations, ascending typography |
| **Optimism** | Bright colors, open spaces | Light palette, generous whitespace |
| **Trust** | Stability, professionalism | Deep ocean blues, semantic structure |
| **Community** | People-centered visuals, quotes | Hero statistics, team profiles |

---

## INFORMATION ARCHITECTURE

### User Journey Map

```
AWARENESS
    ↓
(Hero Section - Create Curiosity)
    ↓
UNDERSTANDING
    ↓
(About + Philosophy - Explain Mission)
    ↓
IMMERSION
    ↓
(Location - Connect to Place)
    ↓
ENGAGEMENT
    ↓
(Program + Gallery - Show Impact)
    ↓
CONNECTION
    ↓
(Timeline + Team - Build Trust)
    ↓
ACTION
    ↓
(Footer + Social - Enable Participation)
```

### Cognitive Load Management

- **Hero:** Minimal text, visual storytelling
- **About:** Digestible paragraphs with keywords
- **Programs:** Card-based, scannable, filterable
- **Gallery:** Visual-first, minimal captions
- **Team:** Face-based recognition

---

## VISUAL HIERARCHY

### Typography Pyramid

```
Hero Headline (clamp(2.5rem, 8vw, 4rem))
        ↓
Section Headers (clamp(2rem, 6vw, 3rem))
        ↓
Subsections (clamp(1.5rem, 4vw, 2rem))
        ↓
Body Copy (1rem, line-height 1.6)
        ↓
Supporting Text (0.875rem, labels)
```

### Color Depth Strategy

```
Hero:           Deep overlay 0.85 opacity
Hero Stats:     Glassmorphism 0.15 opacity  
Sections:       Clean white or soft grays
CTAs:           Ocean blue for primary action
Accents:        Warm yellows for emphasis
```

---

## ANIMATION STRATEGY

### Animation Purpose Matrix

| Animation | Purpose | Timing | Respect |
|-----------|---------|--------|---------|
| Fade-Up | Reveal content | 0.8s ease-out | prefers-reduced-motion |
| Parallax | Depth perception | Scroll-linked | prefers-reduced-motion |
| Hover Scale | Interactive feedback | 0.3s ease-out | :hover, :focus |
| Stagger | Sequential reveal | 100ms intervals | prefers-reduced-motion |
| Scroll Progress | Visual feedback | Continuous | Optimized |

### Performance Considerations

- GPU-accelerated transforms only (translate, scale, opacity)
- No layout shifts during animations
- Mobile: 60fps target with reduced animations
- RequestAnimationFrame for scroll-linked
- GSAP ScrollTrigger for intersection reveals

---

## RESPONSIVE BEHAVIOR

### Mobile Strategy

**Priorities:**
1. Thumb-friendly navigation (48px+ touch targets)
2. Single column everything
3. Large readable text (16px base)
4. Compressed images (proper srcset)
5. Simplified interactions

### Tablet Strategy

**Optimization:**
- 2-column grids
- Landscape image support
- Optimized spacing
- Touch-optimized modals

### Desktop Strategy

**Enhancement:**
- 3-4 column grids
- Parallax backgrounds
- Hover animations
- Advanced interactions

---

## COMPONENT ARCHITECTURE

### Design System Principles

1. **Modularity** - Components work independently
2. **Consistency** - Unified design tokens
3. **Flexibility** - Variants for different use cases
4. **Reusability** - DRY principle applied
5. **Maintainability** - Clear naming conventions

### Component Hierarchy

```
Layout Components
├── Navbar (sticky, blur effect)
├── Footer (4-column + CTA)
└── Modals (global teleport)

Section Components
├── HeroSection (fullscreen)
├── AboutSection (split layout)
├── ProgramSection (grid + filter)
└── ...

Card Components
├── ProgramCard (hover, modal trigger)
├── TeamCard (expandable bio)
└── PhilosophyCard (interactive)

Common Components
├── Button (4 variants, 4 sizes)
├── Badge (5 variants, 3 sizes)
└── SectionTitle (subtitle + description)

Utility Components
├── ScrollReveal (animation wrapper)
├── Wave (SVG separator)
└── LoadingScreen (entrance animation)
```

---

## SEO STRATEGY

### On-Page Optimization

- **Title:** `Medang Berdendang 2026 | KKN-PPM UGM - Platform Pemberdayaan Masyarakat`
- **Meta:** Comprehensive description with keywords
- **Structure:** Proper h1→h6 hierarchy
- **Images:** Descriptive alt text + lazy loading
- **Speed:** Optimized builds, compressed assets

### Technical SEO

- Semantic HTML5 throughout
- OpenGraph + Twitter Card tags
- Structured data ready (schema.org)
- Mobile-first indexing support
- Sitemap generation ready
- Robot.txt configured

### Keywords

**Primary:**
- KKN-PPM UGM
- Pemberdayaan Masyarakat
- Pulau Medang
- Sumbawa

**Secondary:**
- Komunitas lokal
- Inovasi sosial
- Pengembangan berkelanjutan
- Desa Bugis & Bajo

---

## ACCESSIBILITY REQUIREMENTS

### WCAG 2.1 AA Compliance

✅ **Perceivable**
- Color contrast 4.5:1 minimum
- Text alternatives for images
- Readable fonts (16px+ base)

✅ **Operable**
- Keyboard navigation support
- Focus visible on all interactive elements
- Touch targets 48x48px minimum
- Skip links to main content

✅ **Understandable**
- Clear language
- Consistent navigation
- Predictable behavior
- Error prevention

✅ **Robust**
- Valid HTML
- ARIA labels where needed
- Compatible with assistive tech

---

## PERFORMANCE METRICS

### Targets

| Metric | Target | Method |
|--------|--------|--------|
| FCP | < 1.5s | Image optimization, CSS minification |
| LCP | < 2.5s | Lazy loading, code splitting |
| CLS | < 0.1 | Fixed dimensions, avoid layout shifts |
| TTI | < 3.5s | Bundle optimization, code splitting |
| Lighthouse | > 90 | Continuous monitoring |

### Optimization Techniques

1. Image compression (WebP, AVIF)
2. Code splitting per route
3. Tree-shaking unused code
4. Minification of CSS/JS
5. Gzip compression
6. Browser caching
7. CDN delivery (Vercel Edge)

---

## DATA & CONTENT STRATEGY

### Program Content Structure

```javascript
{
  id: Number,
  title: String,
  category: Enum,
  icon: Emoji,
  description: String (teaser),
  fullDescription: String (detailed),
  sdgs: Array<Number>, // UN Sustainable Development Goals
  image: String (URL),
  color: String (Tailwind gradient)
}
```

### Team Member Structure

```javascript
{
  id: Number,
  name: String,
  role: String,
  bio: String,
  image: String (URL),
  email: String,
  social: {
    linkedin: String,
    instagram: String
  }
}
```

### Timeline Event Structure

```javascript
{
  id: Number,
  phase: String,
  icon: Emoji,
  date: String,
  description: String,
  activities: Array<String>,
  color: String (gradient class)
}
```

---

## BRAND MESSAGING

### Tagline
"Mengakar Bersama, Bertumbuh untuk Pulau Medang."

### Mission
Menghadirkan ruang kolaborasi antara mahasiswa, masyarakat, dan pemerintah desa untuk mendorong kualitas layanan publik, penguatan ekonomi, pengembangan potensi lokal, serta inovasi berbasis pemberdayaan masyarakat.

### Values
- 💪 **Pemberdayaan** - Empowerment through action
- 🤝 **Kolaborasi** - Collaboration with community
- 💡 **Inovasi** - Innovation for sustainability
- ♻️ **Keberlanjutan** - Sustainable development
- 🌱 **Potensi Lokal** - Leveraging local potential

### Voice & Tone

**Voice:** Warm, professional, inspiring
**Tone:** Collaborative, hopeful, action-oriented
**Language:** Indonesian (Bahasa Indonesia)
**Formality:** Semi-formal, conversational

### Microcopy Palette

```
Loading:      "Sedang menuju Pulau Medang..."
Success:      "Terima kasih telah bergabung"
Error:        "Oops, ada yang tidak beres"
Empty State:  "Cerita baru sedang dipersiapkan"
404:          "Halaman ini belum berhasil berlayar"
CTA:          "Jelajahi Program", "Ikuti Kami", "Pelajari Lebih Lanjut"
```

---

## INTERACTION PATTERNS

### Button Interactions

```
Primary Button:
- Normal: Ocean Blue (#0284C7)
- Hover: Ocean Dark (#0369A1)
- Active: Ocean Darker (#075985)
- Disabled: Gray-300 (50% opacity)
- Loading: Spinner animation

Secondary Button:
- Normal: Sand Beige (#F5E6D3)
- Hover: Sunset Yellow (#FBBF24)
- Active: Amber (#F59E0B)
```

### Modal Interactions

```
Appear: Fade-in from opacity 0
Background: Semi-transparent blur
Dismiss: Click outside, ESC key, X button
Transition: 0.3s ease-out
Mobile: Full-height, bottom sheet
```

### Card Interactions

```
Hover: Scale 1.05, shadow increase
Mobile: Tap to expand (no hover)
Feedback: Opacity change on active
Animation: 0.3s cubic-bezier
```

---

## DEPLOYMENT STRATEGY

### Development Environment

```bash
# Local development
npm run dev        # Port 5174
npm run build      # Production build
npm run preview    # Preview build locally
```

### Production Deployment (Vercel)

**Benefits:**
- Edge computing (fast global delivery)
- Automatic HTTPS
- CI/CD integration with GitHub
- One-click rollbacks
- Analytics built-in

**Process:**
```bash
npm i -g vercel
vercel              # First deployment
vercel --prod       # Production deploy
```

### Environment Variables

```
VITE_APP_NAME=Medang Berdendang 2026
VITE_APP_URL=https://medangberdendang.ugm.ac.id
VITE_API_BASE=https://api.medangberdendang.ugm.ac.id
```

---

## MAINTENANCE & SCALING

### Content Updates

**Quarterly:**
- Program updates
- Gallery additions
- Team changes
- Statistics refresh

**As-Needed:**
- Social media links
- Contact information
- Event announcements

### Performance Monitoring

- Google Analytics
- Lighthouse CI
- Sentry error tracking
- Core Web Vitals monitoring
- User session recording (optional)

### Future Enhancements

1. **Instagram Feed Integration** - Live social proof
2. **Contact Form** - Direct messaging
3. **Event Calendar** - Upcoming activities
4. **Blog Section** - Storytelling depth
5. **Donation Gateway** - Fundraising
6. **Multi-language Support** - Wider reach
7. **Community Forum** - Engagement

---

## STAKEHOLDER ALIGNMENT

### Target Audiences

| Audience | Goal | Content Priority |
|----------|------|------------------|
| Masyarakat Umum | Understand program impact | Visual storytelling |
| Dosen & Akademisi | Learn collaboration details | Program depth |
| Mahasiswa | Know how to participate | Application process |
| Government | See community benefit | Impact metrics |
| Sponsors | Understand ROI | Statistics & testimonials |
| Media | Find story angles | Newsworthy moments |

### Success Metrics

✅ **Engagement:** > 50% bounce rate reduction
✅ **Reach:** 10,000+ monthly visitors  
✅ **Conversion:** 500+ stakeholder inquiries
✅ **Social:** 5,000+ Instagram followers
✅ **Performance:** Lighthouse score > 90
✅ **Accessibility:** WCAG 2.1 AA pass

---

## RISK MITIGATION

### Potential Challenges

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Image loading slow | Poor UX | Lazy loading + compression |
| Mobile performance | High bounce | Mobile-first optimization |
| SEO not effective | Low discoverability | Structured data + backlinks |
| Accessibility gaps | Legal risk | Regular audits + user testing |
| Content outdated | Credibility loss | Content calendar + CMS ready |

---

## CONCLUSION

Medang Berdendang 2026 is designed to be **more than a website**—it's an **emotional and strategic tool** for community empowerment.

By combining modern design principles, technical excellence, and authentic storytelling, this platform will serve as a beacon for collaboration and positive change in Pulau Medang for years to come.

**Built with purpose. Designed for impact. Engineered for sustainability.**

---

**Document Version:** 1.0
**Last Updated:** May 2026
**Next Review:** October 2026

