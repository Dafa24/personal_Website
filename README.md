# Personal Portfolio Website

A modern, animated portfolio website for Albiyana Akbar Dafa Pradipa showcasing software engineering projects, UI/UX design skills, and professional experience.

## 🚀 Features

- **Modern Stack**: Next.js 15 with TypeScript & Tailwind CSS
- **Dynamic Animations**: Framer Motion for smooth interactions
- **Responsive Design**: Mobile-first approach with fluid layouts
- **CV Integration**: Automated parsing of CV data into structured format
- **Skills Compound**: Integration of UI/UX design resources
- **SEO Optimized**: Metadata, OpenGraph, and structured data
- **Performance**: Optimized images, code splitting, and lazy loading
- **Accessibility**: WCAG 2.1 compliant with proper ARIA labels

## 📁 Project Structure

```
personal-website/
├── app/                    # Next.js app router pages
│   ├── layout.tsx         # Root layout with Navigation
│   ├── page.tsx          # Homepage with all sections
│   └── globals.css       # Global styles & Tailwind
├── components/            # Reusable UI components
│   └── Navigation.tsx    # Responsive navigation with animations
├── sections/              # Page sections
│   ├── HeroSection.tsx   # Animated hero with particle effects
│   ├── AboutSection.tsx  # Personal info & summary
│   ├── ExperienceSection.tsx # Timeline of work experience
│   ├── ProjectsSection.tsx   # Project showcases with 3D cards
│   ├── SkillsSection.tsx     # Interactive skills visualization
│   └── ContactSection.tsx    # Contact form with animations
├── lib/                  # Utilities & data parsing
│   └── data-parser.ts   # CV & skills data parser
├── types/               # TypeScript definitions
├── data/                # Source data files
│   ├── CV-AlbiyanaAkbarDafaPradipa.txt  # Original CV
│   └── skill.txt       # UI/UX design skills compound
├── public/              # Static assets
└── package.json        # Dependencies & scripts
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typewriter**: [react-simple-typewriter](https://www.npmjs.com/package/react-simple-typewriter)
- **Deployment**: [Vercel](https://vercel.com)

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm/bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Dafa24/personal_Website.git
cd personal-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📊 Data Integration

The website automatically parses and displays data from:

1. **CV Data** (`data/CV-AlbiyanaAkbarDafaPradipa.txt`):
   - Personal information & contact details
   - Professional experience & education
   - Projects with technologies & metrics
   - Skills & certifications

2. **Design Skills** (`data/skill.txt`):
   - UI/UX design resources & tools
   - Design thinking methodologies
   - Advanced design patterns

## 🎨 Design Features

### Animations
- **Hero Section**: Particle effects, typewriter text, gradient animations
- **Navigation**: Smooth scroll, hover effects, mobile menu
- **Experience**: Timeline animations with staggered reveals
- **Projects**: 3D card flips, hover expansions, glow effects
- **Skills**: Progress bars with percentage animations
- **Contact Form**: Interactive validation & success animations

### Components
- **Responsive Navigation**: Desktop & mobile variants with animations
- **Animated Sections**: Scroll-triggered animations throughout
- **Interactive Cards**: Hover states, expanded details, 3D effects
- **Form Handling**: Validation, loading states, success feedback

## 📈 Performance Optimizations

- **Image Optimization**: Next.js Image component with WebP/AVIF
- **Code Splitting**: Dynamic imports for sections
- **Font Optimization**: Next.js font system
- **CSS Optimization**: Tailwind purge configuration
- **Bundle Analysis**: Built-in Next.js analytics

## 🌐 SEO & Metadata

- **OpenGraph**: Social media previews
- **Twitter Cards**: Twitter-specific metadata
- **Structured Data**: JSON-LD for rich snippets
- **Sitemap**: Automatic sitemap generation
- **Robots.txt**: Search engine directives

## 🔧 Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - TypeScript type checking

## 🚢 Deployment

### Vercel (Recommended)
1. Push to GitHub repository
2. Import project on [Vercel](https://vercel.com)
3. Automatic deployments on push

### Other Platforms
- **Netlify**: Similar to Vercel workflow
- **GitHub Pages**: Static export with `next export`
- **Docker**: Containerized deployment

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

Albiyana Akbar Dafa Pradipa
- Email: akbarpradipa@gmail.com
- GitHub: [@Dafa24](https://github.com/Dafa24)
- LinkedIn: [dafapradipa](https://linkedin.com/in/dafapradipa)
