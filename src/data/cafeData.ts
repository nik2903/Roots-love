import heroCleanImg from '../assets/images/hero_cafe_clean_1798780855365.jpg';
import storyInteriorImg from '../assets/images/story_cafe_interior_1798780853494.jpg';
import burgerImg from '../assets/images/gallery_burger_1798784827059.jpg';
import pizzaImg from '../assets/images/gallery_pizza_1798784826085.jpg';
import maggiImg from '../assets/images/gallery_maggi_1798784827571.jpg';
import milkshakeImg from '../assets/images/gallery_milkshake_1798784827682.jpg';
import wrapsImg from '../assets/images/gallery_wraps_1798784828297.jpg';
import momosImg from '../assets/images/gallery_momos_1798784827466.jpg';

export type MenuCategoryId =
  | 'fries'
  | 'veg-nachos'
  | 'mini-tarts'
  | 'pookie-poppers'
  | 'maggi'
  | 'momo'
  | 'garlic-barrel'
  | 'wraps'
  | 'pan-pizza'
  | 'burger'
  | 'ramyeon-bowls'
  | 'pasta'
  | 'beverages';

export type DietaryTag = 'veg' | 'vegan' | 'chef-pick';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  group?: string;
  price: number;
  description?: string;
  tags: DietaryTag[];
  servingNote?: string;
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
  portionNote?: string;
  theme: 'cream' | 'forest';
  image?: string;
  imageAlt?: string;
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
  emblemCream: '/assets/logo/roots-love-full-cream.png',
  emblemMark: '/assets/logo/roots-love-emblem-mark.png',
  coffeeBuddy: '/assets/illustrations/coffee-buddy.png',
  mocktailHost: '/assets/illustrations/mocktail-host.png',
  heroClean: heroCleanImg,
  storyInterior: storyInteriorImg,
  burger: burgerImg,
  pizza: pizzaImg,
  maggi: maggiImg,
  milkshake: milkshakeImg,
  wraps: wrapsImg,
  momos: momosImg,
};

