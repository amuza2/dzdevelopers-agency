export type ProjectCategory = 'ecommerce' | 'web' | 'mobile'

export interface ProjectSlide {
  src: string
  alt: string
  label?: string
}

export interface Project {
  id: string
  name: string
  modalTitle?: string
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
  { id: 'mobile', label: 'Mobile' },
]

export const projects: Project[] = [
  {
    id: 'qubixtech',
    name: 'QubixTech',
    modalTitle: 'QubixTech Storefront & Back Office',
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
  },
  {
    id: 'novotrend',
    name: 'NovoTrend Retail',
    category: 'web',
    tag: 'Web platform',
    image: '/images/work-novotrend.webp',
    alt: 'Modern fashion and apparel retail web storefront for NovoTrend Retail',
    techStack: ['Django', 'Vue', 'PostgreSQL', 'Docker'],
    highlights: [
      'Real-time multi-category stock sync',
      'Order fulfilment & return workflows',
      'Zero-downtime Docker deployments',
    ],
    description:
      'Multi-category fashion retail platform with real-time stock sync, order management, and containerised deployments.',
  },
  {
    id: 'orbit',
    name: 'Orbit Mobile Shop',
    category: 'mobile',
    tag: 'Mobile app',
    image: '/images/work-orbit-mobile.webp',
    alt: 'Dark-mode mobile shopping catalog and checkout screens for Orbit Mobile Shop',
    techStack: ['Flutter', 'Django REST API', 'PostgreSQL', 'Stripe'],
    highlights: [
      'Single Flutter codebase (iOS & Android)',
      'Versioned Django REST API backend',
      'Instant checkout & payment webhooks',
    ],
    description:
      'Cross-platform iOS and Android shopping app sharing a single Flutter codebase and documented REST API with instant checkout.',
  },
]
