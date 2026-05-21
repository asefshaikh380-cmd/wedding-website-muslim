// Central configuration file for the luxury wedding invitation website.
// You can edit any details below to customize the invitation without touching the codebase.

export const WEDDING_CONFIG = {
  // Theme & SEO Meta
  title: "The Wedding of Ahmad & Sarah",
  description: "You are cordially invited to celebrate the union of Ahmad Suleiman & Sarah Al-Rashid. Discover event details, schedule, RSVP, and venue directions.",
  ogImage: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200", // Premium wedding image preview
  siteUrl: "https://ahmad-sarah-wedding.vercel.app",

  // Couple Details
  groom: {
    name: "Asef Shaikh",
    fullname: "Ahmad Ibn Ibrahim Suleiman",
    family: {
      father: "Mr. Ibrahim Suleiman",
      mother: "Mrs. Aminah Suleiman",
      intro: "Grandson of Late Haji Yusuf Suleiman & Haji Abdul-Rahman",
    },
  },
  bride: {
    name: "Humera Khatib",
    fullname: "Sarah Bint Tariq Al-Rashid",
    family: {
      father: "Mr. Tariq Al-Rashid",
      mother: "Mrs. Fatima Al-Rashid",
      intro: "Granddaughter of Haji Muhammad Al-Rashid & Late Haji Al-Fayed",
    },
  },

  // Quranic Blessing / Opening Quote
  quranicQuote: {
    arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    translation: "And among His signs is that He created for you spouses from among yourselves that you may find tranquility in them; and He placed between you affection and mercy.",
    surah: "Surah Ar-Rum [30:21]",
  },

  // Event Date (ISO format for countdown - set to a future date in 2026 or later)
  eventDate: "2026-10-15T16:00:00+05:30", // Formatted in ISO format
  eventDateDisplay: "SUNDAY 15 October 2026",

  // Background Music
  musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Smooth soft cinematic instrumental piano/string track

  // RSVP WhatsApp Configurations
  rsvpWhatsAppNumber: "+91 +91 9168501790", // Target phone number (include country code, e.g., +91, +1, etc.)
  whatsappTemplate: "Assalamu Alaikum! I would like to RSVP for the wedding of Ahmad & Sarah.\n\n*Name:* [NAME]\n*Number of Guests:* [GUESTS]\n*Attendance:* [ATTENDANCE]\n*Special Wishes/Dietary:* [NOTES]\n\nThank you!",

  // Couple's Story Timeline
  story: [
    {
      year: "2023",
      title: "First Meeting",
      description: "Our families introduced us, and from our very first conversation, we knew there was a special bond. A connection built on mutual respect and shared values.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600",
    },
    {
      year: "2024",
      title: "The Proposal",
      description: "With the blessings of our parents, we formally agreed to unite our lives. It was a beautiful evening surrounded by close family, marking our path forward.",
      image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=600",
    },
    {
      year: "2025",
      title: "The Engagement",
      description: "We celebrated our traditional ring exchange ceremony. A promise to support, care, and build a beautiful home together under Allah's grace.",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=600",
    },
  ],

  // Wedding Events (Mehndi, Nikah, Walima)
  events: [
    {
      id: "mehndi",
      title: "Mehndi Ceremony",
      subtitle: "A Night of Henna, Colors & Joy",
      date: "Thursday, August 13, 2026",
      time: "06:00 PM onwards",
      venue: "Grand Ballroom, The Palace Hotel",
      address: "128 Luxury Avenue, Downtown",
      mapsLink: "https://maps.google.com/?q=The+Palace+Hotel",
      image: "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=600",
      description: "Join us for a vibrant evening filled with traditional music, henna application, and festive family dances to kick off the wedding celebrations.",
    },
    {
      id: "nikah",
      title: "Nikah Ceremony",
      subtitle: "The Sacred Covenant",
      date: "Friday, August 14, 2026",
      time: "03:00 PM onwards",
      venue: "Al-Noor Grand Mosque Hall",
      address: "450 Crescent Boulevard, West Wing",
      mapsLink: "https://maps.google.com/?q=Grand+Mosque",
      image: "https://images.unsplash.com/photo-1519225495810-7512c696505a?q=80&w=600",
      description: "In accordance with Sunnah, we will execute our Nikah contract. We highly request your presence and prayers for our new beginning.",
    },
    {
      id: "walima",
      title: "Walima Banquet",
      subtitle: "The Feast of Blessing",
      date: "Saturday, August 15, 2026",
      time: "07:00 PM onwards",
      venue: "Royal Crystal Pavilions",
      address: "700 Majesty Garden Highway",
      mapsLink: "https://maps.google.com/?q=Royal+Crystal+Pavilions",
      image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=600",
      description: "The groom's family invites you to join them for a luxury banquet dinner to celebrate the union. May Allah bless our gathering.",
    },
  ],

  // Gallery Photos (High resolution luxury wedding photography)
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800",
      caption: "Sarah & Ahmad",
    },
    {
      src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800",
      caption: "A Walk of Love",
    },
    {
      src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800",
      caption: "Infinite Promises",
    },
    {
      src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800",
      caption: "Traditional Splendors",
    },
    {
      src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800",
      caption: "A Journey Begins",
    },
    {
      src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=800",
      caption: "Beautiful Moments",
    },
  ],

  // Family details lists (side-by-side)
  groomFamily: [
    { relation: "Parents", names: ["Mr. Ibrahim Suleiman", "Mrs. Aminah Suleiman"] },
    { relation: "Grandparents", names: ["Haji Abdul-Rahman", "Late Haji Yusuf Suleiman"] },
    { relation: "Siblings", names: ["Tariq Suleiman (Brother)", "Aisha Suleiman (Sister)"] },
    { relation: "Paternal Uncles", names: ["Haji Farooq Suleiman", "Haji Yaseen Suleiman"] },
  ],
  brideFamily: [
    { relation: "Parents", names: ["Mr. Tariq Al-Rashid", "Mrs. Fatima Al-Rashid"] },
    { relation: "Grandparents", names: ["Haji Muhammad Al-Rashid", "Late Haji Al-Fayed"] },
    { relation: "Siblings", names: ["Zayd Al-Rashid (Brother)", "Maryam Al-Rashid (Sister)"] },
    { relation: "Maternal Uncles", names: ["Haji Mustafa Al-Fayed", "Haji Bilal Al-Fayed"] },
  ],
};
