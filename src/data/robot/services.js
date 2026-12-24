/**
 * The websites a visitor can order from the robot. Adding a category = adding
 * one object here. `features` become checkboxes on the order sheet; `keywords`
 * let the robot recognize the category in a question.
 */
export const SERVICES = [
  {
    id: 'simple',
    title: 'Simple site',
    line: 'A few fast, beautiful pages that say who you are.',
    goodFor: 'Portfolio, restaurant, clinic, event',
    features: ['Home, about & contact pages', 'Photo gallery', 'Map & opening hours', 'Two or three languages'],
    keywords: ['simple', 'vitrine', 'landing', 'portfolio', 'statique', 'static', 'one page', 'blog', 'تعريفي'],
  },
  {
    id: 'dynamic',
    title: 'Dynamic site',
    line: 'Pages you update yourself, with accounts and data behind them.',
    goodFor: 'Booking, courses, news, communities',
    features: ['Admin area to edit content', 'User accounts', 'Bookings & calendar', 'Search & filters', 'Email notifications'],
    keywords: ['dynamic', 'dynamique', 'dinamique', 'booking', 'reservation', 'admin', 'cms', 'ديناميكي'],
  },
  {
    id: 'ecommerce',
    title: 'Online shop',
    line: 'Products, cart, payment and orders in one place.',
    goodFor: 'Brands, craftspeople, local stores',
    features: ['Product catalogue & stock', 'Online payment', 'Cash on delivery', 'Delivery tracking', 'Discount codes'],
    keywords: ['ecommerce', 'e commerce', 'ecomme', 'ecom', 'shop', 'store', 'boutique', 'hanout', '7anout', 'sell', 'vendre', 'nbi3', 'en ligne', 'online', 'متجر'],
  },
  {
    id: 'enterprise',
    title: 'Enterprise platform',
    line: 'Internal tools that carry real workflows and heavy data.',
    goodFor: 'Billing, quality, production, reporting',
    features: ['Roles & permissions', 'Dashboards & reports', 'Excel / CSV imports', 'Connection to existing systems', 'Automated billing'],
    keywords: ['enterprise', 'entreprise', 'erp', 'crm', 'platform', 'plateforme', 'dashboard', 'intranet', 'charika', 'شركة'],
  },
];

export const getService = (id) => SERVICES.find((s) => s.id === id) || null;

/** When the visitor needs it (order sheet). */
export const DEADLINES = ['No rush', 'Within 3 months', 'This month', 'As soon as possible'];
