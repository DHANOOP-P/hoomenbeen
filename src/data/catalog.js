/**
 * Temporary showcase catalog.
 * This project folder had no backend or product API when the storefront was built.
 * src/services/catalog.js uses this file unless VITE_API_URL points at an existing API.
 */

const photo = (id, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

export const brand = {
  name: 'Hoomen Been',
  mark: 'HOOMEN',
  wordmark: 'HOOMEN BEEN',
  tagline: 'Defined by style',
  eyebrow: 'Gents wear',
  email: 'studio@hoomenbeen.com',
  city: 'Bengaluru, India',
  hours: 'Monday to Saturday, 11:00–19:00',
  visit: 'Atelier visits by appointment',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/hoomenbeen' },
    { label: 'Pinterest', href: 'https://pinterest.com/hoomenbeen' },
  ],
}

export const imagery = {
  hero: photo('photo-1507679799987-c73779587ccf', 2200),
  about: photo('photo-1487222477894-8943e31ef7b2', 1800),
  craft: photo('photo-1441984904996-e0b6ba687e04', 1800),
  portrait: photo('photo-1534030347209-467a5b0ad3e6', 1500),
}

export const categories = [
  { name: 'Shirts', image: photo('photo-1602810318383-e386cc2a3ccf', 1300) },
  { name: 'T-Shirts', image: photo('photo-1521572163474-6864f9cf17ab', 1300) },
  { name: 'Trousers', image: photo('photo-1473966968600-fa801b869a1a', 1300) },
  { name: 'Jeans', image: photo('photo-1542272604-787c3835535d', 1300) },
  { name: 'Jackets', image: photo('photo-1551028719-00167b16eac5', 1300) },
  { name: 'Accessories', image: photo('photo-1523170335258-f5ed11844a49', 1300) },
]

export const collections = [
  {
    slug: 'casual',
    title: 'Casual Collection',
    kicker: '01',
    description:
      'Relaxed tailoring for days without a ceremony. Soft structure, easy cloth, and a line that still looks considered.',
    image: photo('photo-1516826957135-700dedea698c', 1800),
  },
  {
    slug: 'premium',
    title: 'Premium Collection',
    kicker: '02',
    description:
      'The sharper edit. Wool, precise shoulders, and cloth chosen for the way it holds light and keeps its shape.',
    image: photo('photo-1617137968427-85924c800a22', 1800),
  },
  {
    slug: 'essentials',
    title: 'Everyday Essentials',
    kicker: '03',
    description:
      'The pieces a wardrobe actually lives in. Clean shirts, heavyweight tees, and denim that improves with wear.',
    image: photo('photo-1523381210434-271e8be1f52b', 1800),
  },
  {
    slug: 'season',
    title: 'New Season Collection',
    kicker: '04',
    description:
      'This season’s proportion: longer lines, quieter colour, and outerwear cut to sit over a shirt without bulk.',
    image: photo('photo-1490578474895-699cd4e2cf59', 1800),
  },
]

export const principles = [
  {
    title: 'Fit',
    text: 'The shoulder, the collar, and the hem do the talking. Everything else stays quiet.',
  },
  {
    title: 'Cloth',
    text: 'We choose fabric for hand-feel and how it wears after a hundred days, not for a first photograph.',
  },
  {
    title: 'Time',
    text: 'A small edit, made properly. Pieces you keep, repair, and reach for without thinking.',
  },
]

export const faqs = [
  {
    question: 'What products do you offer?',
    answer:
      'Shirts, t-shirts, trousers, jeans, jackets, and accessories. Each piece is shown with its price, sizes, colours, and whether it is currently available.',
  },
  {
    question: 'How can I check product availability?',
    answer:
      'Open any product to see its availability beside the price. The shop can also be filtered to show only in-stock pieces or pieces that are sold out.',
  },
  {
    question: 'Do you offer different sizes?',
    answer:
      'Yes. Available sizes are listed on each product. Tailoring is offered in S to XL, denim and trousers in waist sizes, and some accessories in a single size or belt length.',
  },
  {
    question: 'How can I contact the brand?',
    answer:
      'Use the contact page to prepare a note, or email studio@hoomenbeen.com. The studio reads messages Monday to Saturday.',
  },
  {
    question: 'Where can I find your collections?',
    answer:
      'The Collections page gathers Casual, Premium, Everyday Essentials, and New Season. Each edit links through to the matching pieces in the shop.',
  },
]

