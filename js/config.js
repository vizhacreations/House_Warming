/* =====================================================================
   INVITATION CONFIGURATION
   Update family names, house name, date, address, and links here.
   ===================================================================== */

window.INVITATION_CONFIG = {
  // Primary Titles
  eyebrow: 'You Are Cordially Invited',
  tamilTitle: 'புதுமனை புகுவிழா',
  englishTitle: 'Griha Pravesh',
  tapToOpen: 'Tap to Open',
  tapToOpenTamil: 'திறக்க தொடுக',
  scrollCue: 'Scroll to Enter',
  thresholdWhisper: 'Welcome Home',
  thresholdWhisperTamil: 'நல்வரவு',

  // Section 3: Invitation Details
  blessingsLine: 'With the blessings of our family',
  familyNames: {
    elders: 'Shri. Sundaram Ramanathan  &  Smt. Meenakshi Sundaram',
    hosts: 'Karthik Sundaram  &  Priya Karthik',
    withText: 'together with their beloved children',
    signOff: 'With love & warmth, The Sundaram Family',
  },
  houseName: 'Sundara Illam',
  houseNameTamil: 'சுந்தர இல்லம்',
  invitationMessage:
    'We warmly invite you to celebrate the beginning of a beautiful new chapter in our new home. Your presence and blessings will make this auspicious morning truly unforgettable.',

  // Section 4: Event Date & Calendar (ISO date in IST for accurate live countdown)
  eventISO: '2027-12-20T07:30:00+05:30',
  dateDisplay: {
    dayNumber: '20',
    monthYear: 'December 2027',
    monthShort: 'DEC',
    year: '2027',
    dayName: 'Monday',
    tamilDate: 'மார்கழி 5 · திங்கள்',
    eventTime: '7:00 AM – 12:00 PM',
    muhurthamTime: '7:30 AM – 8:45 AM',
    hospitalityNote: 'Traditional South Indian breakfast follows from 8:30 AM onwards',
  },

  // Intermediate pages that flip upward as the user scrolls past the antique calendar
  calendarFlipPages: [
    {
      label: 'Counting The Mornings',
      day: '25',
      month: 'NOV 2027',
      note: 'Keys & Blessings',
    },
    {
      label: 'Preparing The Threshold',
      day: '05',
      month: 'DEC 2027',
      note: 'Brass, Wood & Marigold',
    },
    {
      label: 'One Week To Go',
      day: '13',
      month: 'DEC 2027',
      note: 'Kolam & Fresh Jasmine',
    },
    {
      label: 'Tomorrow Morning',
      day: '19',
      month: 'DEC 2027',
      note: 'Lighting The Lamps',
    },
  ],

  // Section 6: Location & Directions
  location: {
    houseName: 'Sundara Illam',
    houseNameTamil: 'சுந்தர இல்லம்',
    addressLine1: 'No. 42, Lotus Grove Avenue',
    addressLine2: 'Near Besant Nagar Park, Adyar',
    city: 'Chennai, Tamil Nadu 600020',
    landmark: 'Opposite the Banyan Courtyard Garden · Valet Parking Available',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Besant+Nagar+Adyar+Chennai+Tamil+Nadu+600020',
  },

  // Section 7: Warm Welcome & Creator Credit Chip
  closing: {
    english: 'We look forward to welcoming you to our new home.',
    tamil: 'உங்கள் வருகையை அன்புடன் எதிர்பார்க்கிறோம்.',
    madeWithLove: 'Made with love by',
    instagramHandle: '@vizha_creations',
    instagramUrl: 'https://www.instagram.com/vizha_creations/',
  },

  // Real petal assets inside assets/petals/
  petals: [
    'assets/petals/petal-1.png',
    'assets/petals/petal-2.png',
    'assets/petals/petal-3.png',
    'assets/petals/petal-4.png',
    'assets/petals/petal-5.png',
    'assets/petals/petal-6.png',
    'assets/petals/petal-7.png',
    'assets/petals/petal-8.png',
    'assets/petals/petal-9.png',
  ],
};
