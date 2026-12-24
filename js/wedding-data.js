/**
 * Wedding Invitation Data Configuration
 * Kamal & Swarnalata | Thursday, 11 February 2027
 * Theme: Luxury Royal Indian Wedding Invitation
 */

const weddingData = {
  // Couple & Family Details
  couple: {
    groom: 'Kamal',
    groomFirstName: 'Kamal',
    bride: 'Swarnalata Behera',
    brideFirstName: 'Swarnalata',
    groomParents: "With the Blessings of the Groom's Family",
    brideParents: 'With the Blessings of the Behera Family',
    monogram: 'KS'
  },

  // Auspicious Invocation & Shloka
  shloka: '॥ श्री गणेशाय नमः ॥',
  shlokaTranslation: 'Om Gan Ganapataye Namo Namah — Invoking the divine blessings of Lord Ganesha',
  invocationIntro: 'WITH THE BLESSINGS OF LORD GANESHA',

  // Formal Invitation Headings
  invitationHeading: 'The Kamal & Swarnalata families',
  invitationSubheading: 'request the pleasure of your company as their children exchange vows in the company of those they hold dear.',

  // Main Wedding Date (ISO format with timezone offset +05:30 IST)
  weddingDate: '2027-02-11T13:30:00+05:30',
  weddingDateFormatted: 'Thursday, 11 February 2027',
  venueCity: 'Odisha',
  venueMapUrl: 'https://www.google.com/maps/search/?api=1&query=Odisha%2C+India',
  hashtag: '#KamalWedsSwarna',

  // Background Audio Configuration
  audio: {
    src: 'assets1/vaaroon.m4a',
    title: 'Vaaroon'
  },

  // Scratch-to-Reveal Save the Date Card
  scratchCard: {
    badge: 'A LITTLE SURPRISE',
    title: 'SAVE THE DATE',
    day: 'THURSDAY',
    dateNumber: '11',
    monthYear: 'FEBRUARY · 2027',
    location: 'Odisha',
    scratchText: '✦ SCRATCH TO REVEAL ✦',
    revealButtonText: 'Tap here to reveal instead'
  },

  // Polaroid Couple Photo Gallery ("BIG DAY")
  // Easily swappable photos array
  photoGallery: {
    title: 'BIG DAY',
    photos: [
      {
        id: 'photo-1',
        src: 'assets1/couple-1.jpg',
        caption: 'Shared Joy',
        alt: 'Kamal & Swarnalata shared joy'
      },
      {
        id: 'photo-2',
        src: 'assets1/couple-2.jpg',
        caption: 'Mehndi Blessings',
        alt: 'Sacred union and mehndi blessings'
      },
      {
        id: 'photo-3',
        src: 'assets1/couple-3.jpg',
        caption: 'Royal Beginnings',
        alt: 'Royal wedding portrait'
      },
      {
        id: 'photo-4',
        src: 'assets1/couple-4.jpg',
        caption: 'Eternal Promise',
        alt: 'Kamal & Swarnalata celebration'
      }
    ]
  },

  // Exactly 4 Ceremonies: Mehndi (19 Feb), Engagement (10 Feb), Haldi (10 Feb), Wedding (11 Feb)
  events: [
    {
      id: 'mehndi',
      title: 'Mehndi',
      dayDate: 'FRIDAY, 19TH FEBRUARY 2027',
      date: 'Friday, 19 Feb 2027',
      time: '04:00 P.M. ONWARDS',
      venue: 'Swarna Niwas',
      address: 'Odisha',
      location: 'Odisha',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Odisha%2C+India',
      startISO: '2027-02-19T16:00:00+05:30',
      endISO: '2027-02-19T19:30:00+05:30',
      icon: '🌿'
    },
    {
      id: 'engagement',
      title: 'Engagement',
      dayDate: 'WEDNESDAY, 10TH FEBRUARY 2027',
      date: 'Wednesday, 10 Feb 2027',
      time: '04:00 P.M. ONWARDS',
      venue: 'Venue to Be Announced',
      address: 'Odisha',
      location: 'Odisha',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Odisha%2C+India',
      startISO: '2027-02-10T16:00:00+05:30',
      endISO: '2027-02-10T19:00:00+05:30',
      icon: '💍'
    },
    {
      id: 'haldi',
      title: 'Haldi',
      dayDate: 'WEDNESDAY, 10TH FEBRUARY 2027',
      date: 'Wednesday, 10 Feb 2027',
      time: '04:00 P.M. ONWARDS',
      venue: 'Venue to Be Announced',
      address: 'Odisha',
      location: 'Odisha',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Odisha%2C+India',
      startISO: '2027-02-10T16:00:00+05:30',
      endISO: '2027-02-10T19:30:00+05:30',
      icon: '🌼'
    },
    {
      id: 'marriage',
      title: 'Wedding',
      dayDate: 'THURSDAY, 11TH FEBRUARY 2027',
      date: 'Thursday, 11 Feb 2027',
      time: '01:30 P.M. ONWARDS',
      venue: 'Venue to Be Announced',
      address: 'Odisha',
      location: 'Odisha',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Odisha%2C+India',
      startISO: '2027-02-11T13:30:00+05:30',
      endISO: '2027-02-11T18:30:00+05:30',
      icon: '🌸'
    }
  ],

  // Groom's Family Contacts
  contact: [
    {
      name: 'Mr. Moni',
      phone: '+91 76870 32629',
      role: "Groom's Family"
    }
  ],

  // Closing Blessings
  closingMessage: 'Your blessings will make our day complete.'
};

// Expose globally to window
if (typeof window !== 'undefined') {
  window.weddingData = weddingData;
}

// Support CommonJS/ESM
if (typeof module !== 'undefined' && module.exports) {
  module.exports = weddingData;
}
