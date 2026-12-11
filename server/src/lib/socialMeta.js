import { config } from '../config.js';
import { productCategories, products } from '../data/products.js';

// Link apps (WhatsApp, Facebook, iMessage, X) read this HTML as-is. They do not
// run the React app, and they ignore relative image URLs. Preview images also
// need to stay under WhatsApp's ~300KB limit, so the larger workshop photos are
// not used here.
const images = {
  panel: {
    path: '/assets/panel-builder.jpg',
    width: 1920,
    height: 1440,
    alt: 'Electrical panel under assembly at Keerthi Electrical Enterprises, Hyderabad',
  },
  components: {
    path: '/assets/panel-components.jpg',
    width: 1920,
    height: 1283,
    alt: 'Panel components fitted inside an enclosure at Keerthi Electrical Enterprises',
  },
  lines: {
    path: '/assets/power-lines.jpg',
    width: 1920,
    height: 1080,
    alt: 'Power distribution lines served by Keerthi Electrical Enterprises',
  },
  solar: {
    path: '/assets/solar-field.jpg',
    width: 1920,
    height: 1278,
    alt: 'Solar mounting structures fabricated by Keerthi Electrical Enterprises',
  },
  workshop: {
    path: '/assets/workshop.jpg',
    width: 1400,
    height: 788,
    alt: 'Fabrication workshop at Keerthi Electrical Enterprises, Hyderabad',
  },
};

const categoryImages = {
  panels: images.panel,
  poles: images.lines,
  structures: images.solar,
  custom: images.workshop,
};

const home = {
  title: 'KEE | Electrical panels, poles & structures manufacturer in Hyderabad',
  ogTitle: 'Keerthi Electrical Enterprises — Engineering quality. Building trust.',
  description:
    'Manufacturer of electrical panels, lighting poles, enclosures and engineered steel structures — fabricated in Hyderabad and delivered across India.',
  image: images.panel,
};

const pages = {
  '/': home,
  '/about': {
    title: 'About | KEE',
    ogTitle: 'About KEE — Keerthi Electrical Enterprises',
    description:
      'KEE is a Hyderabad manufacturer of electrical panels, poles, enclosures and engineered steel structures, serving consultants, EPC contractors and utilities across India.',
    image: images.panel,
  },
  '/products': {
    title: 'Products | KEE',
    ogTitle: 'Products — Keerthi Electrical Enterprises',
    description:
      'KEE product range — LT, MCC, PCC and APFC panels, lighting and MS poles, solar mounting structures, enclosures and custom fabrication.',
    image: images.panel,
  },
  '/manufacturing': {
    title: 'Manufacturing | KEE',
    ogTitle: 'Manufacturing — Keerthi Electrical Enterprises',
    description:
      'Controlled fabrication and thorough inspection at KEE — in-house design, CNC sheet-metal, powder coating, assembly and testing, from raw material to final dispatch.',
    image: images.components,
  },
  '/projects': {
    title: 'Projects | KEE',
    ogTitle: 'Projects — Keerthi Electrical Enterprises',
    description: 'KEE panels and structures serving industrial, infrastructure, utility and energy projects across India.',
    image: images.lines,
  },
  '/resources': {
    title: 'Resources | KEE',
    ogTitle: 'Resources — Keerthi Electrical Enterprises',
    description: 'KEE catalogues, datasheets and technical notes to support specification and procurement.',
    image: images.solar,
  },
  '/contact': {
    title: 'Contact | KEE',
    ogTitle: 'Contact KEE — Keerthi Electrical Enterprises',
    description:
      'Contact KEE for electrical panels, poles and fabrication. Email info@keerthielectrical.com or call +91 99494 34761.',
    image: images.panel,
  },
};

const notFound = {
  title: 'Page not found | KEE',
  ogTitle: 'Page not found — Keerthi Electrical Enterprises',
  description: 'The page you requested is not on the Keerthi Electrical Enterprises website.',
  image: images.panel,
  robots: 'noindex',
};

