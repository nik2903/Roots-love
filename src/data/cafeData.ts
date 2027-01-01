export type MenuCategoryId =
  | 'burgers-pizza'
  | 'maggi-wraps-momos'
  | 'milkshakes'
  | 'signature-coffee'
  | 'artisan-teas'
  | 'fresh-bakes';

export type DietaryTag = 'veg' | 'vegan' | 'chef-pick';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number;
  description: string;
  tags: DietaryTag[];
  servingNote?: string;
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  location: string;
  image: string;
  imageAlt: string;
  menuCategory: MenuCategoryId;
  highlightPrice: string;
  span?: 'wide' | 'normal';
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seating: string;
  occasion: string;
  notes: string;
  createdAt: string;
}

export type ReviewCategory = 'coffee-tea' | 'brunch-bakes' | 'ambiance';

export interface CustomerReview {
  id: string;
  author: string;
  role: string;
  category: ReviewCategory;
  rating: number;
  quote: string;
  favoriteItem: string;
  visitMonth: string;
}

export interface ComboOffer {
  id: string;
  tag: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  savingsText: string;
  itemIds: string[];
}

export const ASSETS = {
  emblemFull: '/assets/logo/roots-love-full.png',
  emblemCream: '/assets/logo/roots-love-full-cream.png',
  emblemMark: '/assets/logo/roots-love-emblem-mark.png',
  heroClean: '/src/assets/images/hero_cafe_clean_1798780855365.jpg',
  storyInterior: '/src/assets/images/story_cafe_interior_1798780853494.jpg',
  coffee: '/src/assets/images/menu_signature_coffee_1798780853192.jpg',
  tea: '/src/assets/images/menu_artisan_tea_1798780853792.jpg',
  brunch: '/src/assets/images/menu_kitchen_brunch_1798780853458.jpg',
  bakes: '/src/assets/images/menu_bakes_desserts_1798780855568.jpg',
  burger: '/src/assets/images/gallery_burger_1798784827059.jpg',
  pizza: '/src/assets/images/gallery_pizza_1798784826085.jpg',
  maggi: '/src/assets/images/gallery_maggi_1798784827571.jpg',
  milkshake: '/src/assets/images/gallery_milkshake_1798784827682.jpg',
  wraps: '/src/assets/images/gallery_wraps_1798784828297.jpg',
  momos: '/src/assets/images/gallery_momos_1798784827466.jpg',
};