export const CAFE_INFO = {
  name: 'Roots & Love Café',
  tagline: 'Good Food. Good Mood. Made with Love.',
  motto: 'Where Hospitality & Taste Perfectly Align',
  established: '2024',
  phoneDisplay: '+91 98765 43210',
  whatsappNumber: '919876543210',
  email: 'hello@rootsandlovecafe.com',
  instagramHandle: '@rootsandlovecafe',
  instagramUrl: 'https://instagram.com/rootsandlovecafe',
  addressLine1: 'SHOP NO 11, HUM DURGA BUILDING GROUND FLOOR, RK THAKUR ROAD,',
  addressLine2: 'OPP DSF GROUND, Dahisar East, Mumbai - 400068',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SHOP+NO+11+HUM+DURGA+BUILDING+GROUND+FLOOR+RK+THAKUR+ROAD+OPP+DSF+GROUND+Dahisar+East+Mumbai+400068',
  hours: [
    { days: 'Open Daily', time: '3:00 PM – 12:00 AM' },
  ],
};

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'fries',
    label: 'Fries',
    shortLabel: 'Fries',
    subtitle: 'Golden crispy potato fries tossed fresh to order — from classic salted and chatpata masala to loaded melted cheese.',
    theme: 'cream',
  },
  {
    id: 'veg-nachos',
    label: 'Veg Nachos',
    shortLabel: 'Nachos',
    subtitle: 'Crunchy tortilla chips dusted with house seasoning or loaded with melted cheese, fresh veggies, and dips.',
    theme: 'forest',
  },
  {
    id: 'mini-tarts',
    label: 'Mini Tarts',
    shortLabel: 'Mini Tarts',
    portionNote: 'Portion Size · 05 Pieces',
    subtitle: 'Crispy bite-sized golden shells packed with rich melted cheese, sweet corn, paneer tikka, and house sauces.',
    theme: 'cream',
  },
  {
    id: 'pookie-poppers',
    label: 'Pookie Poppers',
    shortLabel: 'Poppers',
    portionNote: 'Portion Size · 06 Pieces',
    subtitle: 'Crispy golden jalapeño cheese poppers served classic, peri-peri tossed, saucy, or signature spiced.',
    theme: 'forest',
  },
  {
    id: 'maggi',
    label: 'Maggi',
    shortLabel: 'Maggi',
    subtitle: 'Steaming comfort bowls from classic and double masala to Indo-Chinese Schezwan, melted cheese, and cottage cheese.',
    theme: 'cream',
  },
  {
    id: 'momo',
    label: 'Momo',
    shortLabel: 'Momo',
    subtitle: 'Soft steamed and flavor-tossed dumplings stuffed with garden veggies, paneer, or melted cheese and corn.',
    theme: 'forest',
  },
  {
    id: 'garlic-barrel',
    label: 'Garlic Barrel',
    shortLabel: 'Garlic Barrel',
    portionNote: 'Portion Size · 03 Pieces',
    subtitle: 'Crispy garlic-buttered bites with bold herb, peri-peri, fiery chilli, and signature cheese finishes.',
    theme: 'cream',
  },
  {
    id: 'wraps',
    label: 'Wraps',
    shortLabel: 'Wraps',
    subtitle: 'Soft toasted tortillas rolled generous with crunchy veggies, spicy fillings, smoky paneer tikka, and house sauces.',
    theme: 'forest',
  },
  {
    id: 'pan-pizza',
    label: 'Pan Pizza',
    shortLabel: 'Pan Pizza',
    portionNote: 'Portion Size · 8" Inch',
    subtitle: 'Freshly baked golden pan pizzas bubbling with rich tomato sauce, melted cheese, veggies, and smoky toppings.',
    theme: 'cream',
  },
  {
    id: 'burger',
    label: 'Burger',
    shortLabel: 'Burger',
    subtitle: 'Wholesome toasted buns layered with crisp patties, smoky tandoori paneer, veggies, and rich melted cheese.',
    theme: 'forest',
  },
  {
    id: 'ramyeon-bowls',
    label: 'Ramyeon Bowls',
    shortLabel: 'Ramyeon',
    portionNote: 'Korean Style Noodles',
    subtitle: 'Bold, fiery, and Indian-style Korean noodle bowls crafted for spice lovers and mild palates alike.',
    theme: 'cream',
  },
  {
    id: 'pasta',
    label: 'Pasta',
    shortLabel: 'Pasta',
    subtitle: 'Comforting fusion, spicy peri-peri, tangy red sauce, velvety Alfredo, and our signature pink sauce pasta.',
    theme: 'forest',
  },
  {
    id: 'beverages',
    label: 'Beverages',
    shortLabel: 'Beverages',
    subtitle: 'Chilled iced teas, handcrafted sparkling mocktails, thick shakes, and signature cold coffees.',
    theme: 'cream',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Fries
  {
    id: 'fr1',
    name: 'Classic Fries',
    category: 'fries',
    price: 79,
    description: 'Golden crispy potato fries with a pinch of salt.',
    tags: ['vegan'],
  },
  {
    id: 'fr2',
    name: 'Peri-Peri Fries',
    category: 'fries',
    price: 99,
    description: 'Crispy fries tossed in spicy and tangy peri-peri seasoning.',
    tags: ['vegan', 'chef-pick'],
  },
  {
    id: 'fr3',
    name: 'Masala Fries',
    category: 'fries',
    price: 109,
    description: 'Hot fries sprinkled with Indian Chatpata masala.',
    tags: ['vegan'],
  },
  {
    id: 'fr4',
    name: 'Rich Melted Fries',
    category: 'fries',
    price: 149,
    description: 'Crispy fries topped with rich melted cheese.',
    tags: ['veg'],
  },
  {
    id: 'fr5',
    name: 'Schezwan Fries',
    category: 'fries',
    price: 159,
    description: 'Fries coated with spicy Indo-Chinese Schezwan sauce.',
    tags: ['vegan'],
  },
  {
    id: 'fr6',
    name: 'Loaded Fries',
    category: 'fries',
    price: 169,
    description: 'Fries fully loaded with cheese, sauces, and tasty toppings.',
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'fr7',
    name: 'Signature Fries',
    category: 'fries',
    price: 179,
    description: 'Our special house fries with secret seasoning and sauces.',
    tags: ['veg', 'chef-pick'],
  },

  // 2. Veg Nachos
  {
    id: 'nc1',
    name: 'Classic Nachos',
    category: 'veg-nachos',
    price: 99,
    description: 'Crunchy tortilla chips served with classic seasoning and dip.',
    tags: ['veg'],
  },
  {
    id: 'nc2',
    name: 'Peri-Peri Nachos',
    category: 'veg-nachos',
    price: 109,
    description: 'Crispy nachos tossed in spicy and tangy peri-peri seasoning.',
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'nc3',
    name: 'Rich Melted Nachos',
    category: 'veg-nachos',
    price: 129,
    description: 'Nachos topped with rich melted cheese for a creamy bite.',
    tags: ['veg'],
  },
  {
    id: 'nc4',
    name: 'Mexican Veg Nachos',
    category: 'veg-nachos',
    price: 139,
    description: 'Nachos loaded with fresh veggies and Mexican flavors.',
    tags: ['veg'],
  },
  {
    id: 'nc5',
    name: 'Loaded Veg Nachos',
    category: 'veg-nachos',
    price: 149,
    description: 'Crunchy nachos topped with mayo and delicious sauces.',
    tags: ['veg'],
  },
  {
    id: 'nc6',
    name: 'Signature Nachos',
    category: 'veg-nachos',
    price: 159,
    description: 'Our special house nachos with unique toppings and secret sauce.',
    tags: ['veg', 'chef-pick'],
  },

  // 3. Mini Tarts (05 Pieces)
  {
    id: 'mt1',
    name: 'Classic Rich Melted Tarts',
    category: 'mini-tarts',
    price: 119,
    description: 'Crispy bites filled with rich melted cheese for the perfect cheesy snack.',
    tags: ['veg'],
    servingNote: '05 Pieces',
  },
  {
    id: 'mt2',
    name: 'Peri-Peri Tarts',
    category: 'mini-tarts',
    price: 129,
    description: 'Crunchy bites tossed in bold and spicy peri-peri seasoning.',
    tags: ['veg'],
    servingNote: '05 Pieces',
  },
  {
    id: 'mt3',
    name: 'Corn & Rich Melted Tarts',
    category: 'mini-tarts',
    price: 149,
    description: 'Sweet corn and creamy melted cheese packed inside crispy bites.',
    tags: ['veg'],
    servingNote: '05 Pieces',
  },
  {
    id: 'mt4',
    name: 'Paneer Tikka Tarts',
    category: 'mini-tarts',
    price: 159,
    description: 'Soft paneer tikka filling coated in crispy golden bites.',
    tags: ['veg', 'chef-pick'],
    servingNote: '05 Pieces',
  },
  {
    id: 'mt5',
    name: 'Signature Roots & Love Tarts',
    category: 'mini-tarts',
    price: 169,
    description: 'Our special tarts with house seasoning and signature sauces.',
    tags: ['veg', 'chef-pick'],
    servingNote: '05 Pieces',
  },

  // 4. Pookie Poppers (06 Pieces)
  {
    id: 'pp1',
    name: 'Classic Cheese Jalapeño Poppers',
    category: 'pookie-poppers',
    price: 99,
    description: 'Crispy golden poppers stuffed with creamy cheese and spicy jalapeños.',
    tags: ['veg'],
    servingNote: '06 Pieces',
  },
  {
    id: 'pp2',
    name: 'Peri-Peri Cheese Jalapeño Poppers',
    category: 'pookie-poppers',
    price: 119,
    description: 'Cheesy jalapeño poppers tossed in bold and spicy peri-peri seasoning.',
    tags: ['veg'],
    servingNote: '06 Pieces',
  },
  {
    id: 'pp3',
    name: 'Saucy Cheese Jalapeño Poppers',
    category: 'pookie-poppers',
    price: 129,
    description: 'Crunchy poppers loaded with melted cheese and drizzled with flavorful sauces.',
    tags: ['veg', 'chef-pick'],
    servingNote: '06 Pieces',
  },
  {
    id: 'pp4',
    name: 'Signature Roots & Love Cheese Jalapeño Poppers',
    category: 'pookie-poppers',
    price: 149,
    description: 'Our house special cheesy jalapeño poppers with signature Roots & Love seasoning.',
    tags: ['veg', 'chef-pick'],
    servingNote: '06 Pieces',
  },

  // 5. Maggi
  {
    id: 'mg1',
    name: 'Classic Maggi',
    category: 'maggi',
    price: 69,
    description: 'Hot and comforting Maggi noodles cooked classic style.',
    tags: ['vegan'],
  },
  {
    id: 'mg2',
    name: 'Double Masala Maggi',
    category: 'maggi',
    price: 79,
    description: 'Maggi noodles cooked with extra masala for a richer taste.',
    tags: ['vegan'],
  },
  {
    id: 'mg3',
    name: 'Peri-Peri Maggi',
    category: 'maggi',
    price: 89,
    description: 'Spicy Maggi tossed with bold and tangy peri-peri seasoning.',
    tags: ['vegan'],
  },
  {
    id: 'mg4',
    name: 'Masala Maggi',
    category: 'maggi',
    price: 99,
    description: 'Flavorful Maggi cooked with desi masala and fresh herbs.',
    tags: ['vegan', 'chef-pick'],
  },
  {
    id: 'mg5',
    name: 'Schezwan Maggi',
    category: 'maggi',
    price: 109,
    description: 'Indo-Chinese style Maggi tossed in spicy Schezwan sauce.',
    tags: ['vegan'],
  },
  {
    id: 'mg6',
    name: 'Rich Melted Maggi',
    category: 'maggi',
    price: 119,
    description: 'Creamy Maggi loaded with rich melted cheese.',
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'mg7',
    name: 'Cottage Cheese Maggi',
    category: 'maggi',
    price: 129,
    description: 'Maggi noodles topped with soft cottage cheese cubes.',
    tags: ['veg'],
  },
  {
    id: 'mg8',
    name: 'Signature Maggi',
    category: 'maggi',
    price: 149,
    description: 'Our special house-style Maggi with signature spices and flavors.',
    tags: ['veg', 'chef-pick'],
  },

  // 6. Momo
  {
    id: 'mo1',
    name: 'Veg Momo',
    category: 'momo',
    price: 89,
    description: 'Soft steamed dumplings filled with flavorful mixed vegetable stuffing.',
    tags: ['vegan'],
  },
  {
    id: 'mo2',
    name: 'Peri-Peri Momo',
    category: 'momo',
    price: 99,
    description: 'Veg momos tossed in bold and spicy peri-peri seasoning.',
    tags: ['vegan'],
  },
  {
    id: 'mo3',
    name: 'Tandoori Momo',
    category: 'momo',
    price: 109,
    description: 'Smoky tandoori-flavored momos with aromatic Indian spices.',
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'mo4',
    name: 'Paneer Momo',
    category: 'momo',
    price: 119,
    description: 'Momos stuffed with soft paneer and flavorful spices.',
    tags: ['veg'],
  },
  {
    id: 'mo5',
    name: 'Cheese Corn Momo',
    category: 'momo',
    price: 129,
    description: 'Momos filled with creamy melted cheese & corn for a rich bite.',
    tags: ['veg'],
  },
  {
    id: 'mo6',
    name: 'Tandoori-Makhani Sauce Momo',
    category: 'momo',
    price: 159,
    description: 'Momos tossed in spicy Tandoori Makhani sauce.',
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'mo7',
    name: 'Rich Melted Sauce Momo',
    category: 'momo',
    price: 169,
    description: 'Momos topped with creamy melted cheese sauce for a rich bite.',
    tags: ['veg'],
  },

  // 7. Garlic Barrel (03 Pieces)
  {
    id: 'gb1',
    name: 'Classic Garlic Barrel',
    category: 'garlic-barrel',
    price: 99,
    description: 'Crispy bites tossed in rich garlic butter and herbs.',
    tags: ['veg'],
    servingNote: '03 Pieces',
  },
  {
    id: 'gb2',
    name: 'Peri-Peri Garlic Barrel',
    category: 'garlic-barrel',
    price: 119,
    description: 'Garlic-flavored crispy bites dusted with bold peri-peri spice.',
    tags: ['veg'],
    servingNote: '03 Pieces',
  },
  {
    id: 'gb3',
    name: 'Fiery Chilli Rich Melted Barrel',
    category: 'garlic-barrel',
    price: 149,
    description: 'Garlic bites topped with fiery chilli for a spicy kick.',
    tags: ['veg', 'chef-pick'],
    servingNote: '03 Pieces',
  },
  {
    id: 'gb4',
    name: 'Signature House Barrel',
    category: 'garlic-barrel',
    price: 179,
    description: 'Our house-special barrel with signature seasoning and cheese.',
    tags: ['veg', 'chef-pick'],
    servingNote: '03 Pieces',
  },

  // 8. Wraps
  {
    id: 'wr1',
    name: 'Classic Wrap',
    category: 'wraps',
    price: 159,
    description: 'A soft tortilla wrap filled with fresh veggies and classic sauces.',
    tags: ['veg'],
  },
  {
    id: 'wr2',
    name: 'Peri-Peri Wrap',
    category: 'wraps',
    price: 189,
    description: 'A delicious wrap filled with crispy crunchy fillings and sauces.',
    tags: ['veg'],
  },
  {
    id: 'wr3',
    name: 'Mexican Wrap',
    category: 'wraps',
    price: 219,
    description: 'A zesty wrap with Mexican spices and fresh veggies.',
    tags: ['veg'],
  },
  {
    id: 'wr4',
    name: 'Crunchy Munchy Wrap',
    category: 'wraps',
    price: 229,
    description: 'Spicy peri-peri flavored wrap packed with veggies and sauces.',
    tags: ['veg'],
  },
  {
    id: 'wr5',
    name: 'Paneer Tikka Wrap',
    category: 'wraps',
    price: 249,
    description: 'Smoky paneer tikka wrapped with crunchy veggies and sauces.',
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'wr6',
    name: 'Signature Wrap',
    category: 'wraps',
    price: 279,
    description: 'Our house-special wrap with signature Roots & Love flavors.',
    tags: ['veg', 'chef-pick'],
  },

  // 9. Pan Pizza (8" inch)
  {
    id: 'pz1',
    name: 'Classic Margherita Pizza',
    category: 'pan-pizza',
    price: 159,
    description: 'A timeless classic with rich tomato sauce and perfectly melted cheese.',
    tags: ['veg'],
    servingNote: '8" Inch',
  },
  {
    id: 'pz2',
    name: 'Farm Fresh Veg Pizza',
    category: 'pan-pizza',
    price: 189,
    description: 'Loaded with fresh garden vegetables and creamy melted cheese.',
    tags: ['veg', 'chef-pick'],
    servingNote: '8" Inch',
  },
  {
    id: 'pz3',
    name: 'Mexican Veg Pizza',
    category: 'pan-pizza',
    price: 219,
    description: 'A zesty pizza topped with Mexican spices, veggies, and flavors.',
    tags: ['veg'],
    servingNote: '8" Inch',
  },
  {
    id: 'pz4',
    name: 'Peri-Peri Veg Pizza',
    category: 'pan-pizza',
    price: 229,
    description: 'Spicy peri-peri flavored pizza with veggies and melted cheese.',
    tags: ['veg'],
    servingNote: '8" Inch',
  },
  {
    id: 'pz5',
    name: 'Rich Melted Burst Pizza',
    category: 'pan-pizza',
    price: 249,
    description: 'A cheesy delight loaded with rich melted cheese in every bite.',
    tags: ['veg', 'chef-pick'],
    servingNote: '8" Inch',
  },
  {
    id: 'pz6',
    name: 'Tandoori Paneer Pizza',
    category: 'pan-pizza',
    price: 269,
    description: 'Smoky tandoori paneer topped with veggies and flavorful sauces.',
    tags: ['veg'],
    servingNote: '8" Inch',
  },
  {
    id: 'pz7',
    name: 'Signature Roots & Love Pizza',
    category: 'pan-pizza',
    price: 289,
    description: 'A fully loaded pizza with veggies, cheese, and delicious toppings.',
    tags: ['veg', 'chef-pick'],
    servingNote: '8" Inch',
  },

  // 10. Burger
  {
    id: 'bg1',
    name: 'Veggie Burger',
    category: 'burger',
    price: 149,
    description: 'A wholesome veg patty with fresh lettuce and creamy sauce.',
    tags: ['veg'],
  },
  {
    id: 'bg2',
    name: 'Peri-Peri Burger',
    category: 'burger',
    price: 169,
    description: 'Spicy peri-peri flavored patty with crunchy veggies in a soft bun.',
    tags: ['veg'],
  },
  {
    id: 'bg3',
    name: 'Mexican Veg Burger',
    category: 'burger',
    price: 179,
    description: 'A zesty veg patty loaded with Mexican spices and sauces.',
    tags: ['veg'],
  },
  {
    id: 'bg4',
    name: 'Double Rich Melted Burger',
    category: 'burger',
    price: 229,
    description: 'Double patty loaded with rich melted cheese.',
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'bg5',
    name: 'Tandoori Paneer Burger',
    category: 'burger',
    price: 239,
    description: 'Smoky tandoori paneer with veggies and flavorful sauces.',
    tags: ['veg'],
  },
  {
    id: 'bg6',
    name: 'Signature Roots & Love Chilli Rich Melted Burger',
    category: 'burger',
    price: 249,
    description: 'Our special burger with spicy chili flavor and rich melted cheese served along with fries.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Served with fries',
  },

  // 11. Ramyeon Bowls
  {
    id: 'rm1',
    name: 'Classic Ramyeon',
    category: 'ramyeon-bowls',
    price: 149,
    description: 'Indian style Korean dry noodles.',
    tags: ['vegan'],
  },
  {
    id: 'rm2',
    name: 'Fiery Chilli Ramyeon',
    category: 'ramyeon-bowls',
    price: 169,
    description: 'Indian, spicy, bold and dry noodles tossed in a hot chilli sauce for a fiery kick in every bite.',
    tags: ['vegan', 'chef-pick'],
  },
  {
    id: 'rm3',
    name: 'Super Spicy Ramyeon',
    category: 'ramyeon-bowls',
    price: 239,
    description: 'Fiery ramyeon noodles packed with bold spicy flavors.',
    tags: ['vegan'],
  },
  {
    id: 'rm4',
    name: 'Signature Ramyeon Bowl',
    category: 'ramyeon-bowls',
    price: 249,
    description: 'Our special house-style ramyeon with signature toppings and flavors, specially crafted for not-so-spicy people.',
    tags: ['veg', 'chef-pick'],
  },

  // 12. Pasta
  {
    id: 'ps1',
    name: 'Desi Videsi Pasta',
    category: 'pasta',
    price: 179,
    description: 'A fusion pasta with Indian spices and global flavors.',
    tags: ['veg'],
  },
  {
    id: 'ps2',
    name: 'Peri-Peri Pasta',
    category: 'pasta',
    price: 189,
    description: 'Spicy pasta tossed with bold peri-peri seasoning.',
    tags: ['veg'],
  },
  {
    id: 'ps3',
    name: 'Red Sauce Pasta',
    category: 'pasta',
    price: 199,
    description: 'Classic pasta tossed in rich and tangy tomato sauce.',
    tags: ['vegan'],
  },
  {
    id: 'ps4',
    name: 'Alfredo Pasta',
    category: 'pasta',
    price: 219,
    description: 'Creamy Alfredo pasta tossed in a rich, velvety cheese sauce with a perfect blend of butter, cream, and herbs.',
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'ps5',
    name: 'Signature Roots & Love Pasta',
    category: 'pasta',
    price: 249,
    description: 'Our house-special pink sauce pasta with signature Roots & Love flavors served along with garlic bread.',
    tags: ['veg', 'chef-pick'],
    servingNote: 'Served with garlic bread',
  },

  // 13. Beverages (All 4 sections on one single page)
  // Refreshments
  {
    id: 'rf1',
    name: 'Fresh Lime Water',
    category: 'beverages',
    group: 'Refreshments',
    price: 79,
    tags: ['vegan'],
  },
  {
    id: 'rf2',
    name: 'Lemon Iced Tea',
    category: 'beverages',
    group: 'Refreshments',
    price: 99,
    tags: ['vegan'],
  },
  {
    id: 'rf3',
    name: 'Peach Iced Tea',
    category: 'beverages',
    group: 'Refreshments',
    price: 99,
    tags: ['vegan', 'chef-pick'],
  },
  {
    id: 'rf4',
    name: 'Orange Iced Fusion',
    category: 'beverages',
    group: 'Refreshments',
    price: 99,
    tags: ['vegan'],
  },
  {
    id: 'rf5',
    name: 'Cucumber & Basil',
    category: 'beverages',
    group: 'Refreshments',
    price: 99,
    tags: ['vegan'],
  },

  // Mocktails
  {
    id: 'mk1',
    name: 'Virgin Mojito',
    category: 'beverages',
    group: 'Mocktails',
    price: 109,
    tags: ['vegan', 'chef-pick'],
  },
  {
    id: 'mk2',
    name: 'Green Apple Sparkler',
    category: 'beverages',
    group: 'Mocktails',
    price: 109,
    tags: ['vegan'],
  },
  {
    id: 'mk3',
    name: 'Blue Breeze',
    category: 'beverages',
    group: 'Mocktails',
    price: 109,
    tags: ['vegan'],
  },
  {
    id: 'mk4',
    name: 'Watermelon Fizz',
    category: 'beverages',
    group: 'Mocktails',
    price: 109,
    tags: ['vegan'],
  },
  {
    id: 'mk5',
    name: 'Spicy Guava',
    category: 'beverages',
    group: 'Mocktails',
    price: 109,
    tags: ['vegan', 'chef-pick'],
  },

  // Nourishments
  {
    id: 'nr1',
    name: 'Virgin Pina Colada',
    category: 'beverages',
    group: 'Nourishments',
    price: 139,
    tags: ['veg'],
  },
  {
    id: 'nr2',
    name: 'Oreo Crumble Shake',
    category: 'beverages',
    group: 'Nourishments',
    price: 149,
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'nr3',
    name: 'Nutella Hazelnut Dream',
    category: 'beverages',
    group: 'Nourishments',
    price: 159,
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'nr4',
    name: 'Biscoff Blast',
    category: 'beverages',
    group: 'Nourishments',
    price: 169,
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'nr5',
    name: 'Coconut Dream',
    category: 'beverages',
    group: 'Nourishments',
    price: 179,
    tags: ['veg'],
  },

  // Signature Creation
  {
    id: 'sc1',
    name: 'Classic Cold Coffee',
    category: 'beverages',
    group: 'Signature Creation',
    price: 119,
    tags: ['veg'],
  },
  {
    id: 'sc2',
    name: 'Hazelnut Cold Coffee',
    category: 'beverages',
    group: 'Signature Creation',
    price: 129,
    tags: ['veg', 'chef-pick'],
  },
  {
    id: 'sc3',
    name: 'Mocha Madness',
    category: 'beverages',
    group: 'Signature Creation',
    price: 139,
    tags: ['veg'],
  },
  {
    id: 'sc4',
    name: 'Vanilla Velvet',
    category: 'beverages',
    group: 'Signature Creation',
    price: 149,
    tags: ['veg'],
  },
  {
    id: 'sc5',
    name: 'Chocolate Therapy',
    category: 'beverages',
    group: 'Signature Creation',
    price: 159,
    tags: ['veg', 'chef-pick'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Double Rich Melted Burger',
    caption: 'Crispy stacked herb patties, melted cheddar, fresh pickles, and house garlic aioli beside seasoned fries.',
    location: 'Bestseller · Burgers',
    image: ASSETS.burger,
    imageAlt: 'Double-stacked gourmet crispy cheese burger with golden seasoned fries',
    menuCategory: 'burger',
    highlightPrice: 'From ₹149',
  },
  {
    id: 'g2',
    title: 'Farm Fresh Pan Pizza',
    caption: 'Blistered golden crust topped with bubbling mozzarella, cherry tomatoes, olives, peppers, and basil.',
    location: 'Bestseller · Pan Pizza',
    image: ASSETS.pizza,
    imageAlt: 'Artisan thin-crust pan pizza with fresh basil and cherry tomatoes',
    menuCategory: 'pan-pizza',
    highlightPrice: 'From ₹159',
  },
  {
    id: 'g3',
    title: 'Rich Melted Masala Maggi',
    caption: 'Steaming comfort bowl finished with melted cheddar, sweet corn, butter, fresh coriander, and warm spices.',
    location: 'Bestseller · Maggi',
    image: ASSETS.maggi,
    imageAlt: 'Steaming bowl of loaded cheesy masala Maggi noodles with corn and butter',
    menuCategory: 'maggi',
    highlightPrice: 'From ₹69',
  },
  {
    id: 'g4',
    title: 'Oreo Crumble, Nutella & Biscoff Shakes',
    caption: 'Indulgent thick shakes blended smooth with Oreo crumble, Nutella hazelnut, and Lotus Biscoff.',
    location: 'Bestseller · Beverages',
    image: ASSETS.milkshake,
    imageAlt: 'Tall glass jars of thick chocolate fudge and strawberry milkshakes',
    menuCategory: 'beverages',
    highlightPrice: 'From ₹79',
  },
  {
    id: 'g5',
    title: 'Paneer Tikka Wraps',
    caption: 'Golden toasted tortillas overflowing with spiced paneer, crunchy cabbage, lettuce, and cool mint sauce.',
    location: 'Bestseller · Wraps',
    image: ASSETS.wraps,
    imageAlt: 'Toasted tortilla wraps stuffed with grilled paneer tikka and mint dressing',
    menuCategory: 'wraps',
    highlightPrice: 'From ₹159',
  },
  {
    id: 'g6',
    title: 'Tandoori & Steamed Momos',
    caption: 'Hand-pleated dumplings kissed with toasted sesame and cilantro beside red garlic chutney and herb dip.',
    location: 'Bestseller · Momo',
    image: ASSETS.momos,
    imageAlt: 'Platter of steamed and pan-seared momos with red chili garlic chutney and mayo dip',
    menuCategory: 'momo',
    highlightPrice: 'From ₹89',
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Ananya Deshmukh',
    role: 'Morning Regular · Dahisar East',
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
    favoriteItem: 'Pistachio Rose Cardamom Cake',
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
    favoriteItem: 'Signature Roots & Love Pasta',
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
      'We gathered by the sunlit window for my birthday afternoon with milkshakes, pizza, and cake. The team was so warm and attentive, making every moment feel genuinely celebratory.',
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
    title: 'Double Cheese Burger, Fries & Cold Coffee',
    description: 'Double Rich Melted Burger, Classic Fries, and Classic Cold Coffee.',
    price: 369,
    originalPrice: 427,
    savingsText: 'Save ₹58',
    itemIds: ['bg4', 'fr1', 'sc1'],
  },
  {
    id: 'combo-2',
    tag: 'Made for Two',
    title: 'Pan Pizza & 2 Thick Shakes',
    description: 'Farm Fresh Veg Pan Pizza paired with Oreo Crumble Shake & Biscoff Blast.',
    price: 449,
    originalPrice: 507,
    savingsText: 'Save ₹58',
    itemIds: ['pz2', 'nr2', 'nr4'],
  },
  {
    id: 'combo-3',
    tag: 'Evening Trio',
    title: 'Maggi, Tandoori Momo & Wrap',
    description: 'Masala Maggi, smoky Tandoori Momo, and a toasted Paneer Tikka Wrap.',
    price: 399,
    originalPrice: 457,
    savingsText: 'Save ₹58',
    itemIds: ['mg4', 'mo3', 'wr5'],
  },
];

export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
