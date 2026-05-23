# Portfolio Website - Moksh Sharma

A modern, interactive personal portfolio website built with cutting-edge web technologies, featuring physics-based animations, custom carousels, and smooth scroll interactions.

---

## 🎯 PROJECT PURPOSE

Personal portfolio website showcasing:
- Professional experience (3 internships)
- Projects & works (7 featured projects)
- Skills & certifications (8+ certifications)
- Contact information with integrated form

---

## 🏗️ ARCHITECTURE & FILE STRUCTURE

### Primary Files
- **index.html** (~2200 lines) - Main HTML structure with embedded styles and scripts
- **matter.js** - Interactive particle physics system using Matter.js engine
- **style.css** - Core styling for canvas and custom cursor
- **output.css** - Tailwind CSS compiled output
- **input.css** - Tailwind CSS source file
- **custom-styles.css** - Empty custom styles placeholder
- **font.css** - Font definitions

### Assets
- `/assets/images/` - Project screenshots, profile images, and illustrations
- `/assets/icons/` - Favicon (Untitled.ico)
- `/assets/Moksh Resume.pdf` - Downloadable resume

---

## ✨ KEY FEATURES

### 1. Advanced Loading Screen (5-second animation)
- **Animated progress bar** with easing function (easeInOutQuad)
- **Floating particles** dynamically generated
- **Multiple animated spinners**:
  - Spinning ring (top-right)
  - Wave dots (top-left)
  - Pulsing circle (bottom-left)
  - Floating squares (bottom-right)
  - Loading wave bars (top-center)
- **Humorous loading text**: "A Website restricted by Developer due to incomplete payments of Development"
- **Progress counter**: 0-100% with smooth gradual animation
- **Scroll lock** during loading, unlocked after completion
- **Failsafe**: Force-hides loader after 5.5 seconds

### 2. Matter.js Physics Particle System

Built using Matter.js physics engine with advanced particle interactions:

**Configuration:**
```javascript
{
  particles: {
    count: 60,
    maxSpeed: 6,
    trailLength: 12,
    lifetime: 800,
    respawnRate: 0.015,
    size: { min: 3, max: 8 }
  },
  physics: {
    attractorCount: 2,
    attractorStrength: 1.5e-6,
    mouseInfluence: 0.6,
    damping: 0.008
  },
  animation: {
    orbitSpeed: 0.002,
    pulseSpeed: 0.03,
    smoothness: 0.1
  }
}
```

**Features:**
- 60 interactive particles with custom colors
- 2 orbital attractors with smooth circular motion
- Mouse interaction effects and trails (15-frame trail)
- Dynamic particle lifecycle management
- Auto-respawn mechanism
- Particle trails with opacity fade
- Responsive canvas rendering
- PixelRatio detection for sharp rendering
- Custom attractor physics using plugin system

### 3. Custom Cursor System
- **23 animated circles** following mouse position
- **Mix-blend-mode: difference** for unique visual effect
- **Smooth trailing animation** with interpolation
- **Scale progression**: Each circle scales based on position in chain
- **Global cursor hide**: Native cursor hidden with `cursor: none`
- **RequestAnimationFrame** for smooth 60fps animation

