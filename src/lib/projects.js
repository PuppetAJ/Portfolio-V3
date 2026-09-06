export const featuredProjects = [
  {
    id: 'chunkd',
    kicker: '01',
    title: 'Chunk’d',
    subtitle: '3D BUILD FORUM · MERN',
    lede: 'A MERN community where people log in, build in a <strong>Three.js editor</strong>, and share worlds. Friends, comments, and saved chunks — the bootcamp capstone, refurbished as a packaged two-service app.',
    metrics: [
      { value: '2', label: 'Services' },
      { value: 'JWT', label: 'Auth' },
      { value: 'R3F', label: 'Editor' },
    ],
    points: [
      'React Three Fiber editor for placing and destroying blocks, then saving a render to a post.',
      'Express API with JWT — accounts, friends, comments, and build records in MongoDB.',
      'Docker + Kubernetes manifests for local kind; live instance on a PaaS, not a public cluster.',
    ],
    stack: ['React', 'R3F', 'Node', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/PuppetAJ/ReactMC',
    live: null,
    diagram: 'chunkd',
    cover: '/resources/images/chunkd.webp',
    coverAlt: 'Chunk’d 3D build forum',
  },
  {
    id: 'ecommerce',
    kicker: '02',
    title: 'CC-Ecommerce',
    subtitle: 'FULL-STACK STORE · POSTGRES',
    lede: 'A Codecademy full-stack shop with a real API: catalog, cart, orders, Google sign-in, and <strong>Stripe checkout</strong>. The second Kubernetes packet — a conventional three-tier path next to Chunk’d.',
    metrics: [
      { value: 'Stripe', label: 'Checkout' },
      { value: 'SQL', label: 'Postgres' },
      { value: 'OAuth', label: 'Google' },
    ],
    points: [
      'Express API for users, products, cart, and orders, documented with Swagger.',
      'PostgreSQL as the source of truth; Stripe and Google stay external services.',
      'Same packaging pattern as Chunk’d: compose locally, manifests in git, Railway for preview.',
    ],
    stack: ['React', 'Node', 'Express', 'PostgreSQL', 'Stripe', 'OAuth'],
    github: 'https://github.com/PuppetAJ/CC-Ecommerce',
    live: null,
    diagram: 'ecommerce',
    cover: null,
    mark: 'CC-Ecommerce',
  },
];

export const compactProjects = [
  {
    id: 'grimrepo',
    title: 'GrimRepo',
    description:
      'An Inscryption-inspired card battler with Three.js boards, session auth, and a MySQL leaderboard.',
    stack: ['Three.js', 'Express', 'MySQL', 'Handlebars', 'GSAP'],
    image: '/resources/images/grimrepo.webp',
    alt: 'GrimRepo card battler',
    github: 'https://github.com/PuppetAJ/GrimRepo',
    live: null,
  },
  {
    id: 'reddit-min',
    title: 'reddit-min',
    description:
      'A React/Redux Reddit client over the public JSON API, with Jest, Mock Service Worker, and e2e coverage.',
    stack: ['React', 'Redux', 'Jest', 'MSW', 'Reddit API'],
    image: null,
    mark: 'reddit-min',
    kicker: 'JSON API CLIENT',
    alt: 'reddit-min client',
    github: 'https://github.com/PuppetAJ/reddit-min',
    live: null,
  },
];
