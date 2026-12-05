const CATEGORY_META = {
  shirt: {
    subtitle: 'BSIT, SHTM & ARFIEN shirts',
    badgeBg: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
    ringColor: 'hover:border-blue-300',
  },
  'school clothes': {
    subtitle: 'School uniforms & P.E. sets',
    badgeBg: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
    ringColor: 'hover:border-indigo-300',
  },
  'foot wear': {
    subtitle: 'School shoes & P.E. footwear',
    badgeBg: 'bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white',
    ringColor: 'hover:border-amber-300',
  },
  'school supplies': {
    subtitle: 'Paper, pens & stationery',
    badgeBg: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
    ringColor: 'hover:border-emerald-300',
  },
  merchandise: {
    subtitle: 'Hoodies & LCCB campus gear',
    badgeBg: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white',
    ringColor: 'hover:border-purple-300',
  },
  books: {
    subtitle: 'Textbooks & course modules',
    badgeBg: 'bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white',
    ringColor: 'hover:border-sky-300',
  },
}

const DEFAULT_META = {
  subtitle: 'Campus bookstore items',
  badgeBg: 'bg-primary-50 text-primary-600 group-hover:bg-primary-600 group-hover:text-white',
  ringColor: 'hover:border-primary-300',
}

export function resolveCategoryKey(rawName = '') {
  const name = String(rawName || '').trim().toLowerCase()
  if (name.includes('uniform') || name.includes('apparel') || name.includes('cloth') || name.includes('pant') || name.includes('pe')) {
    return 'school clothes'
  }
  if (name.includes('shirt') || name.includes('polo') || name.includes('tee') || name.includes('department')) return 'shirt'
  if (name.includes('foot') || name.includes('shoe') || name.includes('sneaker')) return 'foot wear'
  if (name.includes('suppl') || name.includes('stationery') || name.includes('paper') || name.includes('pen')) {
    return 'school supplies'
  }
  if (name.includes('merch') || name.includes('bag') || name.includes('tote') || name.includes('lanyard') || name.includes('hoodie')) {
    return 'merchandise'
  }
  if (name.includes('book') || name.includes('module')) return 'books'
  return 'default'
}

export function getCategoryMeta(rawName = '') {
  const key = resolveCategoryKey(rawName)
  return CATEGORY_META[key] || DEFAULT_META
}

export default function CategoryIcon({ category, className = 'w-6 h-6' }) {
  const key = resolveCategoryKey(category)

  if (key === 'shirt') {
    // Full-bodied Department T-Shirt with bold silhouette & chest badge
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M8.5 3.5h7l5.5 3.2-2.2 4.3L17 9.8V20a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 20V9.8L5.2 11 3 6.7l5.5-3.2z"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <path d="M9 3.5a3 3 0 0 0 6 0" />
        <path d="M13 10.5h2" />
      </svg>
    )
  }

  if (key === 'school clothes') {
    // Bold Collared Uniform Polo / School Blazer with lapel & pocket crest
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M8 3.5h8l5 3.3-2 4.2L17.5 10V20a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V10L5 11l-2-4.2 5-3.3z"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <path d="M8.5 3.5L12 8l3.5-4.5" />
        <path d="M12 8v4.5" />
        <rect x="13.2" y="12.5" width="2.3" height="2.4" rx="0.5" fill="currentColor" fillOpacity="0.25" />
      </svg>
    )
  }

  if (key === 'foot wear') {
    // Detailed Campus Sneaker / School Shoe Profile
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M3 16.5V13a3 3 0 0 1 3-3h1.4c.6 0 1.15-.35 1.4-.9L9.8 7h2.4l3.3 4.2c.65.8 1.55 1.35 2.58 1.55l1.42.28A2.8 2.8 0 0 1 21.8 15.8v1.7a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 17.5v-1z"
          fill="currentColor"
          fillOpacity="0.12"
        />
        <path d="M3 16.2h18.8" />
        <path d="M11.8 9.5l1.6-.9" />
        <path d="M13.3 11.3l1.6-.9" />
        <path d="M6.5 16.2c.3-1.6 1.5-2.7 3.1-2.7" strokeOpacity="0.65" />
      </svg>
    )
  }

  if (key === 'school supplies') {
    // Spiral Notebook + Pencil Stationery Icon
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <rect
          x="4"
          y="3.5"
          width="12"
          height="17"
          rx="2"
          fill="currentColor"
          fillOpacity="0.12"
        />
        <path d="M2.8 7h2.2M2.8 11h2.2M2.8 15h2.2" />
        <path d="M8 8.5h4.5M8 12h4.5M8 15.5h2.5" />
        <path
          d="M18.8 5.2a1.3 1.3 0 0 1 1.84 1.84L15.5 12.2l-2.3.5.5-2.3 5.1-5.2z"
          fill="currentColor"
          fillOpacity="0.2"
        />
      </svg>
    )
  }

  if (key === 'merchandise') {
    // Campus Tote / Shopping Bag with LCCB Star Emblem
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M5.5 8h13l1.2 11a2 2 0 0 1-2 2.2H6.3a2 2 0 0 1-2-2.2L5.5 8z"
          fill="currentColor"
          fillOpacity="0.12"
        />
        <path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2" />
        <path d="M12 11.8l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3.9-1.8z" />
      </svg>
    )
  }

  if (key === 'books') {
    // Open Book with Pages
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M12 6.2C10.5 5 8.5 4.5 6.5 4.5c-1.5 0-3 .4-4 1.1v13c1-.7 2.5-1.1 4-1.1 2 0 4 .5 5.5 1.7m0-13c1.5-1.2 3.5-1.7 5.5-1.7 1.5 0 3 .4 4 1.1v13c-1-.7-2.5-1.1-4-1.1-2 0-4 .5-5.5 1.7m0-13v13"
          fill="currentColor"
          fillOpacity="0.12"
        />
      </svg>
    )
  }

  // Fallback Grid / Catalog Icon
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" fill="currentColor" fillOpacity="0.12" />
      <rect x="13" y="3.5" width="7.5" height="7.5" rx="2" />
      <rect x="3.5" y="13" width="7.5" height="7.5" rx="2" />
      <rect x="13" y="13" width="7.5" height="7.5" rx="2" fill="currentColor" fillOpacity="0.12" />
    </svg>
  )
}
