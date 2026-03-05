export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
}

export const SERVICES: Service[] = [
  {
    id: 'ultimate',
    name: 'Dealers Choice Ultimate',
    description: 'Ahh, the Dealers Choice Ultimate! This is what Dealers Choice is all about, Boss mode UNLOCKED! Personal Consultation, Super blendy precision taper or fade, Beard/mustache shape up, trim up, and or taper. Precision scissor work on top using Rose water. Hot towel treatment. signature steam razor line up, Straight razor all hair, facial, and neck lines. Black Mask. finish hair style using one of our high quality pomades & a mist of aftershave!',
    price: '100.00',
    duration: '1 hr'
  },
  {
    id: 'steam-shave',
    name: 'Signature Royal Steam Shave',
    description: 'The Steam straight razor shave is as close as it gets! Included in this package is a complete head and beard shave leaving your skin feel like silk! It is our signature shave where we apply our three-step shaving process using a hot towel w/ pre-shave treatment, we let that sit and let it work its magic, combined with the steam, allowing the hair to be loosened up and shave like butter.',
    price: '50.00',
    duration: '30 mins'
  },
  {
    id: 'haircut-beard',
    name: 'Custom Haircut w/ Beard',
    description: 'This is the package that put us on the map! Personal Consultation, super blendy precision taper or fade, beard/mustache shape up, trim up, and or taper. Precision scissor work on top and hot towel treatment. Signature steam razor line up, straight razor all hair, facial, and neck lines. Enhancements upon request.',
    price: '80.00',
    duration: '1 hr'
  },
  {
    id: 'kids',
    name: 'Kids Custom Haircut',
    description: 'AGES 0-7, Consultation with guardian, Precision taper or fade, straight razor line up (if possible), custom design (if requested at no extra charge), and to complete the look a hair style up top using one of our high quality pomades, and finished with a mist of aftershave!',
    price: '45.00',
    duration: '35 mins'
  },
  {
    id: 'custom',
    name: 'Custom Haircut',
    description: 'Personal Consultation, Super blendy precision taper or fade, Precision scissor work on top and hot towel treatment. Shampoo & conditioner, straight razor line up, included Enhancements upon request. Included Nose and Ear waxing available upon request.',
    price: '70.00',
    duration: '50 mins'
  },
  {
    id: 'line-up',
    name: 'Line Up w/ Straight Razor Finish',
    description: 'Hot Towel, Precision Line Up w/ Straight Razor Finish, and to finish a mist of aftershave!',
    price: '20.00',
    duration: '20 mins'
  },
  {
    id: 'classic',
    name: 'Classic Haircut',
    description: 'Personal consultation, classic haircut (starts with #2 guard!), shampoo and conditioner, straight razor line up, finished with a hair style using one of our high quality pomades & a mist of aftershave!',
    price: '55.00',
    duration: '40 mins'
  },
  {
    id: 'classic-beard',
    name: 'Classic Haircut w/ Beard',
    description: 'Personal consultation, classic haircut (starts with #2 guard!), precision scissor work on top, shampoo and conditioner, straight razor line up, cut beard, trim beard, or line up beard.',
    price: '65.00',
    duration: '50 mins'
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800&fm=webp',
  'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800&fm=webp',
  'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800&fm=webp',
  'https://images.unsplash.com/photo-1599351431247-f5793384798b?auto=format&fit=crop&q=80&w=800&fm=webp',
  'https://images.unsplash.com/photo-1512690196252-741d2fd3f305?auto=format&fit=crop&q=80&w=800&fm=webp',
  'https://images.unsplash.com/photo-1622286332618-f2803b186711?auto=format&fit=crop&q=80&w=800&fm=webp',
];

export const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1593702295094-272a67d9963c?auto=format&fit=crop&q=80&w=1920&fm=webp',
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1920&fm=webp',
  'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=1920&fm=webp',
];

export const BOOKING_URL = 'https://dealers-choice-barbershop.square.site/';
export const WHATSAPP_URL = 'https://wa.me/12068593746';
export const LOGO_URL = 'https://i.ibb.co/qKGZ2ZW/logo.webp'; // Placeholder logo
