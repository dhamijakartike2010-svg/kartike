import { Country, State, City, Venue } from './types';

export const COUNTRIES: Country[] = [
  { id: 'c-th', continent: 'Asia', name: 'Thailand', image: 'https://images.unsplash.com/photo-1528181304800-2f140819ad1c?q=80&w=2070&auto=format&fit=crop', description: 'Emerald waters and vibrant street life.' },
  { id: 'c-uae', continent: 'Asia', name: 'UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop', description: 'Architectural peaks in the desert sand.' },
  { id: 'c-jp', continent: 'Asia', name: 'Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop', description: 'A harmony of ancient ritual and neon future.' },
  { id: 'c-id', continent: 'Asia', name: 'Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2070&auto=format&fit=crop', description: 'Spiritual landscapes and coastal bliss.' },
  { id: 'c-mv', continent: 'Asia', name: 'Maldives', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2070&auto=format&fit=crop', description: 'Infinite blues and coral sanctuaries.' },
  
  { id: 'c-fr', continent: 'Europe', name: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop', description: 'Culture, culinary arts, and timeless romance.' },
  { id: 'c-it', continent: 'Europe', name: 'Italy', image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=2066&auto=format&fit=crop', description: 'Sun-drenched coasts and Renaissance heights.' },
  { id: 'c-uk', continent: 'Europe', name: 'United Kingdom', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop', description: 'Royal heritage and cosmopolitan energy.' },
  
  { id: 'c-ma', continent: 'Africa', name: 'Morocco', image: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=2067&auto=format&fit=crop', description: 'Intricate souks and Atlas panoramas.' },
  { id: 'c-in', continent: 'Asia', name: 'India', image: 'https://images.unsplash.com/photo-1524492707947-2f85a64568d4?q=80&w=2070&auto=format&fit=crop', description: 'A vibrant tapestry of spiritual heritage and royal history.' },
];

export const STATES: State[] = [
  { id: 's-rj', countryId: 'c-in', name: 'Rajasthan', image: 'https://images.unsplash.com/photo-1599661046289-e31887846eac?q=80&w=1974&auto=format&fit=crop' },
  { id: 's-up', countryId: 'c-in', name: 'Uttar Pradesh', image: 'https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=2070&auto=format&fit=crop' },
  { id: 's-kl', countryId: 'c-in', name: 'Kerala', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2070&auto=format&fit=crop' },
  { id: 's-ldk', countryId: 'c-in', name: 'Ladakh', image: 'https://images.unsplash.com/photo-1581791538302-03537b9c97bf?q=80&w=2070&auto=format&fit=crop' },
  { id: 's-mh', countryId: 'c-in', name: 'Maharashtra', image: 'https://images.unsplash.com/photo-1570160897040-30430ae22112?q=80&w=2070&auto=format&fit=crop' },
  { id: 's-goa', countryId: 'c-in', name: 'Goa', image: 'https://images.unsplash.com/photo-1512783569644-77ef2b793130?q=80&w=2070&auto=format&fit=crop' },
  { id: 's-wb', countryId: 'c-in', name: 'West Bengal', image: 'https://images.unsplash.com/photo-1558431382-27e39cb14bc8?q=80&w=1974&auto=format&fit=crop' },
  { id: 's-bkk', countryId: 'c-th', name: 'Bangkok', image: 'https://images.unsplash.com/photo-1504218053633-f39459cf2750?q=80&w=1974&auto=format&fit=crop' },
  { id: 's-dxb', countryId: 'c-uae', name: 'Dubai', image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1974&auto=format&fit=crop' },
  { id: 's-tyo', countryId: 'c-jp', name: 'Tokyo', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=2088&auto=format&fit=crop' },
  { id: 's-bali', countryId: 'c-id', name: 'Bali', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2070&auto=format&fit=crop' },
  { id: 's-london', countryId: 'c-uk', name: 'London', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop' },
  { id: 's-paris', countryId: 'c-fr', name: 'Paris', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop' },
  { id: 's-como', countryId: 'c-it', name: 'Lake Como', image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop' },
  { id: 's-mrk', countryId: 'c-ma', name: 'Marrakech', image: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=2067&auto=format&fit=crop' },
  { id: 's-mald', countryId: 'c-mv', name: 'North Atoll', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2070&auto=format&fit=crop' },
];

export const CITIES: City[] = [
  { id: 'ct-bkk-c', stateId: 's-bkk', name: 'Bangkok City', image: 'https://images.unsplash.com/photo-1504218053633-f39459cf2750?q=80&w=1974&auto=format&fit=crop' },
  { id: 'ct-dxb-c', stateId: 's-dxb', name: 'Dubai City', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop' },
  { id: 'ct-tyo-c', stateId: 's-tyo', name: 'Tokyo City', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=2088&auto=format&fit=crop' },
  { id: 'ct-bali-c', stateId: 's-bali', name: 'Seminyak', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2070&auto=format&fit=crop' },
  { id: 'ct-ldn-c', stateId: 's-london', name: 'Mayfair', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop' },
  { id: 'ct-par-c', stateId: 's-paris', name: 'Paris City', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop' },
  { id: 'ct-como-c', stateId: 's-como', name: 'Moltrasio', image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop' },
  { id: 'ct-mrk-c', stateId: 's-mrk', name: 'Medina', image: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=2067&auto=format&fit=crop' },
  { id: 'ct-mald-c', stateId: 's-mald', name: 'Kunfunadhoo', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2070&auto=format&fit=crop' },
  // India Cities
  { id: 'ct-jpr', stateId: 's-rj', name: 'Jaipur', image: 'https://images.unsplash.com/photo-1599661046289-e31887846eac?q=80&w=1974&auto=format&fit=crop' },
  { id: 'ct-udr', stateId: 's-rj', name: 'Udaipur', image: 'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?q=80&w=1974&auto=format&fit=crop' },
  { id: 'ct-jdr', stateId: 's-rj', name: 'Jodhpur', image: 'https://images.unsplash.com/photo-1563297059-424075191de8?q=80&w=2070&auto=format&fit=crop' },
  { id: 'ct-agr', stateId: 's-up', name: 'Agra', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=2071&auto=format&fit=crop' },
  { id: 'ct-vns', stateId: 's-up', name: 'Varanasi', image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?q=80&w=2076&auto=format&fit=crop' },
  { id: 'ct-leh', stateId: 's-ldk', name: 'Leh', image: 'https://images.unsplash.com/photo-1581791538302-03537b9c97bf?q=80&w=2070&auto=format&fit=crop' },
  { id: 'ct-mun', stateId: 's-kl', name: 'Munnar', image: 'https://images.unsplash.com/photo-1502219670266-2a1c98e01d78?q=80&w=1974&auto=format&fit=crop' },
  { id: 'ct-bom', stateId: 's-mh', name: 'Mumbai', image: 'https://images.unsplash.com/photo-1570160897040-30430ae22112?q=80&w=2070&auto=format&fit=crop' },
  { id: 'ct-goa-n', stateId: 's-goa', name: 'North Goa', image: 'https://images.unsplash.com/photo-1512783569644-77ef2b793130?q=80&w=2070&auto=format&fit=crop' },
  { id: 'ct-kol', stateId: 's-wb', name: 'Kolkata', image: 'https://images.unsplash.com/photo-1558431382-27e39cb14bc8?q=80&w=1974&auto=format&fit=crop' },
];

export const VENUES: Venue[] = [
  // --- India ---
  {
    id: 'in-v1', cityId: 'ct-agr', name: 'The Oberoi Amarvilas', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=2071&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=800',
      'https://images.unsplash.com/photo-1524492707947-2f85a64568d4?auto=format&fit=crop&w=800'
    ],
    rating: 5.0, priceLevel: 4, price: '$600', description: 'Every room offers an uninterrupted view of the Taj Mahal.',
    lat: 27.1683, lng: 78.0441,
    moods: ['Romantic', 'Heritage', 'Ultra-Luxury']
  },
  {
    id: 'in-v2', cityId: 'ct-jpr', name: 'Rambagh Palace', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1599661046289-e31887846eac?q=80&w=1974&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$850', description: 'A former royal residence, widely considered the jewel of Rajasthan.',
    moods: ['Royal', 'Stately', 'Opulent']
  },
  {
    id: 'in-v3', cityId: 'ct-udr', name: 'Taj Lake Palace', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?q=80&w=1974&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$700', description: 'An ethereal white marble fantasy floating on Lake Pichola.',
    moods: ['Ethereal', 'Escape', 'Serene']
  },
  {
    id: 'in-s1', cityId: 'ct-agr', name: 'Taj Mahal', category: 'Sight',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=2070&auto=format&fit=crop',
    rating: 5.0, priceLevel: 2, price: '$15', description: 'The ultimate symbol of love and a UNESCO World Heritage site.',
    lat: 27.1751, lng: 78.0421, moods: ['Iconic', 'Spiritual', 'Breathtaking']
  },
  {
    id: 'in-s2', cityId: 'ct-jpr', name: 'Amer Fort', category: 'Sight',
    image: 'https://images.unsplash.com/photo-1599661046289-e31887846eac?q=80&w=1974&auto=format&fit=crop',
    rating: 4.8, priceLevel: 1, price: '$10', description: 'A majestic fort reflecting Rajput architectural brilliance.',
    lat: 26.9855, lng: 75.8513, moods: ['Historic', 'Majestic', 'Exploration']
  },
  {
    id: 'in-s3', cityId: 'ct-udr', name: 'City Palace', category: 'Sight',
    image: 'https://images.unsplash.com/photo-1563297059-424075191de8?q=80&w=2070&auto=format&fit=crop',
    rating: 4.9, priceLevel: 1, price: '$12', description: 'A sprawling complex of palaces offering panoramic lake views.',
    lat: 24.5764, lng: 73.6835, moods: ['Palatial', 'Lakeside', 'Vibrant']
  },
  // --- Bangkok ---
  {
    id: 'th-v1', cityId: 'ct-bkk-c', name: 'Four Seasons at Chao Phraya', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1566031753335-961019cedd5e?q=80&w=2070&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$750', description: 'A modern urban sanctuary overlooking the river of kings.',
    lat: 13.7121, lng: 100.5126,
    gallery: [
      'https://images.unsplash.com/photo-1566031753335-961019cedd5e?auto=format&fit=crop&w=800',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800',
      'https://images.unsplash.com/photo-1571896349842-33cf62040d7c?auto=format&fit=crop&w=800'
    ]
  },
  {
    id: 'th-v2', cityId: 'ct-bkk-c', name: 'Capella Bangkok', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2050&auto=format&fit=crop',
    rating: 4.9, priceLevel: 4, price: '$820', description: 'Unforgettable intimacy and riverfront ultra-luxury.'
  },
  {
    id: 'th-v3', cityId: 'ct-bkk-c', name: 'Mandarin Oriental Bangkok', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$780', description: 'The legendary grand dame of Asian hospitality.'
  },

  // --- Dubai ---
  {
    id: 'uae-v1', cityId: 'ct-dxb-c', name: 'Atlantis The Royal', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1578894211110-3882884a44b8?q=80&w=1974&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$1,800', description: 'Defining a new tier of ultra-luxury architecture.',
    lat: 25.1388, lng: 55.1272,
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800',
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800',
      'https://images.unsplash.com/photo-1544161513-0179fe746fd5?auto=format&fit=crop&w=800',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800'
    ]
  },
  {
    id: 'uae-v2', cityId: 'ct-dxb-c', name: 'The Lana', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
    rating: 4.8, priceLevel: 4, price: '$950', description: 'Dorchester Collection\'s first Middle Eastern jewel.'
  },
  {
    id: 'uae-v3', cityId: 'ct-dxb-c', name: 'Jumeirah Marsa Al Arab', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1974&auto=format&fit=crop',
    rating: 4.9, priceLevel: 4, price: '$1,500', description: 'The final piece of the oceanic trilogy on Jumeirah Beach.'
  },

  // --- Tokyo ---
  {
    id: 'jp-v1', cityId: 'ct-tyo-c', name: 'Aman Tokyo', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=2070&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$1,400', description: 'An urban sanctuary in the Otemachi Tower.',
    lat: 35.6853, lng: 139.7656
  },
  {
    id: 'jp-v2', cityId: 'ct-tyo-c', name: 'Bulgari Tokyo', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop',
    rating: 4.9, priceLevel: 4, price: '$1,600', description: 'Italian craftsmanship meets Japanese precision.'
  },
  {
    id: 'jp-v3', cityId: 'ct-tyo-c', name: 'Janu Tokyo', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=2088&auto=format&fit=crop',
    rating: 4.8, priceLevel: 4, price: '$1,100', description: 'A spirited new hotel brand from Aman, focusing on social connection.'
  },

  // --- London ---
  {
    id: 'uk-v1', cityId: 'ct-ldn-c', name: 'Claridge\'s', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$900', description: 'The art deco jewel of Mayfair.'
  },
  {
    id: 'uk-v2', cityId: 'ct-ldn-c', name: 'The Connaught', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1541976590-71394168159d?q=80&w=2070&auto=format&fit=crop',
    rating: 4.9, priceLevel: 4, price: '$950', description: 'A seamless blend of tradition and modern luxury.'
  },
  {
    id: 'uk-v3', cityId: 'ct-ldn-c', name: 'Raffles London at The OWO', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$1,200', description: 'A grand transformation of the Old War Office into a luxury sanctuary.'
  },

  // --- Paris ---
  {
    id: 'fr-v1', cityId: 'ct-par-c', name: 'Le Bristol Paris', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$1,500', description: 'Classic Parisian elegance in the heart of the capital.',
    lat: 48.8715, lng: 2.3149
  },
  {
    id: 'fr-v2', cityId: 'ct-par-c', name: 'Cheval Blanc Paris', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop',
    rating: 4.9, priceLevel: 4, price: '$1,850', description: 'LVMH\'s visionary sanctuary overlooking the Seine.'
  },
  {
    id: 'fr-v3', cityId: 'ct-par-c', name: 'Hôtel de Crillon', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$1,700', description: 'A Rosewood Hotel and landmark of French art de vivre.'
  },

  // --- Bali ---
  {
    id: 'id-v1', cityId: 'ct-bali-c', name: 'Desa Potato Head', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2070&auto=format&fit=crop',
    rating: 4.8, priceLevel: 3, price: '$450', description: 'A creative village and sustainable sanctuary.',
    sustainabilityScore: 10,
    moods: ['Creative', 'Soulful', 'Vibrant']
  },

  // --- Maldives ---
  {
    id: 'mv-v1', cityId: 'ct-mald-c', name: 'Soneva Fushi', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2070&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$2,500', description: 'Intelligent luxury and barefoot elegance.'
  },

  // --- Italy ---
  {
    id: 'it-v1', cityId: 'ct-como-c', name: 'Passalacqua', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$1,300', description: 'The best hotel in the world, on the edge of Como.',
    sustainabilityScore: 9,
    gallery: [
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800',
      'https://images.unsplash.com/photo-1520106212299-d99c443e4568?auto=format&fit=crop&w=800',
      'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=800'
    ]
  },

  // --- Morocco ---
  {
    id: 'ma-v1', cityId: 'ct-mrk-c', name: 'Royal Mansour', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=2067&auto=format&fit=crop',
    rating: 5.0, priceLevel: 4, price: '$1,600', description: 'An architectural masterpiece by the King of Morocco.',
    lat: 31.6267, lng: -8.0016
  },
  {
    id: 'ma-v2', cityId: 'ct-mrk-c', name: 'La Mamounia', category: 'Hotel',
    image: 'https://images.unsplash.com/photo-1596422846543-7ec461019672?q=80&w=2070&auto=format&fit=crop',
    rating: 4.9, priceLevel: 4, price: '$900', description: 'A legendary palace of oriental enchantment.'
  }
];
