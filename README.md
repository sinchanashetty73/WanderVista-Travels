# WanderVista Travels - Responsive Company Website

Explore the World, Create Memories.

WanderVista Travels is a modern, fully responsive multi-page company website designed for a travel and tourism agency. It is built as a high-quality, professional, college-submission grade portfolio project implementing modern UI/UX principles, semantic HTML5, clean CSS3 layouts (Flexbox & Grid), and custom ES6 JavaScript interactions.

## 🚀 Live Demo & Screenshots

- Live URL: (Submit using GitHub Pages, Netlify, or Vercel)
- Responsive Views: Desktop, Laptop, Tablet, Mobile devices.

## 🎨 Design Decisions & Assets

### ⚡ Color Palette
- Primary Color: `#1565C0` (Royal Blue) — representing trust, loyalty, and oceans/skies.
- Secondary Color: `#26A69A` (Teal) — representing freshness, tranquility, and natural locations.
- Accent Color: `#FFC107` (Golden Yellow) — representing sun, warmth, and high-value offers.
- Background: `#F5F7FA` (Soft Off-White/Gray) — ensuring modern contrast and easy legibility.
- Dark Text: `#263238` (Dark Slate Gray) — comfortable text contrast for optimal reading.
- White: `#FFFFFF` (White) — for high-contrast card structures and panels.

### ✍️ Typography
- Headings: `Poppins` (Google Fonts) — strong, modern, clean sans-serif layout.
- Body Text: `Open Sans` (Google Fonts) — high legibility, clean spacing, professional reading flow.

### 📸 Visual Assets
- Royalty-free images are sourced directly via high-quality Unsplash URLs (Bali, Paris, Maldives, Dubai, Switzerland, Kyoto, and team profiles).
- Autoplaying muted video background for the home hero section is pulled from Mixkit to offer an immediate immersive experience.
- Custom inline/image vector branding is built using dynamic SVG icons (`images/logo.svg`).

## 🗺️ Website Structure

The project contains four core pages, styled globally and loaded with interactive scripts:

1. Home (`index.html`): Landing page featuring a hero video banner, travel search selector, company features grid, popular destination booking packages, services previews, testimonials, hover-effect photo gallery, and footer.
2. About (`about.html`): Details company history, mission & vision, scrolling milestone timeline, animated count-up statistics, meet the team profile grid, and trust promises.
3. Services (`services.html`): Displays 8 travel offerings (tour packages, flight booking, hotel reservation, adventure packages, visa assistance, travel insurance, car rentals, and cruise booking) along with pricing tier comparison tables and early-bird special discount timers.
4. Contact (`contact.html`): Contains fast-access contact details, a fully responsive Google Map embed location, custom travel booking form with validation labels, FAQ accordion items, and travel club newsletter form.

## 📁 File Structure

```
WanderVista-Travels/
│
├── index.html          # Home Page
├── about.html          # About Page
├── services.html       # Services Page
├── contact.html        # Contact Page
│
├── css/
│   ├── style.css       # Core styling & Design system
│   └── responsive.css  # Breakpoint media queries (1200px, 992px, 768px, 576px)
│
├── js/
│   ├── script.js       # Main interaction drawer, sticky nav, FAQs, stats count-up
│   └── validation.js   # Form validation & Success Modal popup
│
├── images/
│   └── logo.svg        # Scalable Vector Company Logo
│
└── README.md           # Professional project documentation
```

## ⚙️ Interactive Features

1. Sticky Glassmorphic Navbar: Automatically adjusts padding and applies a background blur with shadow on scroll.
2. Hamburger Slide-out Menu: Adapts to mobile screen widths; keyboard-accessible drawer that slides in from the right.
3. Trip Search Bar: Interactive date inputs and selectors that direct clients to customized service templates.
4. Live Validation Form: Form validation built with custom ES6 script. Checks required inputs, email patterns, phone formats, and travel dates. Shows red visual labels and triggers a successful submission modal without page reload.
5. Count-up Stats Counter: Triggers count-up animations for team metrics using the Intersection Observer API once the stats section scrolls into the client's screen view.
6. FAQ Accordion: Seamless expand/collapse panel transitions with dynamic icon toggles.
7. Scroll to Top: Smooth scrolling button fading in once scrolled past 300px.

## 🛠️ Verification & Compliance

- Semantic Layouts: Styled using `header`, `nav`, `main`, `section`, `article`, and `footer` elements.
- Accessibility: Standard labels, aria-expanded triggers, input placeholders, descriptive alt tags, and logical heading hierarchies.
- Responsiveness: Grid and Flexbox components scale seamlessly across simulated devices. No layout overflow, no overlapping texts, or broken elements.
- Performance: Asynchronous lazy loading for all images outside the first visible hero viewport.


