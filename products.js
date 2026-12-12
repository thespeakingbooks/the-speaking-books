const products = [

  {
    id: 1,
    title: "Srimad-Bhagavatam",
    author: "A timeless guide to wisdom and devotion",
    category: "eng",
    categoryLabel: "Devotional classic",
    price: 6999,
    oldPrice: 11100,
    badge: "Featured collection",
    description: "A profound exploration of life, consciousness and the nature of the self.",
    coverTitle: "ŚRĪMAD\nBHĀGAVATAM",
    color: "#66503a",

    // ADD YOUR BOOK IMAGES HERE
    images: [
      "assets/sbeng3.jpeg",
      "assets/SBeng1.avif",
      "assets/SBeng2.jpg"
    ],

    publisher: "The Bhaktivedanta Book Trust",
    language: "English",
    format: "18-volume set",

    longDescription: "Śrīmad-Bhāgavatam is a timeless spiritual literature explaining the science of devotional service to Lord Krishna.",

    highlights: [
      "Complete 18-volume set",
      "Authentic translation and commentary",
      "A valuable addition to your spiritual library"
    ]
  
  }
  ,
{
  id: 2,
  title: "Sri Chaitanya Charitamrita",
  author: "Krishnadasa Kaviraja Goswami",
  category: "eng",
  categoryLabel: "Devotional classic",
  price: 3000,
  oldPrice: 4000,
  badge: "Essential spiritual literature",
  description: "The divine life, teachings and extraordinary pastimes of Sri Chaitanya Mahaprabhu, the Golden Avatar.",
  coverTitle: "ŚRĪ CAITANYA\nCARITĀMṚTA",
  color: "#8b6245",

  // ADD YOUR BOOK IMAGES HERE
  images: [
    "assets/cc3.jpeg",
    "assets/cc2.jpeg",
    "assets/cc1.jpeg"
  ],

  publisher: "The Bhaktivedanta Book Trust",
  language: "English",
  format: "9-volume set",

  longDescription: "Sri Chaitanya Charitamrita, written by Krishnadasa Kaviraja Goswami, is one of the most profound works of Gaudiya Vaishnava literature. It describes the divine life, teachings and transcendental pastimes of Sri Chaitanya Mahaprabhu, who taught the path of pure love and devotion to Sri Krishna through the chanting of the Hare Krishna Mahamantra.",

  highlights: [
    "Complete 9-volume set",
    "The life and teachings of Sri Chaitanya Mahaprabhu",
    "Profound philosophy of Gaudiya Vaishnavism",
    "Authentic translation and commentary by Srila Prabhupada",
    "An invaluable treasure for every spiritual library"
  ]
},
{
  id: 3,
  title: "Bhagavad-gita As It Is",
  author: "His Divine Grace A. C. Bhaktivedanta Swami Prabhupada",
  category: "eng",
  categoryLabel: "Spiritual wisdom",
  price: 299,
  oldPrice: 400,
  badge: "Timeless bestseller",
  description: "The timeless wisdom of Lord Krishna, offering profound insights into life, duty, devotion and the eternal nature of the soul.",
  coverTitle: "BHAGAVAD-GĪTĀ\nAS IT IS",
  color: "#8b6b3f",

  // ADD YOUR BOOK IMAGES HERE
  images: [
    "assets/bg1.jpeg",
    "assets/bg2.jpeg",
    "assets/bg3.jpeg"
  ],

  publisher: "The Bhaktivedanta Book Trust",
  language: "English",
  format: "Single volume",

  longDescription: "Bhagavad-gita As It Is presents the eternal conversation between Lord Sri Krishna and Arjuna on the battlefield of Kurukshetra. Through 18 chapters, Lord Krishna reveals the science of the self, karma, yoga and pure devotional service. Srila Prabhupada's authentic translation and commentary offer readers a clear understanding of Krishna's original teachings and the path of spiritual realization.",

  highlights: [
    "Complete 18 chapters of Bhagavad-gita",
    "Original Sanskrit verses with transliteration and translation",
    "Authentic purports by Srila Prabhupada",
    "Practical wisdom for everyday life",
    "Discover the science of the soul and devotional service",
    "An essential addition to every home library"
  ]
}
,

{
  id: 4,
  title: "Saptarishi Stack",
  author: "A collection of timeless spiritual wisdom by Srila Prabhupada",
  category: "devotional",
  categoryLabel: "Curated book collection",
  price: 0,
  oldPrice: 0,
  badge: "Start Your Spiritual Journey",
  description: "Seven transformative books bringing together the timeless wisdom of Krishna consciousness, spiritual philosophy and self-realization.",

  coverTitle: "SAPTARISHI\nSTACK",
  color: "#53684e",

  // ADD YOUR BOOK IMAGES HERE
  images: [
    "assets/saptarishi1.jpeg",
    "assets/saptarishi2.jpeg",
    "assets/sbcanto1.jpeg",
    "assets/krsna.jpeg",
    "assets/bgeng1.jpeg",
    "assets/nodeng1.jpeg",
    "assets/tolceng1.jpeg",
    "assets/ssr.jpeg",
    "assets/josd.jpeg"
  ],

  publisher: "The Bhaktivedanta Book Trust",
  language: "English",
  format: "7-book set",

  longDescription: "The Saptarishi Stack is a carefully curated collection of seven timeless spiritual books that opens the door to the profound wisdom of Vedic literature and Krishna consciousness. From understanding the teachings of the Bhagavad-gita to exploring the divine pastimes of Lord Krishna, the philosophy of devotional service and the science of self-realization, this collection offers a wonderful beginning for anyone seeking a deeper understanding of life and spirituality. Let these books guide you from curiosity to wisdom and from knowledge to devotion.",

  highlights: [
    "A curated collection of 7 transformative spiritual books",
    "Śrīmad-Bhāgavatam – Canto 1",
    "Kṛṣṇa Book",
    "Bhagavad-gītā As It Is",
    "The Nectar of Devotion",
    "Teachings of Lord Chaitanya",
    "The Science of Self-Realization",
    "Journey of Self-Discovery",
    "A perfect starting point for your spiritual journey",
    "By pages we become sages!"
  ],

  tagline: "By pages we become sages.",
  promotionalLines: [
    "Get out of the cage, become a sage.",
    "Start your spiritual journey."
  ]
}

].map(product => ({
  ...product,
  // Add real image paths and verified book details here.
  images: product.images || [],
  publisher: product.publisher || "",
  language: product.language || "",
  format: product.format || "",
  longDescription: product.longDescription || product.description,
  highlights: product.highlights || []
}));
