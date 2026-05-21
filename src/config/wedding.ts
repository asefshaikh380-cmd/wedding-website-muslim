// ═══════════════════════════════════════════════════════════════════════════════
//  WEDDING WEBSITE — SAB KUCH YAHIN SE BADLO (ek hi file)
//  Easy wizard: project folder mein terminal →  node configure.js
// ═══════════════════════════════════════════════════════════════════════════════
//
//  ✏️ DULHA / DULHAN — SIRF YAHAN 2 NAAM BADLO (site + WhatsApp RSVP sab update)
//
export const COUPLE_NAMES = {
  groom: "Asef Shaikh",
  bride: "Humera Khatib",
} as const;

/** Apni couple photo — file: public/photos/couple-family.png */
export const MAIN_COUPLE_PHOTO = "/photos/couple-family.png";

export function getCoupleLabel() {
  return `${COUPLE_NAMES.groom} & ${COUPLE_NAMES.bride}`;
}

/** WhatsApp RSVP message — names auto from COUPLE_NAMES */
export function formatRsvpWhatsappMessage(fields: {
  name: string;
  guests: number;
  attendance: string;
  notes: string;
}) {
  const couple = getCoupleLabel();
  const notes = fields.notes.trim() || "None";
  return (
    `Assalamu Alaikum! I would like to RSVP for the wedding of ${couple}.\n\n` +
    `*Name:* ${fields.name}\n` +
    `*Number of Guests:* ${fields.guests}\n` +
    `*Attendance:* ${fields.attendance}\n` +
    `*Special Wishes/Dietary:* ${notes}\n\n` +
    `Thank you!`
  );
}

//
//  🎵 MUSIC
//     • Apni file: public/music/song.mp3  →  musicUrl: "/music/song.mp3"
//     • Ya koi online direct MP3 link paste karo
//
//  📷 PHOTOS (gallery, story, events, ogImage)
//     • Local: public/photos/1.jpg  →  src: "/photos/1.jpg"
//     • Online: image ka direct URL (Copy image address)
//     • gallery[] = website photo grid | story[].image = timeline | events[].image = event card
//
//  🗺️ MAPS
//     • mapsEmbedUrl = bada map (Venue section) — Google Maps → Share → Embed a map → src copy
//     • events[].mapsLink = har event ka Directions button — Share → Copy link
//     • events[].venue + address = naam aur poora address
//
// ═══════════════════════════════════════════════════════════════════════════════

export const WEDDING_CONFIG = {
  // ─── Site title (auto from COUPLE_NAMES upar) ───
  title: `The Wedding of ${COUPLE_NAMES.groom} & ${COUPLE_NAMES.bride}`,
  description: `You are cordially invited to celebrate the union of ${COUPLE_NAMES.groom} & ${COUPLE_NAMES.bride}. Discover event details, schedule, RSVP, and venue directions.`,
  ogImage: MAIN_COUPLE_PHOTO, // WhatsApp / link share preview
  siteUrl: "https://ahmad-sarah-wedding.vercel.app",

  groom: {
    name: COUPLE_NAMES.groom,
    fullname: "Asef Shaikh",
    family: {
      father: "Mr. Ibrahim Suleiman",
      mother: "Mrs. Aminah Suleiman",
      intro: "Grandson of Late Haji Yusuf Suleiman & Haji Abdul-Rahman",
    },
  },
  bride: {
    name: COUPLE_NAMES.bride,
    fullname: "Humera Khatib",
    family: {
      father: "Mr. Tariq Al-Rashid",
      mother: "Mrs. Fatima Al-Rashid",
      intro: "Granddaughter of Haji Muhammad Al-Rashid & Late Haji Al-Fayed",
    },
  },

  quranicQuote: {
    arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    translation: "And among His signs is that He created for you spouses from among yourselves that you may find tranquility in them; and He placed between you affection and mercy.",
    surah: "Surah Ar-Rum [30:21]",
  },

  // ─── Date (countdown + scratch reveal) ───
  eventDate: "2026-10-15T16:00:00+05:30", // ISO: 2026-10-15T16:00:00+05:30
  eventDateDisplay: "SUNDAY 15 October 2026",

  // ─── 🎵 BACKGROUND MUSIC (Shukran Allah — Dropbox; dl=1 for playback) ───
  musicUrl:
    "https://www.dropbox.com/scl/fi/ha2arpph8ln0jpafw99z9/Shukran-Allah-slowed-reverb.mp3?rlkey=2ik4r9kcfhrtm2eepbo7p6106&st=z05jrv2s&dl=1",

  // ─── 🗺️ BIG MAP (iframe) — goo.gl / Share link YAHAN NAHI; embed URL ya query niche ───
  // mapsLink (events) = https://maps.app.goo.gl/... OK for "Navigate" button
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=18.7107866,76.0680032&hl=en&z=16&output=embed",

  // ─── RSVP WhatsApp (country code zaroori, e.g. +919168501790) ───
  rsvpWhatsAppNumber: "+919168501790",

  // ─── 📷 STORY TIMELINE PHOTOS ───
  story: [
    {
      year: "2023",
      title: "First Meeting",
      description: "Our families introduced us, and from our very first conversation, we knew there was a special bond. A connection built on mutual respect and shared values.",
      image: MAIN_COUPLE_PHOTO,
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

  // ─── Events + 🗺️ mapsLink per ceremony ───
  events: [
    {
      id: "mehndi",
      title: "Mehndi Ceremony",
      subtitle: "A Night of Henna, Colors & Joy",
      date: "Thursday, August 13, 2026",
      time: "06:00 PM onwards",
      venue: "Grand Ballroom, The Palace Hotel",
      address: "128 Luxury Avenue, Downtown",
      mapsLink: "sonpeth",
      image: "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=600",
      description: "Join us for a vibrant evening filled with traditional music, henna application, and festive family dances to kick off the wedding celebrations.",
    },
    {
      id: "nikah",
      title: "Nikah Ceremony",
      subtitle: "The Sacred Covenant",
      date: "Friday, August 14, 2026",
      time: "03:00 PM onwards",
      venue: "Rajiv Gandhi School Kaij",
      address: "Rajiv Gandhi School, Kaij (Dargah Masjid area)",
      mapsLink: "https://maps.app.goo.gl/kjtxZfQXWbLcDCe38",
      image: MAIN_COUPLE_PHOTO,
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

  // ─── 📷 GALLERY — pehli photo apki (couple-family.png); aur add: public/photos/2.jpg ───
  gallery: [
    {
      src: MAIN_COUPLE_PHOTO,
      caption: `${COUPLE_NAMES.bride}, ${COUPLE_NAMES.groom} & Family`,
    },
    // Nayi photo: public/photos/2.jpg rakho, niche copy-paste block jodo:
    // { src: "/photos/2.jpg", caption: "Your caption" },
  ],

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