export const CAFE_INFO = {
  name: 'Roots & Love Café',
  tagline: 'Good Food. Good Mood. Made with Love.',
  motto: 'Where Hospitality & Taste Perfectly Align',
  established: '2024',
  phoneDisplay: '+91 98765 43210',
  whatsappNumber: '919876543210',
  email: 'hello@rootsandlovecafe.com',
  addressLine1: '18 Botanical Lane, Indiranagar',
  addressLine2: 'Bengaluru, Karnataka 560038',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 10:00 PM' },
    { days: 'Saturday – Sunday', time: '8:30 AM – 11:00 PM' },
  ],
};

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'burgers-pizza',
    label: 'Burgers & Pizza',
    shortLabel: 'Burgers & Pizza',
    subtitle: 'Hand-pressed crispy burgers on warm brioche buns and blistered thin-crust wood-fired pizzas.',
    image: ASSETS.burger,
    imageAlt: 'Double-stacked crispy herb cheese burger with golden seasoned fries',
  },
  {
    id: 'maggi-wraps-momos',
    label: 'Maggi, Wraps & Momos',
    shortLabel: 'Maggi & Momos',
    subtitle: 'Steaming cheesy masala Maggi bowls, grilled tortilla wraps, and freshly tossed momos with house chutney.',
    image: ASSETS.momos,
    imageAlt: 'Platter of pan-seared and steamed momos served with spicy chili chutney and herb mayo',
  },
  {
    id: 'milkshakes',
    label: 'Thick Milkshakes',
    shortLabel: 'Milkshakes',
    subtitle: 'Creamy small-batch freakshakes blended with Belgian chocolate, fresh berries, and toasted brownie.',
    image: ASSETS.milkshake,
    imageAlt: 'Rich Belgian chocolate fudge milkshake and fresh strawberry cream milkshake',
  },
  {
    id: 'signature-coffee',
    label: 'Signature Coffee',
    shortLabel: 'Coffee',
    subtitle: 'Small-batch single-estate Arabica beans roasted weekly and poured with velvety microfoam.',
    image: ASSETS.coffee,
    imageAlt: 'Cappuccino with rosetta latte art beside an iced oat milk cold brew on a walnut table',
  },
  {
    id: 'artisan-teas',
    label: 'Artisan Teas & Coolers',
    shortLabel: 'Teas',
    subtitle: 'Whole-leaf botanical infusions, ceremonial matcha, and sun-steeped house coolers.',
    image: ASSETS.tea,
    imageAlt: 'Glass teapot pouring blooming chamomile tea into a handmade ceramic teacup',
  },
  {
    id: 'fresh-bakes',
    label: 'Fresh Bakes & Desserts',
    shortLabel: 'Bakes',
    subtitle: 'Laminated every dawn with cultured butter, stone-milled flour, and fragrant botanicals.',
    image: ASSETS.bakes,
    imageAlt: 'Flaky butter croissant, pistachio rose cardamom cake, and dark chocolate sea salt cookies',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Signature Coffee
  {
    id: 'c1',
    name: 'Roots & Love House Cappuccino',
    category: 'signature-coffee',
    price: 220,
    description: 'Double shot of our medium-roast Chikmagalur blend folded into silky steamed milk.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Hot · 220 ml',
  },
  {
    id: 'c2',
    name: 'Honey Cinnamon Flat White',
    category: 'signature-coffee',
    price: 260,
    description: 'Rich ristretto sweetened gently with raw forest honey and Ceylon cinnamon dust.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Hot · 190 ml',
  },
  {
    id: 'c3',
    name: 'Iced Oat Cold Brew Latte',
    category: 'signature-coffee',
    price: 290,
    description: '18-hour slow-steeped cold brew poured over crystal ice and creamy barista oat milk.',
    tags: ['vegan'],
    servingNote: 'Iced · 350 ml',
  },
  {
    id: 'c4',
    name: 'Cardamom Jaggery Cortado',
    category: 'signature-coffee',
    price: 240,
    description: 'Equal parts bold espresso and warm textured milk infused with crushed green cardamom.',
    tags: ['veg'],
    servingNote: 'Hot · 130 ml',
  },
  {
    id: 'c5',
    name: 'Orange Blossom Espresso Tonic',
    category: 'signature-coffee',
    price: 280,
    description: 'Bright double espresso layered over chilled botanical tonic with fresh orange peel.',
    tags: ['vegan'],
    servingNote: 'Iced · 300 ml',
  },
  {
    id: 'c6',
    name: 'Madagascar Vanilla Bean Latte',
    category: 'signature-coffee',
    price: 270,
    description: 'House-steeped vanilla pod syrup balanced with velvety espresso and microfoam.',
    tags: ['veg'],
    servingNote: 'Hot or Iced',
  },

  // Artisan Teas & Coolers
  {
    id: 't1',
    name: 'Blooming Chamomile & Honey Pot',
    category: 'artisan-teas',
    price: 230,
    description: 'Whole golden chamomile blossoms steeped tableside with fresh mint and wildflower honey.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Serves 1–2',
  },
  {
    id: 't2',
    name: 'Ceremonial Iced Matcha Oat',
    category: 'artisan-teas',
    price: 310,
    description: 'First-harvest Uji matcha whisked fresh over chilled oat milk and organic agave.',
    tags: ['vegan', 'chef-pick'],
    servingNote: 'Iced · 320 ml',
  },
  {
    id: 't3',
    name: 'Kashmiri Rose & Cardamom Chai',
    category: 'artisan-teas',
    price: 210,
    description: 'Small-pot Assam leaf simmered with crushed pods, saffron strands, and dried rose petals.',
    tags: ['veg'],
    servingNote: 'Hot · 220 ml',
  },
  {
    id: 't4',
    name: 'Hibiscus Mint Garden Cooler',
    category: 'artisan-teas',
    price: 240,
    description: 'Ruby-red steeped hibiscus petals muddled with garden mint, lime, and sparkling soda.',
    tags: ['vegan'],
    servingNote: 'Iced · 350 ml',
  },
  {
    id: 't5',
    name: 'Cucumber Elderflower Spritz',
    category: 'artisan-teas',
    price: 250,
    description: 'Crisp cold-pressed cucumber ribbon, elderflower cordial, lemon zest, and gentle fizz.',
    tags: ['vegan'],
    servingNote: 'Iced · 350 ml',
  },
  {
    id: 't6',
    name: 'Darjeeling First Flush Reserve',
    category: 'artisan-teas',
    price: 260,
    description: 'Delicate muscatel high-elevation leaves brewed at precise temperature in clear glass.',
    tags: ['vegan'],
    servingNote: 'Pot · Serves 1–2',
  },

  // Burgers & Pizza
  {
    id: 'bp1',
    name: 'Roots Double Cheese Herb Burger',
    category: 'burgers-pizza',
    price: 290,
    description: 'Two crispy herb-spiced veggie patties, melted cheddar, pickles, tomato, and garlic herb aioli on toasted brioche.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Served with fries',
  },
  {
    id: 'bp2',
    name: 'Peri-Peri Paneer Crunch Burger',
    category: 'burgers-pizza',
    price: 310,
    description: 'Golden-crusted cottage cheese fillet tossed in smoky peri-peri glaze with crisp slaw and jalapeno mayo.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Served with fries',
  },
  {
    id: 'bp3',
    name: 'Truffle Mushroom Melt Burger',
    category: 'burgers-pizza',
    price: 320,
    description: 'Seared portobello & roasted garlic patty topped with caramelized onions and warm Swiss cheese.',
    tags: ['veg'],
    servingNote: 'Served with fries',
  },
  {
    id: 'bp4',
    name: 'Wood-Fired Farm Fresh Pizza',
    category: 'burgers-pizza',
    price: 420,
    description: 'Blistered thin crust layered with San Marzano sauce, mozzarella, cherry tomatoes, olives, peppers, and basil.',
    tags: ['veg', 'chef-pick'],
    servingNote: '10 inch · 6 slices',
  },
  {
    id: 'bp5',
    name: 'Classic Margherita Burrata Pizza',
    category: 'burgers-pizza',
    price: 390,
    description: 'Hand-stretched sourdough crust baked crisp with crushed tomato, fresh basil, and creamy melted mozzarella.',
    tags: ['veg'],
    servingNote: '10 inch · 6 slices',
  },
  {
    id: 'bp6',
    name: 'Smoky Paneer Tikka & Corn Pizza',
    category: 'burgers-pizza',
    price: 450,
    description: 'Char-grilled paneer cubes, roasted sweet corn, red paprika, onion rings, and mint mayo drizzle.',
    tags: ['veg'],
    servingNote: '10 inch · 6 slices',
  },

  // Maggi, Wraps & Momos
  {
    id: 'mw1',
    name: 'Loaded Cheesy Masala Maggi',
    category: 'maggi-wraps-momos',
    price: 180,
    description: 'Our signature butter-tossed masala Maggi loaded with melted cheddar, sweet corn, bell peppers, and herbs.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Hot bowl',
  },
  {
    id: 'mw2',
    name: 'Chilli Garlic Veggie Maggi',
    category: 'maggi-wraps-momos',
    price: 160,
    description: 'Classic mountain-style Maggi finished with burnt garlic, green chilies, spring onions, and lime.',
    tags: ['vegan'],
    servingNote: 'Hot bowl',
  },
  {
    id: 'mw3',
    name: 'Grilled Paneer Tikka Wrap',
    category: 'maggi-wraps-momos',
    price: 250,
    description: 'Toasted tortilla packed with smoky paneer cubes, purple cabbage, crisp lettuce, and creamy mint dressing.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Served halved',
  },
  {
    id: 'mw4',
    name: 'Crispy Falafel & Hummus Wrap',
    category: 'maggi-wraps-momos',
    price: 240,
    description: 'Herbed chickpea falafel rolled warm with whipped garlic hummus, cucumber, pickled onion, and tahini.',
    tags: ['vegan'],
    servingNote: 'Served halved',
  },
  {
    id: 'mw5',
    name: 'Pan-Tossed Tandoori Momos',
    category: 'maggi-wraps-momos',
    price: 230,
    description: 'Golden-seared vegetable dumplings glazed lightly with toasted sesame, chili oil, cilantro, and two dips.',
    tags: ['veg', 'chef-pick'],
    servingNote: '8 pieces',
  },
  {
    id: 'mw6',
    name: 'Steamed Himalayan Veg Momos',
    category: 'maggi-wraps-momos',
    price: 190,
    description: 'Delicate hand-pleated dumplings filled with spiced garden veggies beside fiery red garlic chutney.',
    tags: ['vegan'],
    servingNote: '8 pieces',
  },

  // Thick Milkshakes
  {
    id: 'ms1',
    name: 'Belgian Brownie Fudge Shake',
    category: 'milkshakes',
    price: 270,
    description: 'Thick dark chocolate shake crowned with whipped cream, chocolate ganache drip, and warm brownie chunks.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Tall jar · 380 ml',
  },
  {
    id: 'ms2',
    name: 'Fresh Strawberry Cream Shake',
    category: 'milkshakes',
    price: 250,
    description: 'Real ripe strawberries blended silky with vanilla bean ice cream, berry compote swirl, and fresh cream.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Tall jar · 380 ml',
  },
  {
    id: 'ms3',
    name: 'Lotus Biscoff Caramel Shake',
    category: 'milkshakes',
    price: 290,
    description: 'Velvety spiced caramel biscuit milkshake finished with sea-salted caramel ribbon and crisp cookie crumb.',
    tags: ['veg'],
    servingNote: 'Tall jar · 380 ml',
  },
  {
    id: 'ms4',
    name: 'Classic Oreo Cookie Crunch Shake',
    category: 'milkshakes',
    price: 240,
    description: 'Creamy vanilla milk blended generously with crushed dark chocolate sandwich cookies and cocoa dust.',
    tags: ['veg'],
    servingNote: 'Tall jar · 380 ml',
  },
  {
    id: 'ms5',
    name: 'Mango Saffron Thick Shake',
    category: 'milkshakes',
    price: 260,
    description: 'Sweet Alphonso mango pulp folded with chilled cream, roasted pistachio slivers, and saffron strands.',
    tags: ['veg'],
    servingNote: 'Seasonal favorite',
  },
  {
    id: 'ms6',
    name: 'Almond Cold Coffee Oat Shake',
    category: 'milkshakes',
    price: 260,
    description: 'Espresso blended thick with oat milk, roasted almond butter, dates, and a hint of cacao.',
    tags: ['vegan'],
    servingNote: 'Tall jar · 380 ml',
  },

  // Fresh Bakes & Desserts
  {
    id: 'b1',
    name: 'Pistachio Rose Cardamom Cake',
    category: 'fresh-bakes',
    price: 340,
    description: 'Tender pistachio sponge kissed with rose buttercream, crushed nuts, and edible petals.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Single slice',
  },
  {
    id: 'b2',
    name: 'Classic Cultured Butter Croissant',
    category: 'fresh-bakes',
    price: 190,
    description: 'Honeycomb-crisp 27-layer French pastry baked fresh each morning until deep golden brown.',
    tags: ['veg'],
    servingNote: 'Served warm',
  },
  {
    id: 'b3',
    name: 'Sea Salt Dark Chocolate Cookie',
    category: 'fresh-bakes',
    price: 170,
    description: 'Crisp caramelized rim with a gooey 70% single-origin dark chocolate center and flaky salt.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Fresh batch',
  },
  {
    id: 'b4',
    name: 'San Sebastian Burnt Cheesecake',
    category: 'fresh-bakes',
    price: 360,
    description: 'Creamy caramelized Basque cheesecake finished with warm berry compote on the side.',
    tags: ['veg'],
    servingNote: 'Single slice',
  },
  {
    id: 'b5',
    name: 'Lemon Olive Oil Tea Cake',
    category: 'fresh-bakes',
    price: 260,
    description: 'Fragrant citrus zest sponge drizzled with fresh lemon glaze and toasted almond slivers.',
    tags: ['vegan'],
    servingNote: 'Single slice',
  },
  {
    id: 'b6',
    name: 'Warm Espresso Tiramisu Cup',
    category: 'fresh-bakes',
    price: 350,
    description: 'House ladyfingers soaked in fresh espresso, layered with whipped mascarpone and cocoa dust.',
    tags: ['veg'],
    servingNote: 'Chilled dessert',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Double Cheese Herb Burger',
    caption: 'Crispy stacked herb patties, melted cheddar, fresh pickles, and house garlic aioli beside seasoned fries.',
    location: 'Bestseller · Burgers',
    image: ASSETS.burger,
    imageAlt: 'Double-stacked gourmet crispy cheese burger with golden seasoned fries',
    menuCategory: 'burgers-pizza',
    highlightPrice: 'From ₹290',
  },
  {
    id: 'g2',
    title: 'Wood-Fired Farm Fresh Pizza',
    caption: 'Blistered thin-crust dough topped with bubbling mozzarella, cherry tomatoes, olives, peppers, and basil.',
    location: 'Bestseller · Pizza',
    image: ASSETS.pizza,
    imageAlt: 'Artisan thin-crust wood-fired pizza with fresh basil and cherry tomatoes',
    menuCategory: 'burgers-pizza',
    highlightPrice: 'From ₹390',
  },
  {
    id: 'g3',
    title: 'Loaded Cheesy Masala Maggi',
    caption: 'Steaming comfort bowl finished with melted cheddar, sweet corn, butter, fresh coriander, and warm spices.',
    location: 'Bestseller · Maggi',
    image: ASSETS.maggi,
    imageAlt: 'Steaming bowl of loaded cheesy masala Maggi noodles with corn and butter',
    menuCategory: 'maggi-wraps-momos',
    highlightPrice: 'From ₹160',
  },
  {
    id: 'g4',
    title: 'Belgian Choco & Strawberry Shakes',
    caption: 'Indulgent thick milkshakes poured into tall jars with brownie fudge crumble and ripe fresh strawberries.',
    location: 'Bestseller · Milkshakes',
    image: ASSETS.milkshake,
    imageAlt: 'Tall glass jars of thick Belgian chocolate fudge and strawberry milkshakes',
    menuCategory: 'milkshakes',
    highlightPrice: 'From ₹240',
  },
  {
    id: 'g5',
    title: 'Grilled Paneer Tikka Wraps',
    caption: 'Golden toasted tortillas overflowing with spiced paneer, crunchy cabbage, lettuce, and cool mint sauce.',
    location: 'Bestseller · Wraps',
    image: ASSETS.wraps,
    imageAlt: 'Toasted tortilla wraps stuffed with grilled paneer tikka and mint dressing',
    menuCategory: 'maggi-wraps-momos',
    highlightPrice: 'From ₹240',
  },
  {
    id: 'g6',
    title: 'Steamed & Pan-Tossed Momos',
    caption: 'Hand-pleated dumplings kissed with toasted sesame and cilantro beside red garlic chutney and herb dip.',
    location: 'Bestseller · Momos',
    image: ASSETS.momos,
    imageAlt: 'Platter of steamed and pan-seared momos with red chili garlic chutney and mayo dip',
    menuCategory: 'maggi-wraps-momos',
    highlightPrice: 'From ₹190',
  },
];

