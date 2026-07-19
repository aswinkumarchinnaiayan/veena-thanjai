import saraswathi_veena from "./assets/images/saraswathi_veena.png";
import Student_Veena from "./assets/images/Student_Veena.png";
import handmadeveena from "./assets/images/handmadeveena.png";
import decveena from "./assets/images/decveena.png";
import templeveena from "./assets/images/templeveena.png";
import Veena from "./assets/images/Veena.png";
import quality from "./assets/images/quality.jpg";
import tune from"./assets/images/tune.jpg";
import polish from "./assets/images/polish.jpg";
import woodselect from "./assets/images/woodselect.png";
import dry from "./assets/images/dry.jpg";
import install from "./assets/images/install.jpg";
import handemade from "./assets/images/handemade.jpg";
import assembly from "./assets/images/assembly.jpg";
import packing from "./assets/images/packing.png";
import workshop from "./assets/images/workshop.png";
import veenaconcert from "./assets/images/veenaconcert.jpg";
import jackwood from "./assets/images/jackwood.png";
import finishedveena from "./assets/images/finishedveena.jpg";

export interface VeenaProduct {
  id: string;
  name: string;
  woodType: string;
  finish: string;
  suitableFor: string;
  image: string;
  description: string;
}

export interface CraftStep {
  step: string;
  title: string;
  description: string;
  image: string;
}

export interface ChoiceFeature {
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  title: string;
  category: string;
  image: string;
}

export const PRODUCTS: VeenaProduct[] = [
  {
    id: "saraswati-veena",
    name: "Saraswati Veena (Ekanda)",
    woodType: "Single-piece Seasoned Jackwood",
    finish: "Traditional Natural Varnish with Golden Wax Borders",
    suitableFor: "Senior Performers & Virtuosos",
    image: saraswathi_veena,
    description: "Our signature masterpiece, entirely carved from a single massive block of Jackwood to achieve maximum organic resonance and timeless spiritual beauty."
  },
  {
    id: "student-veena",
    name: "Student Veena",
    woodType: "Premium Joint Jackwood",
    finish: "Smooth Honey Wood Polish",
    suitableFor: "Beginners, Music Students & Academies",
    image:  Student_Veena,
    description: "Lightweight and perfectly calibrated for easy posture. Designed with precise fret alignment to help students master Carnatic ragas gracefully."
  },
  {
    id: "professional-concert-veena",
    name: "Professional Concert Veena",
    woodType: "A+ Selected Seasoned Jackwood",
    finish: "Deep Dark Rosewood Stain & Gloss Coat",
    suitableFor: "Professional Musicians & Stage Performances",
    image: Veena,
    description: "Features premium grade steel and bronze strings, brass frets perfectly aligned on dynamic traditional wax, offering deep, rich, and prolonged resonance."
  },
  {
    id: "custom-handmade-veena",
    name: "Custom Handmade Veena",
    woodType: "Rare Seasoned Jackwood",
    finish: "Bespoke Antique Carvings",
    suitableFor: "Maestros, Collectors & Custom Requests",
    image: handmadeveena,
    description: "Features elaborate personalized carvings of Goddess Saraswati on the resonator bridge or custom names engraved on the neck. Customized dimensions for ideal grip."
  },
  {
    id: "decorative-veena",
    name: "Decorative Veena",
    woodType: "Fine Rosewood / Jackwood",
    finish: "Exquisite Golden Polish",
    suitableFor: "Cultural Events, Corporate Gifts & Living Rooms",
    image: decveena,
    description: "A meticulously detailed miniature masterstroke replicating the precise layout of a full Saraswati Veena. Radiates heritage and aesthetic elegance."
  },
  {
    id: "temple-veena",
    name: "Temple Veena",
    woodType: "High-density Seasoned Jackwood",
    finish: "Sacred Ochre and Gold Accents",
    suitableFor: "Temple Rituals, Devotional Concerts & Academies",
    image: templeveena,
    description: "Reinforced with heavier wax layers and resilient structural joining to withstand variations in open temple environments while producing an incredibly loud, clear sound."
  }
];

export const CRAFT_STEPS: CraftStep[] = [
  {
    step: "01",
    title: "Wood Selection",
    description: "We source only aged Jackwood (Artocarpus heterophyllus) trees that have grown naturally for 30+ years, ensuring dry, durable fibers with optimal acoustic qualities.",
    image: woodselect,
  },
  {
    step: "02",
    title: "Traditional Hand Carving",
    description: "Using sacred dimensions and traditional chisels, our artisans hollow out the bowl (Kudam) and carve the majestic dragon head (Yali) by hand over several weeks.",
    image: handemade,
  },
  {
    step: "03",
    title: "Drying & Seasoning",
    description: "The carved pieces are natural air-seasoned in specialized shade vaults to remove any trace moisture, preventing cracks and ensuring lifetime physical stability.",
    image: dry,
  },
  {
    step: "04",
    title: "Fine Polishing",
    description: "The instrument undergoes repeated stages of hand sanding and natural varnish rubbing. This traditional finish highlights the premium natural grains of the jackwood.",
    image: polish,
  },
  {
    step: "05",
    title: "Assembly",
    description: "The hollow bowl (Kudam), the neck (Dandi), and the decorative gourd (Suraikkai) are aligned and fused using organic adhesives for absolute structural integrity.",
    image: assembly,
  },
  {
    step: "06",
    title: "String Installation",
    description: "The metallic frets are meticulously bedded into beeswax mixed with charcoal dust on the fretboard. Senior luthiers install high-tensile steel and bronze strings.",
    image: install,
  },
  {
    step: "07",
    title: "Professional Tuning",
    description: "Each Veena is precision-tuned. Our senior Carnatic musicians play it to test tonal balance, adjusting string tension and fret positions to achieve flawless resonance.",
    image: tune,
  },
  {
    step: "08",
    title: "Quality Inspection",
    description: "A final 25-point visual and acoustic check guarantees that the resonance, volume, finish, and microtones conform to international museum and concert standards.",
    image: quality,
  }
];

