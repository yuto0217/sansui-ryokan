import type { Content } from './types'

export const en: Content = {
  meta: {
    title: 'Sansui Inn | A Hot Spring Ryokan in the Mountains (Sample Site)',
    description:
      'A sample website for “Sansui Inn,” a hot spring ryokan in the mountains. The inn, photos and prices are fictional; this site is a design example by Site Create.',
  },
  demo: {
    notice: 'This is a sample website made by Site Create. The inn, photos and prices are all fictional.',
    link: 'Visit Site Create',
  },
  innName: 'Sansui Inn',
  nav: { about: 'About', rooms: 'Rooms', onsen: 'Hot Spring', cuisine: 'Dining', access: 'Access', reserve: 'Book' },
  ui: { menu: 'Menu', language: 'Language', menuOpen: 'Open menu', menuClose: 'Close menu', skip: 'Skip to content' },
  hero: {
    title: ['A quiet stay', 'in the mountains.'],
    lead: 'Open-air baths fed straight from the hot spring and seasonal kaiseki cuisine. Relax at our small inn of just eight rooms.',
    primary: 'Check availability',
    secondary: 'See our rooms',
  },
  about: {
    heading: 'Embraced by a mountain stream and the four seasons',
    lead: 'Sansui Inn is a small hot spring ryokan with eight rooms, set beside a mountain stream. Fresh greenery in spring, cool river breezes in summer, autumn leaves and snowy baths in winter — we welcome you with seasonal scenery and attentive hospitality.',
    points: [
      { value: '8 rooms', label: 'Personal care of a small inn' },
      { value: 'Natural spring', label: 'Open-air and indoor baths' },
      { value: 'Local food', label: 'Seasonal kaiseki dinner' },
    ],
  },
  rooms: {
    heading: 'Rooms',
    lead: 'Every room looks out over the mountains and the stream.',
    sizeLabel: 'Size',
    capacityLabel: 'Guests',
    items: [
      {
        name: 'Japanese-style room, mountain view',
        size: '10 tatami mats + sitting area',
        capacity: '2–4 guests',
        features: ['Panoramic mountain views', 'Wi-Fi and air conditioning'],
        price: 'From ¥18,000 per person',
      },
      {
        name: 'Japanese-Western room with private open-air bath',
        size: '8 tatami mats + twin beds',
        capacity: '2–3 guests',
        features: ['Your own open-air bath', 'Comfortable beds'],
        price: 'From ¥32,000 per person',
      },
    ],
  },
  onsen: {
    heading: 'Hot Spring',
    lead: 'Water from our own spring flows into the baths without added water or reheating. Take your time and enjoy the seasonal views as you soak.',
    facts: [
      { label: 'Spring type', value: 'Simple spring (gentle on the skin)' },
      { label: 'Bath hours', value: '15:00–24:00 / 6:00–9:30' },
      { label: 'Private bath', value: '45 minutes, reservation required (free)' },
    ],
  },
  cuisine: {
    heading: 'Dining',
    lead: 'Our kaiseki dinner uses local ingredients from the mountains and rivers, with a menu that changes with the seasons.',
    items: [
      { label: 'Dinner', value: 'From 18:00 / private dining room' },
      { label: 'Breakfast', value: '7:30–9:00 / Japanese breakfast' },
      { label: 'Allergies', value: 'Please tell us when you book. We will do our best to accommodate you.' },
    ],
  },
  plans: {
    heading: 'Plans',
    note: 'Sample prices per person, with dinner and breakfast, based on two guests per room (tax included).',
    perPerson: 'per person',
    items: [
      { name: 'Standard', desc: 'Mountain-view room with seasonal kaiseki', price: 'From ¥18,000' },
      { name: 'Anniversary', desc: 'With a cake and local sake', price: 'From ¥24,000' },
      { name: 'Private open-air bath', desc: 'Relax in your own outdoor bath', price: 'From ¥32,000' },
    ],
  },
  guide: {
    heading: 'Information',
    items: [
      { label: 'Check-in', value: '15:00–18:00' },
      { label: 'Check-out', value: 'By 10:00' },
      { label: 'Payment', value: 'Cash, credit cards, QR code payments' },
      { label: 'Shuttle', value: 'Free pick-up from the nearest station (reservation required)' },
    ],
  },
  access: {
    heading: 'Access',
    address: '1-2-3 Sansui Onsen, Japan (fictional address)',
    routes: [
      { label: 'By car', value: 'About 30 minutes from the nearest interchange (free parking for 10 cars)' },
      { label: 'By train', value: 'About 10 minutes by our shuttle from Sansui Onsen Station' },
    ],
    map: 'Map (sample)',
  },
  reserve: {
    heading: 'Reservations & Inquiries',
    lead: 'To check availability or make a reservation, please call us or book online.',
    phoneLabel: 'Phone',
    phone: '+81-00-000-0000',
    hours: 'Open 9:00–20:00 (Japan time)',
    online: 'Check availability online',
    onlineNote: 'This is a sample site, so the phone number and button do not work.',
  },
  footer: { credit: 'Designed by Site Create (sample site)' },
}