export const products = [
  {
    _id: 'hb-black-poplin',
    name: 'Black Poplin Shirt',
    price: 5400,
    category: 'Shirts',
    collection: 'premium',
    description:
      'A sharp poplin shirt in dense black, cut with a clean collar and a slightly long sleeve. Made to sit under a jacket or on its own after hours.',
    images: [
      photo('photo-1617137968427-85924c800a22'),
      photo('photo-1534030347209-467a5b0ad3e6'),
      photo('photo-1594938298603-c8148c4dae35'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White'],
    inStock: true,
    isNewArrival: true,
    isTrending: true,
    createdAt: '2026-11-20',
  },
  {
    _id: 'hb-ivory-oxford',
    name: 'Ivory Oxford Shirt',
    price: 4800,
    category: 'Shirts',
    collection: 'essentials',
    description:
      'An ivory oxford with a soft hand and a button-down collar. The everyday shirt, washed once so it does not look new for the sake of it.',
    images: [photo('photo-1598033129183-c4f50c736f10'), photo('photo-1596755094514-f87e34085b2c')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'White'],
    inStock: true,
    isNewArrival: true,
    isTrending: false,
    createdAt: '2026-11-16',
  },
  {
    _id: 'hb-charcoal-spread',
    name: 'Charcoal Spread Shirt',
    price: 5600,
    category: 'Shirts',
    collection: 'casual',
    description:
      'A charcoal shirt with a wider collar and an easy body. It reads as tailoring from a distance and as a weekend shirt up close.',
    images: [photo('photo-1507679799987-c73779587ccf'), photo('photo-1594938298603-c8148c4dae35')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Charcoal', 'Black'],
    inStock: true,
    isNewArrival: false,
    isTrending: true,
    createdAt: '2026-11-08',
  },
  {
    _id: 'hb-sea-island-tee',
    name: 'Sea Island Crew',
    price: 2200,
    category: 'T-Shirts',
    collection: 'essentials',
    description:
      'A fine white crew with a narrow rib and a straight hem. Light enough for heat, opaque enough to wear alone.',
    images: [photo('photo-1521572163474-6864f9cf17ab'), photo('photo-1523381210434-271e8be1f52b')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Black'],
    inStock: true,
    isNewArrival: true,
    isTrending: false,
    createdAt: '2026-11-18',
  },
  {
    _id: 'hb-heavyweight-tee',
    name: 'Heavyweight Black Tee',
    price: 2600,
    category: 'T-Shirts',
    collection: 'casual',
    description:
      'A heavier black jersey that holds a cleaner shape through the chest and sleeve. The tee we expect to outlast the season.',
    images: [photo('photo-1583743814966-8936f5b7be1a'), photo('photo-1516826957135-700dedea698c')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black'],
    inStock: true,
    isNewArrival: false,
    isTrending: true,
    createdAt: '2026-11-02',
  },
  {
    _id: 'hb-stone-tee',
    name: 'Stone Heavy Tee',
    price: 2400,
    category: 'T-Shirts',
    collection: 'season',
    description:
      'Stone-coloured jersey with a dry hand and a slightly dropped shoulder. Quiet enough to pair with ivory tailoring.',
    images: [photo('photo-1576566588028-4147f3842f27'), photo('photo-1521572163474-6864f9cf17ab')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Stone', 'Olive'],
    inStock: true,
    isNewArrival: false,
    isTrending: false,
    createdAt: '2026-10-20',
  },
  {
    _id: 'hb-wool-trouser',
    name: 'Tailored Wool Trouser',
    price: 9200,
    category: 'Trousers',
    collection: 'premium',
    description:
      'A plain-front wool trouser with a clean crease and a full-length hem. Cut close through the thigh and straight below the knee.',
    images: [photo('photo-1594938298603-c8148c4dae35'), photo('photo-1617137968427-85924c800a22')],
    sizes: ['30', '32', '34', '36'],
    colors: ['Charcoal', 'Black'],
    inStock: true,
    isNewArrival: false,
    isTrending: true,
    createdAt: '2026-11-12',
  },
  {
    _id: 'hb-pleat-trouser',
    name: 'Pleated Ivory Trouser',
    price: 7800,
    category: 'Trousers',
    collection: 'season',
    description:
      'A single-pleat trouser in ivory wool blend. The pleat gives ease without looking costume, and the hem is meant to break once.',
    images: [photo('photo-1473966968600-fa801b869a1a'), photo('photo-1487222477894-8943e31ef7b2')],
    sizes: ['30', '32', '34', '36'],
    colors: ['Ivory', 'Sand'],
    inStock: true,
    isNewArrival: true,
    isTrending: false,
    createdAt: '2026-11-19',
  },
  {
    _id: 'hb-drawstring',
    name: 'Drawstring Wool Trouser',
    price: 6800,
    category: 'Trousers',
    collection: 'casual',
    description:
      'A softer wool trouser with a concealed drawstring and side pockets. Tailored enough for dinner, easy enough for travel.',
    images: [photo('photo-1490578474895-699cd4e2cf59'), photo('photo-1473966968600-fa801b869a1a')],
    sizes: ['30', '32', '34', '36'],
    colors: ['Charcoal', 'Olive'],
    inStock: true,
    isNewArrival: false,
    isTrending: false,
    createdAt: '2026-09-28',
  },
  {
    _id: 'hb-indigo-jean',
    name: 'Raw Indigo Jean',
    price: 6400,
    category: 'Jeans',
    collection: 'season',
    description:
      'A straight raw indigo jean with a mid rise and a clean pocket. It will fade where you actually sit, walk, and fold.',
    images: [
      photo('photo-1542272604-787c3835535d'),
      photo('photo-1475178626620-a4d074967452'),
      photo('photo-1516826957135-700dedea698c'),
    ],
    sizes: ['30', '32', '34', '36'],
    colors: ['Indigo'],
    inStock: true,
    isNewArrival: true,
    isTrending: true,
    createdAt: '2026-11-21',
  },
  {
    _id: 'hb-washed-jean',
    name: 'Washed Black Jean',
    price: 5900,
    category: 'Jeans',
    collection: 'casual',
    description:
      'Black denim washed down so it is not shiny. A straight leg that works with a tee or a spread-collar shirt.',
    images: [photo('photo-1475178626620-a4d074967452'), photo('photo-1542272604-787c3835535d')],
    sizes: ['30', '32', '34', '36'],
    colors: ['Black'],
    inStock: true,
    isNewArrival: false,
    isTrending: false,
    createdAt: '2026-10-11',
  },
  {
    _id: 'hb-ecru-jean',
    name: 'Straight Ecru Jean',
    price: 5600,
    category: 'Jeans',
    collection: 'essentials',
    description:
      'An ecru straight jean in a dry cotton. Lighter than indigo, and meant to be worn with black knit or an ivory shirt.',
    images: [photo('photo-1542272604-787c3835535d'), photo('photo-1523381210434-271e8be1f52b')],
    sizes: ['30', '32', '34', '36'],
    colors: ['Ecru'],
    inStock: false,
    isNewArrival: false,
    isTrending: false,
    createdAt: '2026-08-30',
  },
  {
    _id: 'hb-overcoat',
    name: 'Double-Faced Overcoat',
    price: 18600,
    category: 'Jackets',
    collection: 'premium',
    description:
      'A knee-length overcoat in double-faced wool. Minimal interior, a strong shoulder, and a collar that stands without looking stiff.',
    images: [
      photo('photo-1490578474895-699cd4e2cf59'),
      photo('photo-1539533018447-63fcce2678e3'),
      photo('photo-1617127365659-c47fa864d8bc'),
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Charcoal'],
    inStock: true,
    isNewArrival: false,
    isTrending: true,
    createdAt: '2026-11-11',
  },
  {
    _id: 'hb-suede',
    name: 'Suede Overshirt',
    price: 12800,
    category: 'Jackets',
    collection: 'casual',
    description:
      'An unlined suede overshirt with a shirt collar and horn buttons. Outerwear that can be worn as the shirt.',
    images: [photo('photo-1520975916090-3105956dac38'), photo('photo-1551028719-00167b16eac5')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Tobacco', 'Sand'],
    inStock: true,
    isNewArrival: true,
    isTrending: false,
    createdAt: '2026-11-17',
  },
  {
    _id: 'hb-field',
    name: 'Cotton Field Jacket',
    price: 9800,
    category: 'Jackets',
    collection: 'season',
    description:
      'A cotton field jacket with a short stand collar and pressed pockets. Cut long enough to cover a heavy tee and a belt.',
    images: [photo('photo-1591047139829-d91aecb6caea'), photo('photo-1544022613-e87ca75a784a')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Olive', 'Stone'],
    inStock: true,
    isNewArrival: false,
    isTrending: false,
    createdAt: '2026-10-02',
  },
  {
    _id: 'hb-watch',
    name: 'Steel Automatic Watch',
    price: 16800,
    category: 'Accessories',
    collection: 'premium',
    description:
      'A slim steel watch with a black dial, a fine bracelet, and no date window. The only piece of metal the edit needs.',
    images: [
      photo('photo-1523170335258-f5ed11844a49'),
      photo('photo-1524805444758-089113d48a6d'),
      photo('photo-1611652022419-a9419f74343d'),
    ],
    sizes: ['One size'],
    colors: ['Steel'],
    inStock: true,
    isNewArrival: false,
    isTrending: true,
    createdAt: '2026-11-05',
  },
  {
    _id: 'hb-shades',
    name: 'Acetate Square Sunglasses',
    price: 4200,
    category: 'Accessories',
    collection: 'season',
    description:
      'A squared acetate frame with dark lenses and a narrow bridge. Designed to sit close, not to announce itself.',
    images: [photo('photo-1511499767150-a48a237f0083'), photo('photo-1572635196237-14b3f281503f')],
    sizes: ['One size'],
    colors: ['Black', 'Tortoise'],
    inStock: true,
    isNewArrival: true,
    isTrending: false,
    createdAt: '2026-11-14',
  },
  {
    _id: 'hb-belt',
    name: 'Saddle Leather Belt',
    price: 3800,
    category: 'Accessories',
    collection: 'essentials',
    description:
      'A 3cm saddle-leather belt with a brushed buckle. Stiff at first, and meant to darken at the holes you actually use.',
    images: [photo('photo-1627123424574-724758594e93'), photo('photo-1553062407-98eeb64c6a62')],
    sizes: ['80', '85', '90', '95'],
    colors: ['Black', 'Tobacco'],
    inStock: false,
    isNewArrival: false,
    isTrending: false,
    createdAt: '2026-07-18',
  },
]

export function getCollection(slug) {
  return collections.find((item) => item.slug === slug) || null
}