export const SEATING_ZONES = [
  'Sunlit Window Table',
  'Emerald Velvet Lounge',
  'Botanical Garden Corner',
  'Cozy Two-Top Booth',
  'Long Community Table',
];

export const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '01:30 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '08:00 PM',
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Ananya Deshmukh',
    role: 'Morning Regular · Indiranagar',
    category: 'coffee-tea',
    rating: 5,
    quote:
      'The Honey Cinnamon Flat White is genuinely the finest cup in the neighborhood. I end up staying an extra hour every Friday just watching the leaf shadows move across the wall.',
    favoriteItem: 'Honey Cinnamon Flat White',
    visitMonth: 'December 2026',
  },
  {
    id: 'rev-2',
    author: 'Rohan Kulkarni',
    role: 'Sunday Brunch Guest',
    category: 'brunch-bakes',
    rating: 5,
    quote:
      'We shared the Avocado & Burrata Sourdough and a warm butter croissant. Everything tasted bright and unhurried, and the pistachio rose cardamom cake completely stole the table.',
    favoriteItem: 'Avocado & Burrata Sourdough',
    visitMonth: 'December 2026',
  },
  {
    id: 'rev-3',
    author: 'Priya Menon',
    role: 'Architect & Remote Worker',
    category: 'ambiance',
    rating: 5,
    quote:
      'Warm sunlight, lush hanging plants, quiet acoustics, and genuinely attentive hospitality without ever hovering. Easily my favorite corner to read, sketch, and catch up with friends.',
    favoriteItem: 'Emerald Velvet Lounge',
    visitMonth: 'November 2026',
  },
  {
    id: 'rev-4',
    author: 'Kabir Sharma',
    role: 'Tea Lover',
    category: 'coffee-tea',
    rating: 5,
    quote:
      'Their Blooming Chamomile pot arrives with fresh mint and raw wildflower honey on the side. It feels less like a quick café stop and more like a quiet evening pause.',
    favoriteItem: 'Blooming Chamomile & Honey Pot',
    visitMonth: 'November 2026',
  },
  {
    id: 'rev-5',
    author: 'Neha Verma',
    role: 'Birthday Gathering Host',
    category: 'ambiance',
    rating: 4,
    quote:
      'Booked the sunlit window table for six via WhatsApp and the team made our afternoon effortless. Seating was ready on arrival and our custom table notes were honored warmly.',
    favoriteItem: 'San Sebastian Burnt Cheesecake',
    visitMonth: 'October 2026',
  },
  {
    id: 'rev-6',
    author: 'Siddharth Rao',
    role: 'Weekend Pastry Regular',
    category: 'brunch-bakes',
    rating: 5,
    quote:
      'Ordering takeaway over WhatsApp before my walk home has become a Saturday ritual. The sea salt dark chocolate cookie is still softly warm by the time I open the box.',
    favoriteItem: 'Sea Salt Dark Chocolate Cookie',
    visitMonth: 'December 2026',
  },
];

