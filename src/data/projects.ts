export type ProjectCategory = 'ecommerce' | 'web' | 'saas' | 'mobile'

export interface ProjectSlide {
  src: string
  alt: string
  label?: string
}

export interface Project {
  id: string
  name: string
  modalTitle?: string
  featured?: boolean
  category: ProjectCategory
  tag: string
  image: string
  alt: string
  gallery?: ProjectSlide[]
  techStack: string[]
  highlights: string[]
  description: string
  liveUrl?: string
}

export const PROJECT_CATEGORIES: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'web', label: 'Web' },
  { id: 'saas', label: 'SaaS' },
  { id: 'mobile', label: 'Mobile' },
]

export const projects: Project[] = [
  {
    id: 'qubixtech',
    name: 'QubixTech',
    modalTitle: 'QubixTech Storefront & Back Office',
    featured: true,
    category: 'ecommerce',
    tag: 'E-commerce platform',
    image: '/images/work-qubixtech.webp',
    alt: 'Dark-mode QubixTech gaming and tech hardware storefront on desktop and mobile',
    gallery: [
      {
        src: '/images/work-qubixtech.webp',
        alt: 'Dark-mode QubixTech gaming and tech hardware storefront on desktop and mobile',
        label: 'Storefront — Desktop & Mobile',
      },
      {
        src: '/images/work-qubixtech-product.webp',
        alt: 'QubixTech product detail page showing HP OMEN 16 pricing in DA, hardware specs, and WhatsApp checkout',
        label: 'Product Detail & Specs',
      },
      {
        src: '/images/work-qubixtech-catalog.webp',
        alt: 'QubixTech laptops catalogue with dynamic sidebar price, brand, and availability filters',
        label: 'Catalogue & Dynamic Filters',
      },
    ],
    techStack: [
      'Nuxt 3',
      'Vue 3',
      'TypeScript',
      'PostgreSQL',
      'Drizzle ORM',
      'Tailwind CSS',
      'Docker',
    ],
    highlights: [
      'SSR catalogue, dynamic filters & instant search',
      'Role-based admin for inventory, orders & coupons',
      'Bilingual EN/FR storefront, Sharp image CDN & Docker deploy',
    ],
    description:
      'High-performance bilingual (EN/FR) hardware storefront with server-rendered catalogues, dynamic spec filtering, local courier & COD checkout across 58 wilayas, and full back-office administration.',
    liveUrl: 'https://qubixtech.store/',
  },
  {
    id: 'poissons-blanc',
    name: 'Poissons Blanc',
    modalTitle: 'Poissons Blanc — Marine Aquaculture Platform & Storefront',
    featured: true,
    category: 'web',
    tag: 'Web platform',
    image: '/images/work-poissons-blanc.webp',
    alt: 'Poissons Blanc Mediterranean marine aquaculture storefront hero showing offshore sea cages in Messelmoun, Tipasa',
    gallery: [
      {
        src: '/images/work-poissons-blanc.webp',
        alt: 'Poissons Blanc Mediterranean marine aquaculture storefront hero showing offshore sea cages in Messelmoun, Tipasa',
        label: 'Storefront — Mediterranean Hero',
      },
      {
        src: '/images/work-poissons-blanc-dashboard.webp',
        alt: 'Poissons Blanc aquaculture operations dashboard with feed forecast, mortality rate, feed consumption, and water temperature charts',
        label: 'Cage Monitoring & Feed Forecast',
      },
      {
        src: '/images/work-poissons-blanc-registers.webp',
        alt: 'Poissons Blanc biomass growth curve and daily farm cage registers tracking temperature, wind, feed, and biomass',
        label: 'Biomass Growth & Farm Registers',
      },
    ],
    techStack: [
      'Django',
      'Vue 3',
      'Vite',
      'Tailwind CSS',
      'JavaScript',
      'AI Integration',
      'Lucide Icons',
      'Nginx',
      'Docker',
    ],
    highlights: [
      'Offshore cage monitoring (suivi des cages) with pellet feed forecasting, water temperature, mortality & biomass growth analytics, and daily farm registers',
      'Django operations backend covering document management & archiving, stock inventory, purchases, sales, employee management, and activity audit logs',
      'Integrated AI assistant for querying farm records, documents, and operational metrics alongside role-based access control',
      'Bilingual (FR/EN) Mediterranean editorial storefront with hero video, species showcase, interactive gallery & containerized Nginx/Docker deployment',
    ],
    description:
      'Full-stack marine aquaculture management platform and bilingual (FR/EN) storefront for a Mediterranean fish farm in Messelmoun, Tipasa — unifying offshore cage monitoring (suivi des cages), feed forecasting, biomass & mortality analytics, document management, inventory, purchases, sales, employee management, and an integrated AI assistant.',
    liveUrl: 'https://www.poissonsblanc.com/',
  },
  {
    id: '7seller',
    name: '7Seller',
    modalTitle: '7Seller — Multi-Tenant E-Commerce SaaS Platform',
    featured: true,
    category: 'saas',
    tag: 'E-commerce SaaS',
    image: '/images/work-7seller.webp',
    alt: '7Seller multi-tenant e-commerce SaaS platform desktop landing page and mobile storefront mockup',
    gallery: [
      {
        src: '/images/work-7seller.webp',
        alt: '7Seller multi-tenant e-commerce SaaS platform desktop landing page and mobile storefront mockup',
        label: 'Platform — Desktop & Mobile',
      },
      {
        src: '/images/work-7seller-console.webp',
        alt: '7Seller Merchant Console showing products catalog, inventory KPIs, variants, AI landing page builder, and store switcher',
        label: 'Merchant Console — Products Catalog',
      },
    ],
    techStack: [
      'Java 21',
      'Spring Boot 4',
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'next-intl',
      'PostgreSQL',
      'Flyway',
      'Redis',
      'Keycloak',
      'Cloudflare for SaaS',
      'S3',
      'Docker',
      'Coolify',
    ],
    highlights: [
      'Multi-tenant hexagonal Spring Boot API with strict tenant isolation, idempotent order lifecycle, atomic inventory reservations, duplicate-order & rate-limit guards, and 80+ Flyway-managed PostgreSQL migrations',
      'Four Next.js 16 (App Router) applications — multi-host Storefront, Merchant Console, Platform Admin Console, and Marketing Landing — with full AR/FR/EN (RTL/LTR) localization',
      'End-to-end commerce & Algerian integrations: Chargily payments (CIB/Edahabia), EcoTrack shipping & PDF bordereaux, Cloudflare for SaaS custom domains, S3 media pipeline, AI catalog/landing builder, and async Telegram/WhatsApp alerts',
      'OAuth2/OIDC authentication via Keycloak with server-side subscription plans, feature entitlements, immutable audit logging, and Redis-backed caching & SSE real-time updates',
    ],
    description:
      'Trilingual (AR/FR/EN) multi-tenant e-commerce SaaS platform tailored for the Algerian and MENA markets, enabling merchants to launch and manage multiple online storefronts with custom domains, Cash on Delivery, local CIB/Edahabia payments via Chargily, EcoTrack courier fulfillment, AI-assisted product & landing page generation, and real-time Telegram/WhatsApp order notifications.',
    liveUrl: 'https://7seller.com/',
  },
  {
    id: 'sahlaschool',
    name: 'SahlaSchool',
    modalTitle: 'SahlaSchool — Find Verified Professionals Near You',
    featured: false,
    category: 'mobile',
    tag: 'Web & Mobile app',
    image: '/images/work-sahlaschool.webp',
    alt: 'SahlaSchool web platform and companion mobile app connecting learners with verified private professionals nearby',
    techStack: ['Flutter', 'Django', 'REST API', 'PostgreSQL', 'Docker'],
    highlights: [
      'Location-based demand marketplace where users post requests, compare offers, and pick verified private professionals nearby',
      'Companion mobile app and responsive web platform with real-time offer notifications, category filters, and light/dark themes',
      'Bilingual Arabic (RTL) & French interface built for private tutoring, exam preparation, and local learning across Algeria',
    ],
    description:
      'SahlaSchool connects students and families with verified private professionals near them across web and mobile — post a demand, browse nearby requests, compare offers, and choose the right professional with full Arabic (RTL) and French support.',
    liveUrl: 'https://sahlaschool.com/',
  },
]

export const featuredProjects: Project[] = projects.filter((project) => project.featured)
