/**
 * The websites a visitor can order from the robot. Adding a category = adding
 * one object here. `features` become checkboxes on the order sheet; `keywords`
 * let the robot recognize the category in a question. `fr` and `ary` hold the same
 * words for the visitor; the order Ouael receives is always written in English.
 */
export const SERVICES = [
  {
    id: 'simple',
    title: 'Simple site',
    line: 'A few fast, beautiful pages that say who you are.',
    goodFor: 'Portfolio, restaurant, clinic, event',
    features: ['Home, about & contact pages', 'Photo gallery', 'Map & opening hours', 'Two or three languages'],
    fr: { title: 'Site simple', line: 'Quelques belles pages rapides qui disent qui vous êtes.', goodFor: 'Portfolio, restaurant, cabinet, événement', features: ['Pages accueil, à propos et contact', 'Galerie photo', 'Plan et horaires', 'Deux ou trois langues'] },
    ary: { title: 'Site simple', line: 'Chi safa7at zwinin w zerbanin kaygoulo chkoun nta.', goodFor: 'Portfolio, restaurant, cabinet, événement', features: ['Safa7at: accueil, à propos, contact', 'Galerie dyal tsawer', 'Map w l we9t dyal l khedma', 'Jouj wla tlata dyal loughat'] },
    keywords: ['simple', 'vitrine', 'landing', 'portfolio', 'statique', 'static', 'one page', 'blog', 'تعريفي'],
  },
  {
    id: 'dynamic',
    title: 'Dynamic site',
    line: 'Pages you update yourself, with accounts and data behind them.',
    goodFor: 'Booking, courses, news, communities',
    features: ['Admin area to edit content', 'User accounts', 'Bookings & calendar', 'Search & filters', 'Email notifications'],
    fr: { title: 'Site dynamique', line: 'Des pages que vous modifiez vous-même, avec des comptes et des données.', goodFor: 'Réservations, cours, actualités, communautés', features: ['Espace admin pour modifier le contenu', 'Comptes utilisateurs', 'Réservations et calendrier', 'Recherche et filtres', 'Notifications par email'] },
    ary: { title: 'Site dynamique', line: 'Safa7at katbeddelhom b yeddek, b les comptes w data.', goodFor: 'Réservations, dourous, akhbar, communautés', features: ['Espace admin bach tbeddel l contenu', 'Les comptes dyal nass', 'Réservations w calendrier', 'Recherche w filtres', 'Notifications b email'] },
    keywords: ['dynamic', 'dynamique', 'dinamique', 'booking', 'reservation', 'admin', 'cms', 'ديناميكي'],
  },
  {
    id: 'ecommerce',
    title: 'Online shop',
    line: 'Products, cart, payment and orders in one place.',
    goodFor: 'Brands, craftspeople, local stores',
    features: ['Product catalogue & stock', 'Online payment', 'Cash on delivery', 'Delivery tracking', 'Discount codes'],
    fr: { title: 'Boutique en ligne', line: 'Produits, panier, paiement et commandes au même endroit.', goodFor: 'Marques, artisans, commerces', features: ['Catalogue et stock', 'Paiement en ligne', 'Paiement à la livraison', 'Suivi de livraison', 'Codes promo'] },
    ary: { title: '7anout online', line: 'Sel3a, panier, khlass w les commandes f blassa we7da.', goodFor: 'Marques, sna3iya, 7wanet', features: ['Catalogue w stock', 'Khlass online', 'Khlass 3nd livraison', 'Suivi dyal livraison', 'Codes promo'] },
    keywords: ['ecommerce', 'e commerce', 'ecomme', 'ecom', 'shop', 'store', 'boutique', 'hanout', '7anout', 'sell', 'vendre', 'nbi3', 'en ligne', 'online', 'متجر'],
  },
  {
    id: 'enterprise',
    title: 'Enterprise platform',
    line: 'Internal tools that carry real workflows and heavy data.',
    goodFor: 'Billing, quality, production, reporting',
    features: ['Roles & permissions', 'Dashboards & reports', 'Excel / CSV imports', 'Connection to existing systems', 'Automated billing'],
    fr: { title: 'Plateforme entreprise', line: 'Des outils internes pour de vrais processus et beaucoup de données.', goodFor: 'Facturation, qualité, production, reporting', features: ['Rôles et permissions', 'Tableaux de bord et rapports', 'Imports Excel / CSV', 'Connexion aux systèmes existants', 'Facturation automatique'] },
    ary: { title: 'Plateforme l entreprise', line: 'Des outils l dakhel dyal charika, l khedma t9ila w data bezaf.', goodFor: 'Facturation, qualité, production, reporting', features: ['Rôles w permissions', 'Dashboards w rapports', 'Imports Excel / CSV', 'Rabt m3a les systèmes li kaynin', 'Facturation automatique'] },
    keywords: ['enterprise', 'entreprise', 'erp', 'crm', 'platform', 'plateforme', 'dashboard', 'intranet', 'charika', 'شركة'],
  },
];

export const getService = (id) => SERVICES.find((s) => s.id === id) || null;

/** When the visitor needs it (order sheet), and the same in the visitor's language. */
export const DEADLINES = ['No rush', 'Within 3 months', 'This month', 'As soon as possible'];
const DEADLINE_WORDS = {
  fr: ['Pas pressé', 'Dans les 3 mois', 'Ce mois-ci', 'Dès que possible'],
  ary: ['Machi mzerreb', 'F 3 chhor', 'Had chher', 'F a9reb we9t'],
};

/** { title, line, goodFor, features } of a service in the visitor's language. */
export const serviceText = (service, language) => service[language] ?? service;
/** The deadline at `index`, in the visitor's language. */
export const deadlineText = (index, language) => (DEADLINE_WORDS[language] ?? DEADLINES)[index];
