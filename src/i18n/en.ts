import type { Content } from './types'

/** English. The inn, places, people and history are all fictional */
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
  nav: {
    home: 'Home',
    about: 'About',
    rooms: 'Rooms',
    onsen: 'Hot Spring',
    cuisine: 'Dining',
    facilities: 'Facilities',
    plans: 'Plans',
    access: 'Access',
    sightseeing: 'Sightseeing',
    guide: 'Information',
    news: 'News',
  },
  pages: {
    about: {
      title: 'About the Inn',
      lead: 'For more than seventy years by the mountain stream — an inn where you can feel the seasons through the mountains, the baths and the food.',
    },
    rooms: { title: 'Rooms', lead: 'Eight rooms, each with a view of the mountains and the stream.' },
    onsen: {
      title: 'Hot Spring',
      lead: 'Water from our own spring flows into the baths without added water or reheating.',
    },
    cuisine: { title: 'Dining', lead: 'Seasonal menus made with food from the local mountains and rivers.' },
    facilities: {
      title: 'Facilities & Activities',
      lead: 'From a quiet moment in the lounge to countryside experiences.',
    },
    plans: { title: 'Plans', lead: 'Choose the plan that suits your stay and book directly from here.' },
    access: { title: 'Access', lead: 'By car or by train. We offer a free shuttle from the nearest station.' },
    sightseeing: {
      title: 'Sightseeing',
      lead: 'Valley walks, the morning market and more ways to enjoy Sansui Onsen.',
    },
    guide: { title: 'Information & FAQ', lead: 'Check-in times, cancellations, children, pets and more.' },
    news: { title: 'News', lead: 'Seasonal updates and events from the inn.' },
  },
  ui: {
    menu: 'Menu',
    language: 'Language',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
    allPages: 'All pages',
  },
  search: {
    title: 'Check availability',
    checkIn: 'Check-in',
    nights: 'Nights',
    guests: 'Guests',
    nightsUnit: '{n} night(s)',
    guestsUnit: '{n} guest(s)',
    submit: 'Search',
  },
  home: {
    title: ['A quiet stay', 'in the mountains.'],
    lead: 'Open-air baths fed straight from the hot spring and seasonal kaiseki cuisine. Relax at our small inn of just eight rooms.',
    introHeading: 'Embraced by a mountain stream and the four seasons',
    introLead:
      'Sansui Inn is a small hot spring ryokan with eight rooms, set beside a mountain stream. Fresh greenery in spring, cool river breezes in summer, autumn leaves and snowy baths in winter — we welcome you with seasonal scenery and attentive hospitality.',
    points: [
      { value: '8 rooms', label: 'Personal care of a small inn' },
      { value: 'Natural spring', label: 'Open-air, indoor and private baths' },
      { value: 'Local food', label: 'Seasonal kaiseki dinner' },
    ],
    cards: {
      about: 'Our story, our values and this land',
      rooms: 'Japanese-style rooms and rooms with a private bath',
      onsen: 'Large bath, private bath and in-room baths',
      cuisine: 'Seasonal kaiseki and a freshly cooked breakfast',
      facilities: 'Lounge, shop and countryside experiences',
      sightseeing: 'Valley walks, the morning market and model routes',
    },
  },
  about: {
    concept: {
      heading: 'Savoring the seasons through mountains, baths and food',
      body: [
        '“Sansui” means the fresh green of the mountains after the rain. Our name carries the wish that our guests can feel the mountain air just as it is.',
        'We keep the inn to just eight rooms so that we can welcome each guest personally. We have no flashy facilities, but we never compromise on our baths, our food and our views.',
      ],
    },
    history: {
      heading: 'Our history',
      items: [
        { year: '1952', text: 'The founder strikes a hot spring by the stream and opens a bathhouse inn' },
        { year: '1988', text: 'The main building is rebuilt, with an open-air bath overlooking the stream' },
        { year: '2015', text: 'Rooms are renovated into eight, including new rooms with private baths' },
        { year: '2024', text: 'A private bath and a lounge are added, along with guides for international guests' },
      ],
    },
    local: {
      heading: 'The land of Sansui Onsen',
      lead: 'This small hot spring village in the mountains still keeps its traditional way of life and seasonal pleasures.',
      items: [
        {
          title: 'The clear Suisen River',
          text: 'The river right in front of the inn is known for sweetfish in summer and autumn leaves in fall.',
        },
        {
          title: 'Steamy morning market',
          text: 'On weekend mornings, local farmers line the street with vegetables and mountain greens.',
        },
        { title: 'Starry nights', text: 'With few city lights, you may see the Milky Way on clear nights.' },
      ],
    },
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Guests', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per person',
    items: [
      {
        type: 'mountain',
        name: 'Japanese-style room, mountain view',
        text: 'A calm tatami room with mountains filling the window. Relax in the window-side chairs and listen to the river.',
        size: '10 tatami mats + sitting area (about 28㎡)',
        beds: 'Futon (laid out by our staff)',
        capacity: '2–4 guests',
        view: 'Mountains and stream',
        facilities: ['Air conditioning', 'Wi-Fi', 'TV', 'Refrigerator', 'Washbasin and toilet (no shower)'],
      },
      {
        type: 'onsen',
        name: 'Japanese-Western room with private open-air bath',
        text: 'Our most popular room, with its own open-air bath fed by the hot spring. Sleep comfortably in Western-style beds.',
        size: '8 tatami mats + twin beds (about 45㎡)',
        beds: '2 single beds (plus a futon for a third guest)',
        capacity: '2–3 guests',
        view: 'Stream and autumn forest',
        facilities: [
          'Private open-air bath',
          'Air conditioning',
          'Wi-Fi',
          'TV',
          'Refrigerator',
          'Separate bath and toilet',
        ],
      },
    ],
    amenities: {
      heading: 'Amenities (all rooms)',
      items: [
        'Yukata and haori jacket',
        'Bath and face towels',
        'Toothbrush',
        'Shampoo and body soap',
        'Hair dryer',
        'Tea and local sweets',
      ],
    },
  },
  onsen: {
    baths: [
      {
        name: 'Large bath “Tani-no-yu”',
        text: 'An indoor bath and an open-air bath facing the stream. Men’s and women’s sides switch between night and morning.',
        hours: '15:00–24:00 / 6:00–9:30',
      },
      {
        name: 'Private bath “Tsukimi-no-yu”',
        text: 'Families and couples can enjoy the hot spring privately.',
        hours: '15:00–22:00 (45 minutes, reservation required, free)',
      },
      {
        name: 'In-room open-air bath',
        text: 'Guests in the rooms with a private bath can soak in the hot spring at any time.',
        hours: '24 hours',
      },
    ],
    spring: {
      heading: 'Spring water',
      items: [
        { label: 'Type', value: 'Simple spring (weakly alkaline, hypotonic)' },
        { label: 'Temperature at source', value: 'About 42°C' },
        { label: 'Benefits', value: 'Nerve and muscle pain, poor circulation, fatigue and more' },
      ],
    },
    rules: {
      heading: 'Bathing etiquette',
      items: [
        'Rinse your body before getting into the bath',
        'Please do not put towels in the bath water',
        'Swimsuits are not allowed (except in the private and in-room baths)',
        'Guests with tattoos are welcome to use the private and in-room baths',
        'Please avoid bathing after drinking alcohol',
      ],
    },
  },
  cuisine: {
    meals: [
      {
        name: 'Dinner',
        style: 'Kaiseki course in a private dining room',
        time: '17:30 or 18:30 (please choose on arrival)',
        text: 'About ten small dishes featuring the best of the season: local mountain greens, river fish, wagyu beef and more.',
      },
      {
        name: 'Breakfast',
        style: 'Japanese breakfast in a private dining room',
        time: '7:30–9:00 (at a time you like)',
        text: 'Rice cooked in an earthenware pot, miso soup with our homemade miso, dried river fish and more.',
      },
    ],
    menu: {
      heading: 'Sample winter menu',
      note: 'Dishes may change depending on what is in season.',
      items: [
        'Appetizer: yuzu tofu',
        'Sashimi: char and local konjac sashimi',
        'Grilled: salt-grilled sweetfish',
        'Fried: mountain greens tempura',
        'Hot pot: wagyu and winter vegetables on a ceramic grill',
        'Rice: rice cooked with mountain greens',
        'Dessert: homemade chestnut ice cream',
      ],
    },
    allergy: {
      heading: 'Allergies and dietary needs',
      text: 'Please tell us about food allergies or vegetarian, halal or other requests when you book. We will do our best to accommodate you (in the case of severe allergies, we may have to decline after discussing with you).',
    },
  },
  facilities: {
    items: [
      {
        name: 'Lounge “Midori”',
        hours: '7:00–23:00',
        text: 'Enjoy free coffee and tea while looking out over the stream. Local sake is available in the evening (charged).',
      },
      {
        name: 'Shop',
        hours: '8:00–21:00',
        text: 'Local sweets, sake, our original tenugui towels and other souvenirs.',
      },
      {
        name: 'Foot bath',
        hours: 'All day',
        text: 'The foot bath by the entrance is perfect on arrival or after a walk.',
      },
      {
        name: 'Library corner',
        hours: 'All day',
        text: 'Books about mountains and stars, and picture books. Feel free to take them to your room.',
      },
    ],
    activities: {
      heading: 'Experiences & activities',
      items: [
        {
          name: 'Morning valley walk',
          text: 'A 30-minute walk with our staff along the trail around the inn.',
          note: 'Every morning from 7:00, free',
        },
        {
          name: 'Soba-making',
          text: 'Learn to make soba noodles from a local soba master, and eat them right away.',
          note: 'Reservation required, ¥3,000 per person',
        },
        {
          name: 'Stargazing',
          text: 'Look at the stars through a telescope on clear nights. The air is especially clear in winter.',
          note: 'Clear nights from 20:30, free',
        },
      ],
    },
  },
  plans: {
    note: 'Sample prices per person, with dinner and breakfast, based on two guests per room (tax included).',
    perPerson: 'per person',
    empty: 'No plans are available at the moment.',
    book: 'Book this plan',
  },
  access: {
    address: '1-2-3 Sansui Onsen, Japan (fictional address)',
    map: 'Map (sample)',
    routes: [
      { label: 'By car', value: 'About 30 minutes from the nearest interchange. Snow tires are required in winter.' },
      {
        label: 'By train',
        value:
          'Change trains and get off at Sansui Onsen Station (about 50 minutes). About 10 minutes from the station by our shuttle.',
      },
      {
        label: 'By air',
        value: 'About 1 hour 30 minutes by car from the nearest airport, or take the airport bus to the station.',
      },
    ],
    parking: { heading: 'Parking', text: 'Free parking in front of the inn (10 cars, no reservation needed).' },
    shuttle: {
      heading: 'Shuttle',
      text: 'Free pick-up from Sansui Onsen Station (14:00–18:00). Please tell us your arrival time when you book.',
    },
  },
  sightseeing: {
    spots: [
      {
        name: 'Suisen River valley trail',
        distance: 'Right outside the inn',
        text: 'A 2 km trail along the river that turns into a tunnel of red leaves in autumn.',
      },
      {
        name: 'Suigataki Falls',
        distance: '10 minutes by car',
        text: 'A 30-meter waterfall you can see up close from the end of the trail.',
      },
      {
        name: 'Sansui Onsen morning market',
        distance: '10 minutes on foot',
        text: 'Weekends 6:00–9:00. Vegetables, mountain greens, pickles and more.',
      },
      {
        name: 'Mt. Tengu observatory',
        distance: '25 minutes by car',
        text: 'On clear days, you may see a sea of clouds beyond the mountains.',
      },
    ],
    course: {
      heading: 'Model route (2 days, 1 night)',
      lead: 'Two relaxing days with the inn as your base.',
      steps: [
        {
          time: 'Day 1, 14:00',
          title: 'Arrive at Sansui Onsen Station',
          text: 'Take our shuttle to the inn and relax in the foot bath',
        },
        {
          time: 'Day 1, 15:30',
          title: 'Walk the Suisen River valley',
          text: 'Follow the trail from the inn to Suigataki Falls',
        },
        {
          time: 'Day 1, 18:30',
          title: 'Hot spring and kaiseki dinner',
          text: 'After dinner, join the stargazing if the sky is clear',
        },
        {
          time: 'Day 2, 7:00',
          title: 'Morning walk and market',
          text: 'On weekends, pick up souvenirs at the morning market',
        },
        {
          time: 'Day 2, 10:00',
          title: 'Check out and visit Mt. Tengu',
          text: 'Enjoy the mountain views before heading home',
        },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: '15:00–18:00 (please contact us if you will be late)' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Payment', value: 'Cash, credit cards, QR code payments' },
        { label: 'Bathing tax', value: '¥150 per adult per night (paid separately)' },
        { label: 'Smoking', value: 'The building is non-smoking (smoking area outside the entrance)' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'Up to 7 days before', value: 'Free' },
        { label: '6–3 days before', value: '20% of the room charge' },
        { label: '2 days before – the day before', value: '50% of the room charge' },
        { label: 'Same day / no-show', value: '100% of the room charge' },
      ],
      note: 'No cancellation fee is charged if trains or buses are cancelled due to bad weather.',
    },
    faq: {
      heading: 'FAQ',
      items: [
        {
          q: 'Can children stay?',
          a: 'Yes. Elementary school children are 70% of the adult rate, and young children with meals and bedding are 50%. Young children without meals or bedding stay free. Children’s yukata are available.',
        },
        {
          q: 'Can I bring my pet?',
          a: 'We’re sorry, but we cannot accept pets (guide dogs and service dogs are welcome).',
        },
        {
          q: 'Can you keep my luggage before check-in or after check-out?',
          a: 'Yes, we will keep it at the front desk.',
        },
        {
          q: 'Is the inn wheelchair accessible?',
          a: 'The ground-floor mountain-view room has few steps, and there is an elevator. The large bath has handrails. Please contact us for details.',
        },
        {
          q: 'Do the staff speak English?',
          a: 'Some of our staff can help you in simple English. Guides in the inn are also available in English, Chinese and Korean.',
        },
      ],
    },
  },
  reserve: {
    heading: 'Reservations & Inquiries',
    lead: 'To check availability or make a reservation, please call us or book online.',
    phoneLabel: 'Phone',
    phone: '+81-00-000-0000',
    hours: 'Open 9:00–20:00 (Japan time)',
    online: 'Check availability online',
    onlineNote: 'This is a sample site, so the phone number does not work.',
  },
  news: {
    heading: 'News',
    more: 'See all news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'We could not load the news.',
  },
  footer: { credit: 'Designed by Site Create (sample site)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site. You can try the booking steps, but the inn is fictional and no stay is possible.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n} guest(s)',
    calendarHelp: 'Select your check-in date',
    pickCheckOut: 'Select your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Unavailable' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax incl.)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    toGuestInfo: 'Enter your details',
    back: 'Back',
    toConfirm: 'Review your booking',
    submit: 'Confirm booking',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Full name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone number',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not decided',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. We are celebrating an anniversary. I have a food allergy.',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email will be sent.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected dates are full or unavailable. Please choose other dates on the calendar.',
    errors: {
      loadFailed: 'We could not load availability. Please try again later.',
      full: 'Sorry, the dates you chose have just become fully booked. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Your booking could not be sent. Please try again later.',
    },
  },
}
