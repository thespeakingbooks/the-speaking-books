const products = [

  {
    id: 1,
    title: "Śrīmad-Bhāgavatam",
    author: "A timeless guide to wisdom and devotion",
    category: "devotional",
    categoryLabel: "Devotional classic",
    price: 6999,
    oldPrice: 11100,
    badge: "Featured collection",
    description: "A profound exploration of life, consciousness and the nature of the self.",
    coverTitle: "ŚRĪMAD\nBHĀGAVATAM",
    color: "#66503a",

    // ADD YOUR BOOK IMAGES HERE
    images: [
      "assets/SBeng2.jpg",
      "assets/SBeng1.avif",
      "assets/bhagavatam-inside.jpg"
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
  { id: 2, title: "Śrīmad Bhagavad-gītā", author: "A conversation on life, duty and purpose", category: "wisdom", categoryLabel: "Wisdom & philosophy", price: 299, oldPrice: 400, badge: "Reader favourite", description: "Explore timeless questions about action, purpose, identity and inner clarity.", coverTitle: "BHAGAVAD\\n-GĪTĀ", color: "#394c43" },
  { id: 3, title: "Kṛṣṇa: The Supreme Personality of Godhead", author: "Stories of adventure, friendship and wonder", category: "stories", categoryLabel: "Stories & biography", price: 299, oldPrice: 400, badge: "Special price", description: "A richly told collection of stories about Kṛṣṇa’s pastimes and adventures.", coverTitle: "KṚṢṆA", color: "#344d6a" },
  { id: 4, title: "Nectar of Instruction", author: "Practical guidance for a thoughtful life", category: "wisdom", categoryLabel: "Wisdom & philosophy", price: 99, oldPrice: 150, badge: "", description: "Short, reflective teachings on self-discipline, relationships and spiritual growth.", coverTitle: "NECTAR OF\\nINSTRUCTION", color: "#755e39" },
  { id: 5, title: "Śrī Caitanya-caritāmṛta", author: "A classic of devotional philosophy", category: "devotional", categoryLabel: "Devotional classic", price: 2499, oldPrice: 3000, badge: "Explore", description: "A celebrated work presenting the life and teachings of Śrī Caitanya Mahāprabhu.", coverTitle: "ŚRĪ CAITANYA\\n-CARITĀMṚTA", color: "#72523b" },
  { id: 6, title: "Easy Journey to Other Planets", author: "A short book for curious minds", category: "wisdom", categoryLabel: "Wisdom & philosophy", price: 79, oldPrice: 100, badge: "", description: "A compact introduction to questions of consciousness and the wider universe.", coverTitle: "EASY JOURNEY", color: "#4a5c62" },
  { id: 7, title: "Queen Kuntī’s Teachings", author: "Prayers, resilience and perspective", category: "stories", categoryLabel: "Stories & biography", price: 99, oldPrice: 150, badge: "Special price", description: "Reflections on courage, adversity and finding meaning through life’s challenges.", coverTitle: "QUEEN KUNTĪ", color: "#704d3b" },
  { id: 8, title: "Śrī Īśopaniṣad", author: "Ancient insights for modern questions", category: "wisdom", categoryLabel: "Wisdom & philosophy", price: 149, oldPrice: 200, badge: "", description: "A concise exploration of knowledge, responsibility and our place in the world.", coverTitle: "ŚRĪ\\nĪŚOPANIṢAD", color: "#4c5748" }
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