export const CHOICE_FEATURES: ChoiceFeature[] = [
  {
    title: "100% Handmade Heritage",
    description: "No automated mass production. Each instrument carries the individual fingerprint, devotion, and soul of seasoned Indian artisans."
  },
  {
    title: "Seasoned Premium Jackwood",
    description: "Sourced from high-vibrational soils of Southern India. Wood is seasoned for decades to avoid warping and ensure eternal tone."
  },
  {
    title: "Rich Spiritual Resonance",
    description: "Our proprietary hollowing-out formula ensures a deep, lingering, divine sound (Nada) that standard factory veenas can never replicate."
  },
  {
    title: "Perfect Concert-Pitch Tuning",
    description: "Calibrated frets set into specialized long-lasting bees-wax, tested exhaustively by senior Carnatic vocalists and performers."
  },
  {
    title: "Safe Double-Vault Packaging",
    description: "Packed in custom shockproof hard cases with thick velvet cushioning, ready for international flights and global delivery."
  },
  {
    title: "Custom Heritage Engravings",
    description: "Personalize the dragon head, the bridge, or choose elaborate custom patterns reflecting your lineage or temple motifs."
  },
  {
    title: "Lifetime Maintenance Guidance",
    description: "Access our artisans for tuning, string replacement, wax restoration, and structural support whenever you need it."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Meenakshi Sundaram",
    role: "Carnatic Performing Artist & Professor",
    rating: 5,
    text: "The Ekanda Veena I purchased from Sri Saraswati Veena Works is a work of spiritual art. Its resonance is incredibly deep, holding the pitch perfectly during long concert hours. It is easily the best investment of my music career.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test-2",
    name: "Shrikant Deshpande",
    role: "Founder, Nada Svara Music Academy",
    rating: 5,
    text: "We ordered 12 Student Veenas for our university music block. Every single piece is calibrated meticulously. The action is comfortable, making it very gentle for the students' hands. Safe delivery to Delhi was flawless.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test-3",
    name: "Radhika Raghunathan",
    role: "Classical Collector & Diaspora Musician (UK)",
    rating: 5,
    text: "Living in London, I was extremely anxious about international delivery. The double-vault custom flight case they built was outstanding. It arrived in perfect tune, untouched, with a wonderful polished aroma.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test-4",
    name: "Kalyanasundaram Swamy",
    role: "Chief Trustee, Chidambaram Temple Trust",
    rating: 5,
    text: "We commissioned a custom Temple Veena for our daily deity rituals. The wood density is exceptional, giving a resounding and rich tone that fills the grand temple corridor beautifully. Exceptional craftsmanship.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What wood is used to craft your Saraswati Veenas?",
    answer: "We strictly use seasoned Jackwood (Artocarpus heterophyllus) sourced from southern India. Jackwood is internationally praised for its durability, stable thermal coefficients, and unmatched acoustic resonance (Nada) that improves with years of active playing."
  },
  {
    question: "How long does it take to craft a custom Veena?",
    answer: "A standard student or professional Veena takes around 3 to 4 weeks. A custom Ekanda (single-piece wood) Saraswati Veena with intricate personalized carvings takes between 6 to 8 weeks, as it involves hollowing a single wood trunk entirely by hand."
  },
  {
    question: "Can I order custom designs or custom measurements?",
    answer: "Absolutely. We can customize the size of the Kudam (bowl), the length of the fretboard, and carve specific spiritual representations (Goddess Saraswati, traditional floral, or custom lineage motifs). We also customize the fret tension for musicians with specific playing styles."
  },
  {
    question: "Do you ship internationally and is shipping safe?",
    answer: "Yes, we ship globally (USA, UK, Europe, Australia, UAE, Singapore). We place the Veena inside a customized hard-shell double-vault flight case padded with impact-absorbing foam and luxury velvet. Each shipment is fully tracked and insured against damages."
  },
  {
    question: "Is professional tuning and fret setup included?",
    answer: "Yes. Every instrument is fully tuned, beeswax-calibrated, and performance-tested by professional Carnatic vocalists and luthiers before packing. It arrives at your doorstep in plug-and-play condition."
  },
  {
    question: "How do I make an enquiry or purchase a Veena?",
    answer: "Since every premium Veena is handmade and tailored to the musician's profile, we do not support automated cart checkout. Simply click on 'Enquire on WhatsApp' or 'Call Us' to speak directly with our senior master craftsman, who will guide you to select or design the perfect instrument."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    title: "Artisanal Wood Carving",
    category: "Workshop",
    image: workshop,
  },
  {
    title: "Polished Ekanda Body",
    category: "Finished Veena",
    image: finishedveena,
  },
  {
    title: "Seasoned Wood Storage",
    category: "Jackwood",
    image: jackwood,
  },
  {
    title: "Wax & Fret Calibration",
    category: "Assembly",
    image: assembly,
  },
  {
    title: "Concert Stage Test",
    category: "Artist Playing",
    image: veenaconcert,
  },
  {
    title: "Premium Safe Packaging",
    category: "Packaging",
    image: packing,
  }
];