export const COMBO_OFFERS: ComboOffer[] = [
  {
    id: 'combo-1',
    tag: 'Solo Feast',
    title: 'Burger, Fries & Thick Shake',
    description: 'Roots Double Cheese Herb Burger with golden fries paired with our Belgian Brownie Fudge Shake.',
    price: 499,
    originalPrice: 560,
    savingsText: 'Save ₹61',
    itemIds: ['bp1', 'ms1'],
  },
  {
    id: 'combo-2',
    tag: 'Made for Two',
    title: 'Wood-Fired Pizza & 2 Shakes',
    description: 'Farm Fresh Wood-Fired Pizza served alongside Belgian Brownie Fudge & Fresh Strawberry Cream Shakes.',
    price: 819,
    originalPrice: 940,
    savingsText: 'Save ₹121',
    itemIds: ['bp4', 'ms1', 'ms2'],
  },
  {
    id: 'combo-3',
    tag: 'Evening Trio',
    title: 'Maggi, Tandoori Momos & Wrap',
    description: 'Loaded Cheesy Masala Maggi, Pan-Tossed Tandoori Momos, and a toasted Grilled Paneer Tikka Wrap.',
    price: 579,
    originalPrice: 660,
    savingsText: 'Save ₹81',
    itemIds: ['mw1', 'mw5', 'mw3'],
  },
];

export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