function escapeText(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttr(value) {
  return escapeText(value).replace(/"/g, '&quot;');
}

function normalizePath(pathname) {
  let path = pathname || '/';
  try {
    path = decodeURIComponent(path);
  } catch {
    // Keep the raw path when it is not valid encoding.
  }
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path;
}

function resolvePage(pathname, query) {
  const path = normalizePath(pathname);
  const productSlug = path.startsWith('/products/') ? path.slice('/products/'.length) : '';

  if (productSlug && !productSlug.includes('/')) {
    const product = products.find((item) => item.slug === productSlug);
    if (!product) return { ...notFound, path };
    const category = productCategories.find((item) => item.id === product.category);
    return {
      title: `${product.name} | KEE`,
      ogTitle: `${product.name} — Keerthi Electrical Enterprises`,
      description: product.summary,
      image: categoryImages[product.category] || images.panel,
      imageAlt: product.name,
      path,
    };
  }

  if (path === '/products') {
    const category = productCategories.find((item) => item.id === query?.category);
    if (category) {
      return {
        ...pages['/products'],
        title: `${category.label} | KEE Products`,
        ogTitle: `${category.label} — Keerthi Electrical Enterprises`,
        description: category.description,
        image: categoryImages[category.id] || images.panel,
        path: `/products?category=${encodeURIComponent(category.id)}`,
      };
    }
  }

  return pages[path] ? { ...pages[path], path } : { ...notFound, path };
}

function renderMeta(page) {
  const siteUrl = config.siteUrl;
  const url = page.path === '/' ? `${siteUrl}/` : `${siteUrl}${page.path.startsWith('/') ? page.path : `/${page.path}`}`;
  const imageUrl = `${siteUrl}${page.image.path}`;
  const alt = page.imageAlt || page.image.alt;
  const robots = page.robots || 'index, follow, max-image-preview:large';

  return `    <title>${escapeText(page.title)}</title>
    <meta name="description" content="${escapeAttr(page.description)}" />
    <meta name="robots" content="${escapeAttr(robots)}" />
    <link rel="canonical" href="${escapeAttr(url)}" />
    <meta property="og:site_name" content="Keerthi Electrical Enterprises" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:title" content="${escapeAttr(page.ogTitle)}" />
    <meta property="og:description" content="${escapeAttr(page.description)}" />
    <meta property="og:url" content="${escapeAttr(url)}" />
    <meta property="og:image" content="${escapeAttr(imageUrl)}" />
    <meta property="og:image:secure_url" content="${escapeAttr(imageUrl)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="${page.image.width}" />
    <meta property="og:image:height" content="${page.image.height}" />
    <meta property="og:image:alt" content="${escapeAttr(alt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(page.ogTitle)}" />
    <meta name="twitter:description" content="${escapeAttr(page.description)}" />
    <meta name="twitter:image" content="${escapeAttr(imageUrl)}" />
    <meta name="twitter:image:alt" content="${escapeAttr(alt)}" />`;
}

function stripLooseSocialTags(html) {
  return html
    .replace(/^\s*<title>[\s\S]*?<\/title>\s*$/gim, '')
    .replace(/^\s*<meta\s+name="description"[^>]*>\s*$/gim, '')
    .replace(/^\s*<meta\s+name="robots"[^>]*>\s*$/gim, '')
    .replace(/^\s*<link\s+rel="canonical"[^>]*>\s*$/gim, '')
    .replace(/^\s*<meta\s+property="og:[^"]*"[^>]*>\s*$/gim, '')
    .replace(/^\s*<meta\s+name="twitter:[^"]*"[^>]*>\s*$/gim, '');
}

export function applySocialMeta(html, pathname, query) {
  const block = `<!--social-meta-->\n${renderMeta(resolvePage(pathname, query))}\n    <!--/social-meta-->`;
  if (html.includes('<!--social-meta-->') && html.includes('<!--/social-meta-->')) {
    return html.replace(/<!--social-meta-->[\s\S]*?<!--\/social-meta-->/, block);
  }
  return stripLooseSocialTags(html).replace('</head>', `    ${block}\n  </head>`);
}