### 4. Animated SVG Logo
- **Custom "M" logo** with stroke-dasharray animation
- **10-second infinite loop** animation
- **Radial gradient**: Cyan (#00bfff) to dark blue (#005f97)
- **Stroke dashoffset**: 4500 units for draw effect
- **Delayed trigger**: Animation starts after hero section appears
- **Footer version**: Separate SVG with independent animation

### 5. Typewriter Effect
Rotating text display with typing animation:
- **Words**: ["Data Analysis", "Web Development"]
- **Type speed**: 100ms per character
- **Delete speed**: 75ms per character
- **Pause duration**: 1000ms after complete word
- **Custom cursor**: Animated `<` symbol with slide-fade effect
- **Infinite loop** through word array

---

## 📄 WEBSITE SECTIONS

### Hero Section
**Elements:**
- Profile image (rounded, white border, glow shadow)
- Animated SVG "M" logo (stroke animation)
- Name heading: "MOKSH SHARMA" (Spartan font, 64px)
- Typewriter subtitle (Merriweather italic)
- Download Resume button (gradient bg, hover scale)
- Social links (vertical right sidebar):
  - LinkedIn: https://www.linkedin.com/in/msam1113/
  - GitHub: https://github.com/moksh-sharma
  - Email: mailto link
  - Phone: tel:9870306895
  - WhatsApp: https://wa.me/9870306895
- "Get Started" CTA with animated bouncing arrow
- Matter.js particle canvas background (hidden on mobile)

### Works/Projects Section
Timeline-based layout with alternating left/right project cards.

**7 Featured Projects:**

1. **File Analyzer (EMS)**
   - Tech: HTML, CSS, JavaScript, Flask, Python
   - GitHub: https://github.com/moksh-sharma/FileAnalyzer
   - Color: Yellow (#ffcc00)
   - Description: File processing and analysis for PDFs, images, Word, Excel

2. **College Recommendation System**
   - Tech: HTML, CSS, JavaScript, Figma
   - Live: https://collegerecommenderapp.netlify.app/
   - Color: Red (#ff0000)
   - Description: Intelligent college finder based on JEE cutoffs and preferences

3. **Employee Management System**
   - Tech: Java
   - GitHub: https://github.com/moksh-sharma/EMS
   - Color: Yellow (#ffcc00)
   - Description: Comprehensive EMS with attendance, payroll, performance tracking

4. **App Development Landing Page**
   - Tech: HTML, CSS, JavaScript, Figma
   - GitHub: https://github.com/moksh-sharma/AppDevLandingPage
   - Color: Red (#ff0000)
   - Description: Showcase page for app development services

5. **Ecommerce Website**
   - Tech: HTML, CSS, JavaScript, Figma
   - GitHub: https://github.com/moksh-sharma/EComLandingPage
   - Color: Yellow (#ffcc00)
   - Description: Full e-commerce platform with responsive design

6. **Ice-Cream Shop**
   - Tech: React.js, HTML, CSS, JavaScript, Figma
   - GitHub: https://github.com/moksh-sharma/Ice-Cream
   - Color: Orange (#fc815c)
   - Description: Highly interactive ice-cream shopping site

7. **Sustainable Living Guide**
   - Tech: React.js, HTML, CSS, JavaScript, Figma
   - GitHub: https://github.com/moksh-sharma/Sustainable-Living-Guide
   - Color: Cyan (#07ffde)
   - Description: Eco-friendly habits and sustainable lifestyle guide

8. **Netflix Clone**
   - Tech: React.js, HTML, JavaScript, Figma
   - GitHub: https://github.com/moksh-sharma/Netflix
   - Color: Purple (#d400ff)
   - Description: Streaming platform with authentication and categorized content

**Project Card Features:**
- Alternating layout (left/right)
- Animated timeline with dots and connecting lines
- Hover scale effect (1.05x)
- Color-coded glow shadows
- Tech stack badge tags
- Link tooltips with jump animation
- External link icons
- Scroll-triggered animations

### Experience Section
Custom carousel showcasing internships:

**3 Positions:**

1. **Easy Data Analytics** (June 1 - July 31, 2025)
   - Developed universal binary classifier model
   - Mentored by senior data scientist
   - Demonstrated punctuality and efficiency

2. **Sooprs Technologies** (July 1 - July 31, 2025)
   - Frontend Development team
   - UI/UX implementation, landing pages
   - Responsive design and code optimization

3. **Binary Global Limited** (May 20 - July 19, 2024)
   - IoT applications (Python, Java, Spring, Django)
   - Code reviews and testing
   - Algorithm and data structure implementation

**Carousel Features:**
- Equal-height cards (min 320px)
- Auto-play (5-second interval)
- Navigation arrows
- Pagination bullets
- Blue glow shadow effect
- Grab cursor on cards

### Achievements Section
Custom carousel displaying certifications and skills:

**3 Slides:**

1. **Deloitte Certification**
   - Job simulation: Data analysis and forensic technology
   - Tableau dashboard creation
   - Excel data classification
   - Certificate link: Forage platform

2. **Certifications List** (8+ certificates with verification links):
   - Google Data Analytics Professional (Coursera)
   - Project Planning - Google (Coursera)
   - Data Visualization (Coursera)
   - Data Mining (Coursera)
   - Operating Systems (Coursera)
   - Python Data Structures (Coursera)
   - Intro to Modern Database Systems (Saylor)
   - Generative AI (LinkedIn Learning)

3. **Tech Stack**
   - Python, C++, Java, OOP
   - HTML, CSS, JavaScript, React.js
   - SQL, Flask, FastAPI
   - UX Design, Data Analysis
   - MS Excel, Agile Methodology
   - Communication and Presentation Skills

**Carousel Features:**
- Auto-play (6-second interval)
- Click-to-verify links on certifications
- Profile images with glow effect
- Custom pagination and navigation

### Contact Section
**Elements:**
- SVG illustration (contact-me.svg)
- Netlify-integrated form
- Fields:
  - Name (with user icon)
  - Email (with envelope icon)
  - Message (textarea, 6 rows)
- Submit button (cyan theme)
- Custom focus states (cyan ring)
- Form name: "contactme"

### Footer
- Copyright: "Made with ❤️ MS © 2025"
- Animated SVG logo (smaller version, 50x50)
- Centered layout

---

## 🎨 DESIGN & ANIMATIONS

### Color Scheme
- **Background**: #0a0a0a (near-black)
- **Primary**: #1788ae (cyan-blue)
- **Accents**: 
  - Yellow: #ffcc00
  - Red: #ff0000
  - Purple: #d400ff
  - Cyan: #07ffde, #00bfff
  - Orange: #fc815c
- **Text**: White (#ffffff) with gray variations (#b0b2c3, #999)

### Scroll-triggered Animations
Using modern CSS `animation-timeline: view()`:

**Animation Types:**
- `slideInLeft` - Work items from left (entry 0% → cover 40%)
- `slideInRight` - Work items from right (entry 0% → cover 40%)
- `slideInUp` - Titles, descriptions (entry 20-40% → cover 60-80%)
- `scaleIn` - Images and section titles (entry 0% → cover 30-40%)
- `appear` - Block elements with clip-path
- `fadeInScale` - Timeline dots (scale from 0)
- `drawLine` - Timeline connectors (width animation)

**Entry Ranges:**
- Work items: entry 0% → cover 40%
- Work content: entry 10% → cover 50%
- Titles: entry 20% → cover 60%
- Descriptions: entry 30% → cover 70%
- Tags: entry 40% → cover 80%

### Keyframe Animations

**Loading Screen:**
- `logoGlow` - Text shadow pulse with scale (2s alternate)
- `fadeInUp` - Opacity + translateY (30px)
- `fadeIn` - Simple opacity transition
- `progressFill` - Width 0% → 100% (5s linear)
- `dotBounce` - Scale + opacity bounce (1.4s infinite)
- `spin` - 360° rotation (2s linear)
- `wave` - Scale variation (1.4s)
- `pulse-ring` - Scale + opacity pulse (2.5s)
- `pulse-center` - Inner dot pulse
- `float-square` - Translate + rotate (180deg)
- `wave-height` - ScaleY variation (1.2s)

**SVG & Text:**
- `draw` - Stroke-dashoffset animation (10s infinite)
- `drawFooter` - Footer SVG animation (5s infinite)
- `slide-fade` - Typewriter cursor (1s infinite)

**Particles:**
- `floatDot` - Vertical float with rotation (720deg)

**Hero:**
- `fin` - Fade in over 5 seconds

### Typography
- **Body**: 'Nunito', sans-serif
- **Headings**: 'Spartan', sans-serif
- **Subtitle**: 'Merriweather', italic
- **Sizes**:
  - Hero name: 64px (mobile: 32px)
  - Section titles: 40px (mobile: 24px)
  - Project titles: 32px (mobile: 24px)
  - Body: 16px (mobile: 14px)

---

## 💻 TECHNOLOGY STACK

### Frontend Core
- **HTML5** - Semantic structure, accessibility features
- **CSS3** - Advanced animations, scroll-timeline API, grid/flexbox
- **JavaScript ES6+** - Classes, arrow functions, async/await, destructuring
- **TailwindCSS v3** - Utility-first styling framework

### Libraries & Plugins
- **Matter.js** - 2D physics engine for particles
  - matter-attractors plugin
  - matter-wrap plugin
- **Netlify Forms** - Form handling and spam protection

### Build Tools
- **TailwindCSS CLI** - Real-time CSS compilation
- Command: `npx @tailwindcss/cli -i ./input.css -o ./output.css --watch`

### Fonts
- Google Fonts or custom hosted fonts
- Font families: Nunito, Spartan, Merriweather

---

## ⚙️ JAVASCRIPT FUNCTIONALITY

### 1. CustomCarousel Class
```javascript
class CustomCarousel {
  constructor(carouselId)
  init()
  createPagination()
  updateCarousel()
  next()
  prev()
  goToSlide(index)
}
```

**Features:**
- Dynamic pagination bullet creation
- Smooth translate transform transitions
- Active state management
- Click-to-slide navigation
- Auto-play support with intervals

**Usage:**
```javascript
const carousel = new CustomCarousel('experience');
carousel.next(); // Move to next slide
```

### 2. ParticleSystem Class
```javascript
class ParticleSystem {
  constructor()
  init()
  createAttractors()
  createParticle(x, y)
  createInitialParticles()
  bindEvents()
  updateAttractors()
  handleMouseInteraction()
  updateParticles()
  manageParticleLifecycle()
  updateEffects()
  renderCustomEffects()
  start()
  stop()
  cleanup()
}
```

**Key Methods:**
- `createAttractors()` - Creates 2 orbital attractors with plugin system
- `updateAttractors()` - Smooth orbital motion using sine/cosine
- `handleMouseInteraction()` - Apply forces to nearby particles
- `manageParticleLifecycle()` - Remove old particles, spawn new ones
- `renderCustomEffects()` - Draw trails and custom visuals

### 3. Loading Screen Logic
- **Progress calculation**: EaseInOutQuad formula for smooth acceleration
- **Update interval**: 50ms for 60fps smoothness
- **Total duration**: 5000ms (5 seconds)
- **Scroll management**: Lock during load, unlock on completion
- **Hero orchestration**: Fade-in → SVG animation trigger (300ms delay)
- **Particle generation**: 15 dynamic particles with random timing

### 4. Custom Cursor System
```javascript
const coords = { x: 0, y: 0 };
const circles = document.querySelectorAll(".circle"); // 23 circles

// Update coords on mousemove
window.addEventListener("mousemove", (e) => {
  coords.x = e.clientX;
  coords.y = e.clientY;
});

// Animate with interpolation
function animateCircles() {
  let x = coords.x, y = coords.y;
  circles.forEach((circle, index) => {
    circle.style.left = x - 12 + "px";
    circle.style.top = y - 12 + "px";
    circle.style.scale = (circles.length - index) / circles.length;
    
    const nextCircle = circles[index + 1] || circles[0];
    x += (nextCircle.x - x) * 0.3; // Smooth interpolation
    y += (nextCircle.y - y) * 0.3;
  });
  requestAnimationFrame(animateCircles);
}
```

### 5. Typewriter Effect
```javascript
const words = ["Data Analysis", "Web Development"];
let wordIndex = 0, charIndex = 0, isDeleting = false;

function type() {
  const currentWord = words[wordIndex];
  const visibleText = isDeleting 
    ? currentWord.substring(0, charIndex--)
    : currentWord.substring(0, charIndex++);
  
  element.textContent = visibleText;
  
  if (!isDeleting && visibleText === currentWord) {
    isDeleting = true;
  } else if (isDeleting && visibleText === '') {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }
  
  setTimeout(type, isDeleting ? 75 : 100);
}
```

### 6. Floating Dots Generator
```javascript
// Generate 30-50 random background dots
const dotCount = Math.floor(Math.random() * 20) + 30;
for (let i = 0; i < dotCount; i++) {
  const dot = document.createElement('div');
  const size = Math.random() * 4 + 2; // 2-6px
  dot.style.cssText = `
    left: ${Math.random() * 100}%;
    width: ${size}px;
    height: ${size}px;
    animation-duration: ${Math.random() * 15 + 15}s;
    animation-delay: -${Math.random() * 30}s;
  `;
  container.appendChild(dot);
}
```

---

## 📱 RESPONSIVE DESIGN

### Breakpoints
```css
/* Extra small screens */
@media (max-width: 480px) { }

/* Mobile/Tablet */
@media (max-width: 768px) { }

/* Desktop (default) */
```

### Mobile Adaptations

**Layout Changes:**
- Stack layouts: `flex-col` instead of `flex-row`
- Hide timeline (vertical line, dots, connecting lines)
- Hide Matter.js canvas: `hidden md:block`
- Remove negative margins and complex spacing

**Typography:**
- Hero name: `clamp(1.2rem, 5vw, 2.5rem)`
- Section titles: 40px → 24px
- Project titles: 32px → 24px
- Body text: 16px → 14px
- Button text: Adjust padding

**Components:**
- Progress bar: 500px → 250px
- Carousel arrows: 44px → 36px, closer to edges
- Pagination bullets: 8px → 10px
- Social icons: Maintain visibility
- Form inputs: Full width

**Images:**
- SVG logo: 650px → 300px
- Project screenshots: max-width 400px (100% on mobile)
- Profile images: 180px → 120px

---

## 🚀 PERFORMANCE OPTIMIZATIONS

### JavaScript
- **RequestAnimationFrame** for all animations (60fps target)
- **Debounced resize handlers** for window events
- **Particle limits**: Max 100 particles (CONFIG.performance.maxParticles)
- **Cleanup intervals**: 1000ms for trail management
- **Conditional rendering**: Canvas hidden on mobile
- **Event delegation** where applicable

### CSS
- **will-change** property for animated elements
- **transform** instead of position changes
- **Passive event listeners** for scroll
- **GPU acceleration**: transform3d, translateZ
- **Reduced motion**: Consider prefers-reduced-motion

### Assets
- **WebP images** for better compression
- **SVG** for icons and logos (scalable)
- **Lazy loading**: Could be added for images
- **Font subsetting**: Load only used characters

### Matter.js Optimizations
- **Gravity disabled**: `gravity.scale = 0`
- **Custom timestep**: `timeScale = 1`
- **PixelRatio detection**: Sharp rendering without overhead
- **Limited attractors**: Only 2 instead of many
- **Damping**: Prevents excessive calculations

---

## 🎯 UX/UI BEST PRACTICES

### Visual Design
1. **Smooth scroll behavior**: Native CSS smooth scroll
2. **Mix-blend-mode**: Unique cursor interaction
3. **Drop-shadow glow**: Visual hierarchy and emphasis
4. **Gradient backgrounds**: Depth and modernity
5. **Border animations**: Hover feedback
6. **Timeline visualization**: Clear project chronology
7. **Color coding**: Different project categories
8. **Consistent spacing**: Tailwind spacing scale
9. **Responsive images**: Flexible sizing
10. **Icon consistency**: Feather icons throughout

### Interaction Design
- **Hover states**: Scale, color, shadow changes
- **Focus states**: Cyan ring for accessibility
- **Loading feedback**: Progress bar and percentage
- **Smooth transitions**: 0.3s ease-in-out standard
- **Click affordances**: Cursor pointer, button styles
- **Tooltip popups**: Jump animation on hover
- **Carousel navigation**: Multiple input methods
- **Form validation**: Native HTML5 validation ready

### Accessibility Considerations
- **Semantic HTML**: header, section, footer, nav
- **Alt attributes**: Images have descriptive alt text
- **ARIA labels**: Could be enhanced
- **Focus management**: Visible focus indicators
- **Color contrast**: White on dark meets WCAG
- **Keyboard navigation**: Works on carousels and forms
- **Screen reader**: Structure supports SR navigation

---

## ⚠️ NOTABLE QUIRKS & EASTER EGGS

### Humorous Elements
- **Loading screen text**: "A Website restricted by Developer due to incomplete payments"
- **Payment deadline**: "30th February" (non-existent date)
- **Custom cursor**: Unusual mix-blend-mode difference effect

### Technical Quirks
- **SVG animation delay**: Starts after hero section fade-in (300ms)
- **Cursor hide**: Global `cursor: none` for entire page
- **Random dots**: 30-50 floating dots with random properties
- **Carousel intervals**: Different timing (5s vs 6s)
- **Timeline mobile**: Hidden entirely for cleaner mobile view
- **Auto-play**: Both carousels auto-advance simultaneously
- **Failsafe loader**: Force-hide after 5.5s if progress fails

### Performance Trade-offs
- **23 cursor circles**: Potentially heavy on low-end devices
- **Matter.js**: Physics calculations can impact battery on mobile
- **Embedded scripts**: ~500 lines of inline JavaScript
- **Large HTML file**: 2200+ lines in single file

---

## 🔧 SETUP & USAGE

### Prerequisites
- Node.js (for Tailwind CLI)
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code recommended)

### Installation
```bash
# Clone repository (if applicable)
git clone <repository-url>

# Navigate to project
cd portfolio

# Watch Tailwind CSS changes
npx @tailwindcss/cli -i ./input.css -o ./output.css --watch
```

### Development
```bash
# Start Tailwind watcher
npm run watch

# Or manually
npx @tailwindcss/cli -i ./input.css -o ./output.css --watch
```

### Deployment
- **Static hosting**: Can be deployed to any static host
- **Netlify**: Form integration already configured
- **Vercel/GitHub Pages**: Compatible
- **No build step required**: Pure HTML/CSS/JS

---

## 📂 PROJECT STRUCTURE
```
portfolio/
├── index.html              # Main HTML file (2200+ lines)
├── matter.js               # Particle physics system
├── style.css               # Core styles (canvas, cursor)
├── custom-styles.css       # Empty placeholder
├── font.css                # Font definitions
├── input.css               # Tailwind source
├── output.css              # Tailwind compiled
├── README.md               # This file
└── assets/
    ├── icons/
    │   └── Untitled.ico    # Favicon
    ├── images/
    │   ├── image.png       # Profile photo
    │   ├── contact-me.svg  # Contact illustration
    │   ├── deloitte.webp   # Certification logo
    │   ├── kira.webp       # Certification logo
    │   ├── Srihari.webp    # Tech stack image
    │   ├── dataanalyzer.webp
    │   ├── ProCodrr.webp
    │   ├── eazygrad.webp
    │   ├── appdev.webp
    │   ├── ecomdev.webp
    │   ├── harigurus.webp
    │   ├── web-dev-english.webp
    │   └── pioneer-digital.webp
    └── Moksh Resume.pdf    # Downloadable resume
```

---

## 🛠️ CUSTOMIZATION GUIDE

### Changing Colors
Edit CSS variables or search/replace hex codes:
- Primary: `#1788ae` → Your color
- Accent: `#ffcc00`, `#ff0000`, etc. → Your colors
- Background: `#0a0a0a` → Your dark color

### Adding Projects
1. Copy existing work-item div structure
2. Alternate between `work-item-left` and `work-item-right`
3. Update image, title, description, tags, link
4. Ensure timeline dot and line are consistent

### Modifying Particle System
Edit `CONFIG` object in matter.js:
```javascript
const CONFIG = {
  particles: {
    count: 60,        // Number of particles
    size: { min: 3, max: 8 }  // Particle size range
  },
  physics: {
    attractorCount: 2,  // Number of attractors
    attractorStrength: 1.5e-6  // Attraction force
  }
}
```

### Updating Content
- **Experience**: Edit carousel slides in Experience section
- **Certifications**: Update links in Achievements section
- **Contact info**: Update phone, email, social links
- **Resume**: Replace PDF file in assets/

---

## 📊 PROJECT STATISTICS

- **Total Lines (HTML)**: ~2,200
- **Total Sections**: 5 (Hero, Works, Experience, Achievements, Contact)
- **Projects Showcased**: 7
- **Experience Entries**: 3 internships
- **Certifications**: 8+ with verification links
- **Custom Animations**: 20+ unique keyframes
- **Interactive Elements**: 5+ (Carousel, Particles, Cursor, Forms, Typewriter)
- **External Links**: 15+ (GitHub, live demos, certifications)
- **Scroll Animations**: 10+ view-timeline animations
- **Color Palette**: 8+ distinct colors

---

## 🐛 KNOWN ISSUES & FUTURE IMPROVEMENTS

### Current Limitations
- No dark/light mode toggle
- Inline styles and scripts (should be externalized)
- No image lazy loading
- Limited accessibility (missing ARIA labels)
- No animation disable option for reduced-motion users
- Form has no client-side validation feedback
- No 404 or error pages
- Single-page only (no routing)

### Potential Improvements
1. **Separate concerns**: Extract inline CSS/JS to files
2. **Accessibility**: Add ARIA labels, keyboard shortcuts
3. **Performance**: Lazy load images, code splitting
4. **Features**: Add blog section, testimonials, resume viewer
5. **Animation**: Add prefers-reduced-motion support
6. **Form**: Client-side validation, success/error messages
7. **SEO**: Add meta tags, structured data, sitemap
8. **PWA**: Make it installable with service worker
9. **Internationalization**: Multi-language support
10. **Analytics**: Add Google Analytics or similar

---

## 📞 CONTACT INFORMATION

- **Name**: Moksh Sharma
- **Phone**: +91 9870306895
- **WhatsApp**: https://wa.me/9870306895
- **LinkedIn**: https://www.linkedin.com/in/msam1113/
- **GitHub**: https://github.com/moksh-sharma
- **Form**: Available on website contact section

---

## 📄 LICENSE

Copyright © 2025 Moksh Sharma (MS). All rights reserved.

---

## 🎓 LEARNING RESOURCES

This project demonstrates proficiency in:
- Modern CSS (Grid, Flexbox, Animations, Custom Properties)
- Vanilla JavaScript (ES6+, OOP, DOM Manipulation)
- Physics Engines (Matter.js)
- Responsive Design (Mobile-first approach)
- Form Handling (Netlify Forms)
- Build Tools (Tailwind CLI)
- Web Performance (RequestAnimationFrame, Debouncing)
- UX Design (Scroll animations, microinteractions)

---

**Built with ❤️ by Moksh Sharma | Last Updated: March 2026**
