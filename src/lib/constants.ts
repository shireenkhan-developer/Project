// ============================================
// SITE-WIDE CONSTANTS
// Update content here to reflect across all pages
// ============================================

// ============================================
// DOCTOR & CLINIC INFORMATION
// ============================================

export const DOCTOR_INFO = {
  name: "Dr. Sahira Gul",
  initials: "SG",
  title: "Consultant Dermatologist | Aesthetic Medicine Expert",
  credentials: "M.B.B.S | F.C.P.S (Dermatology)",
  experience: "11+ Years Experience",
  location: "Islamabad, Pakistan",
  languages: ["English", "Urdu", "Pashto"],
  bio: [
    "A qualified and trusted Dermatologist with over 11 years of experience in treating medical, surgical, and cosmetic skin conditions. With advanced training in dermatological procedures and aesthetic treatments, she offers a wide range of services from acne care to laser therapies, PRP, and skin rejuvenation.",
    "Her approach combines cutting-edge treatments with a gentle, patient-centered philosophy. Whether you're dealing with acne, seeking anti-aging solutions, or need comprehensive skin care, Dr. Sahira is here to help you achieve your healthiest, most radiant skin.",
  ],
  shortBio:
    "A trusted dermatologist specializing in medical, surgical, and cosmetic skin treatments. From acne care to advanced laser therapies, PRP, and skin rejuvenation — personalized solutions for your skin health journey.",
};

export const CLINIC_INFO = {
  name: "Advanced International Hospital",
  address: "G-8 Markaz, Islamabad",
  phone: "0331-5667685",
  phoneLink: "tel:03315667685",
  whatsapp: "+923315667685",
  whatsappLink: "https://wa.me/923315667685",
  email: "sarahhayat52@gmail.com",
  mapLink:
    "https://www.google.com/maps/dir//12-2G+Markaz+Rd,+G-8+Markaz+G+8+Markaz+G-8,+Islamabad/@33.6965775,73.0504561,17z",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.7766!2d73.0504561!3d33.6965775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf8a6764276f%3A0xdbb21f59afe3a45b!2sAdvanced%20International%20Hospital!5e0!3m2!1sen!2s!4v1702000000000!5m2!1sen!2s",
};

export const SOCIAL_LINKS = {
  facebook:
    "https://www.facebook.com/p/Dr-Sahira-Gul-Dermatologist-61573874240091/",
  instagram: "https://www.instagram.com/dr.sahiragul",
  whatsapp: "https://wa.me/923315667685",
};

// ============================================
// NAVIGATION
// ============================================

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Education", href: "/#education" },
  { label: "Services", href: "/#services" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const FOOTER_QUICK_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Education", href: "/#education" },
  { label: "Services", href: "/#services" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
];

export const FOOTER_SERVICES = [
  "Laser Treatments",
  "PRP Therapy",
  "Acne & Scars",
  "Skin Rejuvenation",
  "Dermal Fillers",
  "Hair Loss Treatment",
];

// ============================================
// ABOUT SECTION
// ============================================

export const ABOUT_IMAGES = [
  {
    src: "/convocation.jpeg",
    alt: "Dr. Sahira Gul - Convocation",
    position: "object-cover object-top",
  },
  {
    src: "/profile-2.jpeg",
    alt: "Dr. Sahira Gul - Professional",
    position: "object-contain",
  },
  {
    src: "/profile-3.jpeg",
    alt: "Dr. Sahira Gul - At Work",
    position: "object-cover object-top",
  },
  {
    src: "/profile-4.png",
    alt: "Dr. Sahira Gul - Clinical",
    position: "object-cover object-top",
  },
];

export const ABOUT_STATS = [
  {
    icon: "Clock",
    number: "11+",
    label: "Years Experience",
    color: "text-rose",
  },
  {
    icon: "Users",
    number: "10,000+",
    label: "Happy Patients",
    color: "text-purple-600",
  },
  {
    icon: "Award",
    number: "FCPS",
    label: "Certified Specialist",
    color: "text-orange-600",
  },
];

export const SPECIALIZATIONS = [
  "General Dermatology (Skin, Hair & Nail Disorders)",
  "Cosmetic Dermatology",
  "Skin Allergy & Fungal Infections",
  "Laser & Aesthetic Treatments",
  "PRP, Fillers & Skin Rejuvenation",
];

// ============================================
// EDUCATION & CREDENTIALS
// ============================================

export const CREDENTIALS = [
  {
    icon: "🎓",
    title: "MBBS",
    institution: "Foundation University Medical College",
    description: "Bachelor of Medicine, Bachelor of Surgery",
  },
  {
    icon: "🏥",
    title: "FCPS (Dermatology)",
    institution: "College of Physicians and Surgeons Pakistan",
    description: "Fellowship in Dermatology",
  },
  {
    icon: "📚",
    title: "Published Research",
    institution: "Journal of Pakistan Association of Dermatology",
    description:
      "Plateletcrit Levels in Patients of Psoriasis and Its Association with Disease Severity",
  },
];

export const EXPERIENCE = [
  {
    role: "Consultant Dermatologist | Aesthetic Medicine Expert",
    place: "Advanced International Hospital",
    isCurrent: true,
  },
  {
    role: "Dermatologist",
    place: "Estheticare",
    isCurrent: false,
  },
  {
    role: "Resident Dermatology (FCPS)",
    place: "PAF Hospital, Islamabad",
    isCurrent: false,
  },
  {
    role: "Resident Dermatology",
    place: "FFH, Rawalpindi",
    isCurrent: false,
  },
  {
    role: "Resident Internal Medicine",
    place: "FFH, Rawalpindi",
    isCurrent: false,
  },
  {
    role: "Lecturer - Physiology",
    place: "Foundation University Medical College",
    isCurrent: false,
  },
];

// ============================================
// SERVICES
// ============================================

export interface Service {
  title: string;
  description: string;
  image: string;
  slug: string;
}

export const SERVICES: Service[] = [
  {
    title: "Dermal Fillers & Lip Augmentation",
    description:
      "Filler treatments to correct facial volume loss, define contours, and achieve a youthful appearance with natural-looking results.",
    image: "/services/dermal-fillers-lip-augmentation.png",
    slug: "dermal-fillers",
  },
  {
    title: "CO2 Fractional Laser",
    description:
      "Advanced skin resurfacing for acne scars, wrinkles, and skin rejuvenation with minimal downtime.",
    image: "/services/CO2-fractional-laser.png",
    slug: "co2-fractional-laser",
  },
  {
    title: "PRP Therapy",
    description:
      "Platelet-Rich Plasma treatments that reduce hair loss and repair skin using growth factors derived from your own blood.",
    image: "/services/prp.png",
    slug: "prp-therapy",
  },
  {
    title: "Exosome Applications",
    description:
      "Cell-regenerating microvesicles used for skin rejuvenation, collagen enhancement, and hair repair.",
    image: "/services/exosome.png",
    slug: "exosome-therapy",
  },
  {
    title: "Laser Hair Removal",
    description:
      "Permanent hair reduction using state-of-the-art laser technology for smooth, hair-free skin.",
    image: "/services/laser-hair-removal.png",
    slug: "laser-hair-removal",
  },
  {
    title: "Picosure & Q-Switch Lasers",
    description:
      "Advanced laser treatments for pigmentation, melasma, and uneven skin tone with precision targeting.",
    image: "/services/picosure-Q-switch-lasers.png",
    slug: "picosure-laser",
  },
  {
    title: "Acne & Skin Conditions",
    description:
      "Comprehensive treatment for acne, acne scars, eczema, psoriasis, and various skin disorders.",
    image: "/services/acne-skin-conditions.png",
    slug: "acne-treatment",
  },
  {
    title: "Hydrafacial & Chemical Peels",
    description:
      "Deep cleansing, exfoliation, and skin brightening treatments for a radiant, glowing complexion.",
    image: "/services/hydrafacial-chemical-peels.png",
    slug: "hydrafacial",
  },
  {
    title: "Microneedling & Dermapen",
    description:
      "Collagen induction therapy for skin texture improvement, scars, and anti-aging benefits.",
    image: "/services/microneedling-dermapen.png",
    slug: "microneedling",
  },
  {
    title: "Cryotherapy & Electrocautery",
    description:
      "Effective removal of warts, skin tags, and benign skin growths with precision techniques.",
    image: "/services/cryotherapy-electrocautery.png",
    slug: "cryotherapy",
  },
];

// Appointment form service options
export const APPOINTMENT_SERVICES = [
  "General Consultation",
  "Acne & Acne Scars Treatment",
  "CO2 Fractional Laser",
  "Laser Hair Removal",
  "PRP Therapy (Hair/Face)",
  "Pigmentation & Melasma Treatment",
  "Microneedling & Dermapen",
  "Hydrafacial & Chemical Peels",
  "Dermal Fillers & Lip Augmentation",
  "Warts & Skin Tag Removal",
  "Hair Loss Consultation",
  "Skin Allergy & Infection",
];

// ============================================
// GALLERY / RESULTS
// ============================================

export interface ResultItem {
  src: string;
  treatment: string;
  description: string;
}

export const TREATMENT_RESULTS: ResultItem[] = [
  {
    src: "/result1.jpeg",
    treatment: "Crow's Feet Botox",
    description: "Smooth away fine lines around the eyes with precision Botox",
  },
  {
    src: "/result2.jpeg",
    treatment: "Lip Fillers",
    description: "Enhanced lip volume and definition with dermal fillers",
  },
  {
    src: "/result3.jpeg",
    treatment: "Hair Exosomes",
    description: "Advanced hair restoration using regenerative exosome therapy",
  },
  {
    src: "/result4.jpeg",
    treatment: "Hair Exosomes",
    description: "Stimulate natural hair growth with exosome treatment",
  },
  {
    src: "/result5.png",
    treatment: "Forehead Botox",
    description: "Reduce forehead lines for a smoother, refreshed appearance",
  },
  {
    src: "/result6.png",
    treatment: "Lip Fillers",
    description: "Natural-looking lip enhancement with premium fillers",
  },
  {
    src: "/result7.png",
    treatment: "Lipolytic Injection",
    description: "Fat dissolving treatment - visible results in just one session",
  },
  {
    src: "/result8.png",
    treatment: "Mole Removal",
    description: "Safe and precise removal of unwanted moles",
  },
  {
    src: "/result9.png",
    treatment: "Acne Treatment",
    description: "Combined mesotherapy and chemical peel for clear skin",
  },
  {
    src: "/result10.png",
    treatment: "Skin Rash Treatment",
    description: "Effective treatment for inflammatory skin conditions",
  },
  {
    src: "/result11.png",
    treatment: "Hair Exosomes",
    description: "Restore hair density with cutting-edge exosome therapy",
  },
  {
    src: "/result12.png",
    treatment: "Hair Exosomes",
    description: "Revitalize hair follicles for thicker, healthier hair",
  },
  {
    src: "/result13.png",
    treatment: "Filler + Botox",
    description: "Complete facial rejuvenation with combined treatments",
  },
];

// ============================================
// TESTIMONIALS
// ============================================

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  date: string;
}

export const TESTIMONIALS_ROW_1: Testimonial[] = [
  {
    id: 1,
    name: "Schumaila Khan",
    text: "I had a wonderful experience at the skin aesthetic clinic with Dr. Saira Gul! She alongwith all her staff are extremely professional and attentive. She made me feel comfortable throughout the process, and I can already see a noticeable difference in my skin. Highly recommend her for anyone looking for expert skin care in a friendly, professional environment!",
    date: "Nov 2025",
  },
  {
    id: 2,
    name: "Mkds Khan",
    text: "Dr. Sahira Gul is an amazing dermatologist! She explained my skin issues clearly and provided effective treatment. Her clinic is modern and welcoming. Highly recommend her for skin and hair concerns.",
    date: "Dec 2025",
  },
  {
    id: 3,
    name: "Muhammad Bilal",
    text: "I recently visited Dr Sahira. I had long term issue of acne vulgaris and post acne scars and was very upset about it. Visited different doctors and used different treatments but of no use. Til I met Dr Sahira. She is such a good and confident lady. Explained the treatment in detail and told me exactly how long it will take to treat the scars. Had different medical and aesthetics treatments over the period of 6 months and I am scar free now. Thank you very much Dr Sahira. Highly recommended!",
    date: "Oct 2025",
  },
  {
    id: 4,
    name: "Abuhuraira Khan",
    text: "I had Botox done by Dr. Sahira Gul and I'm extremely satisfied with the results. She is very professional, explained the procedure clearly, and made me feel completely at ease. The treatment was quick and painless, and the results look so natural — my fine lines are gone without a 'frozen' look. I would highly recommend her for anyone considering Botox!",
    date: "Oct 2025",
  },
  {
    id: 5,
    name: "Sanawar Iqbal",
    text: "I have visited Dr Sahira Gul along with my wife, we both have few skin related issues, like acne and scars, so Dr Sahira Gul has treated us very carefully and very professionally MashaaAllah. She is both professional and friendly, and she resolves all skin concerns quickly. Highly recommended for all types of skin treatments and laser procedures! Best wishes and prayers for Dr Sahira Gul.",
    date: "Oct 2025",
  },
  {
    id: 6,
    name: "Maham Afzaal",
    text: "I go to Dr Sahira here and she is one of the most professional doctors out there! I've always had the best experience with her. She is very loyal to her job and does the most for her patients!",
    date: "Oct 2025",
  },
  {
    id: 7,
    name: "Babar Shahzad",
    text: "Dr. Saira is an excellent dermatologist! Very professional, kind, and her treatment really works. The clinic is hygienic, staff is polite, and the overall environment makes you feel comfortable. I would definitely recommend Dr. Saira to anyone seeking a reliable dermatologist in Islamabad.",
    date: "Oct 2025",
  },
  {
    id: 8,
    name: "Saleha Fayyaz",
    text: "Dr. Sahira Gul was thorough, explained everything clearly, and gave a personalized hair-loss plan that left me feeling hopeful. Her clinic was clean, staff friendly, and follow-up was prompt — highly recommended!",
    date: "Nov 2025",
  },
  {
    id: 9,
    name: "Taimur Khan",
    text: "Dr. Saira Gul is absolutely wonderful! She's incredibly kind, listens attentively, and immediately puts you at ease. She explains your skin concerns and treatment options in a simple and approachable way, always ensuring you understand and feel confident.",
    date: "Oct 2025",
  },
  {
    id: 10,
    name: "Mehnaz Arshad",
    text: "Had an excellent experience with Dr. Sahira Gul for hair exosome and PRP treatment. She's very professional, gentle, and knowledgeable. The results are amazing!",
    date: "Nov 2025",
  },
  {
    id: 11,
    name: "Daniel Tanveer",
    text: "Had an excellent experience with Dr. Sahira for skin boosters. She is professional, explains everything clearly and makes you feel comfortable. Her staff member Noureen was also very kind, helpful and supportive.",
    date: "Sep 2025",
  },
];

export const TESTIMONIALS_ROW_2: Testimonial[] = [
  {
    id: 12,
    name: "Ayam Uddin",
    text: "Dr. Sahira Gul is a caring and attentive doctor who makes you feel heard and comfortable. She explains things clearly and takes the time to address concerns. Her assistant, Noreen, is polite, helpful, and keeps things running smoothly. Together, they create a friendly and professional environment that makes visits stress-free.",
    date: "Sep 2025",
  },
  {
    id: 13,
    name: "Dr. Shah",
    text: "Dr Sahira is a competent professional dermatologist who knows just what your skin needs. With a fellowship in dermatology (F.C.P.S), she can effectively treat your skin issues. You are surely in great hands with her.",
    date: "Nov 2025",
  },
  {
    id: 14,
    name: "Kiran Kamran",
    text: "Had a wonderful experience. Dr Sahira is a very skilled doctor and she got a solution for every condition related to skin and hair. Highly recommended!",
    date: "Nov 2025",
  },
  {
    id: 15,
    name: "Hamza Ali",
    text: "Dr Saira Gul is compatible, prudent in her profession and a very coordinating doctor. Moreover she has helped me out to counter my hair loss with her professional skills and advice.",
    date: "Nov 2025",
  },
  {
    id: 16,
    name: "Maryam Ateeq",
    text: "Visited doctor Sahira Gul to get consultation about my persistent acne and PIE. She suggested a chemical peel and safe to say I have noticed a visible difference in my PIE. As far as acne is concerned I am still doing the skin care she prescribed. Overall she was very nice and attentive to my concerns and made me feel comfortable ❤️",
    date: "Aug 2025",
  },
  {
    id: 17,
    name: "Said Rasool",
    text: "Dr Sahira Gul is a competent Dermatologist. Along with her medical profession she is also a good human being. She cares a lot for her patients. I strongly recommend her for Skin Aesthetics related diseases.",
    date: "Oct 2025",
  },
  {
    id: 18,
    name: "Diya Malik",
    text: "Well I had a great experience at Skin aesthetic and laser center. My LHR session was done with Dr. Sahira. She has great expertise in her field. Can't wait to visit again.",
    date: "Oct 2025",
  },
  {
    id: 19,
    name: "Abr Butt",
    text: "Highly recommend Dr. Saira! I did PRP and exosome treatments for hair loss and saw amazing results — less shedding, new growth, and fuller hair within a few sessions. She's knowledgeable, caring, and explains everything clearly. The clinic is clean, modern, and super professional. If you're struggling with hair thinning, Dr. Saira is the one to see!",
    date: "Aug 2025",
  },
  {
    id: 20,
    name: "Fauzia Nawaz",
    text: "I had done my microneedling and hydra facial by Dr. Saira. It was an amazing experience. Her assistant Noreen was very polite, kind and expert person. Her handling with the patient and the way she was doing procedure was amazing. Highly recommended!",
    date: "Aug 2025",
  },
  {
    id: 21,
    name: "Mohsin Jameel",
    text: "Great experience. Dr Sahira Gul's treatments and expertise are phenomenal. Both in clinical Dermatology as well as Aesthetics. Always recommended for skin problems as well as Aesthetic issues of skin 💯💯👍🏽",
    date: "Oct 2025",
  },
  {
    id: 22,
    name: "Iftehar Said",
    text: "I was nervous about getting Botox but Dr. Sahira Gul made the whole process so easy. Hardly felt anything and my wrinkles are gone! Love the natural look.",
    date: "Oct 2025",
  },
];

// ============================================
// FAQ
// ============================================

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "What should I expect during my first visit?",
    answer:
      "During your first visit, Dr. Sahira Gul will conduct a comprehensive skin evaluation, discuss your concerns and goals, review your medical history, and develop a personalized treatment plan. She speaks English, Urdu, and Pashto for your convenience.",
  },
  {
    question: "What conditions does Dr. Sahira Gul treat?",
    answer:
      "Dr. Sahira treats a wide range of conditions including acne & acne scars, eczema, psoriasis, dermatitis, fungal infections, melasma, pigmentation, vitiligo, moles, warts, skin tags, hair loss, scalp disorders, skin allergies, and more.",
  },
  {
    question: "What laser treatments are available?",
    answer:
      "We offer CO2 Fractional Laser for skin resurfacing, Laser Hair Removal, and Picosure & Q-Switch Lasers for pigmentation and melasma treatment. Dr. Sahira will recommend the best laser option based on your specific skin concerns.",
  },
  {
    question: "Is PRP therapy effective for hair loss?",
    answer:
      "Yes, PRP (Platelet-Rich Plasma) therapy is highly effective for hair loss. Dr. Sahira uses your own blood platelets to stimulate hair follicles and promote natural hair growth. Multiple sessions may be needed for optimal results.",
  },
  {
    question: "Are the cosmetic procedures safe?",
    answer:
      "All cosmetic procedures including dermal fillers, microneedling, and chemical peels are performed by Dr. Sahira with over 11 years of experience. She uses premium products and follows strict safety protocols for the best results.",
  },
  {
    question: "How many sessions are needed for laser hair removal?",
    answer:
      "Typically, 6-8 sessions are required for permanent hair reduction, spaced 4-6 weeks apart. The exact number depends on your hair type, skin tone, and the treatment area. Dr. Sahira will create a customized treatment plan for you.",
  },
];

// ============================================
// SERVICE DETAIL PAGES DATA
// ============================================

export interface ServiceDetailData {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  benefits: string[];
  process: { step: number; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  duration: string;
  sessions: string;
  recovery: string;
}

export const SERVICE_DETAILS: Record<string, ServiceDetailData> = {
  "dermal-fillers": {
    title: "Dermal Fillers & Lip Augmentation",
    subtitle: "Restore volume and enhance your natural beauty",
    description:
      "Dermal fillers are injectable treatments that restore lost volume, smooth lines, soften creases, and enhance facial contours. Dr. Sahira Gul uses premium hyaluronic acid-based fillers to achieve natural-looking results that complement your unique features. Whether you want fuller lips, defined cheekbones, or a more youthful appearance, dermal fillers offer a safe and effective solution.",
    image: "/services/dermal-fillers-lip-augmentation.png",
    benefits: [
      "Immediate visible results",
      "Non-surgical with minimal downtime",
      "Natural-looking enhancement",
      "Reversible if needed",
      "Long-lasting results (6-18 months)",
      "Stimulates collagen production",
      "Customizable to your goals",
      "Safe and FDA-approved products",
    ],
    process: [
      {
        step: 1,
        title: "Consultation",
        description:
          "Dr. Sahira assesses your facial structure, discusses your goals, and creates a personalized treatment plan.",
      },
      {
        step: 2,
        title: "Preparation",
        description:
          "The treatment area is cleansed and a topical numbing cream is applied for comfort.",
      },
      {
        step: 3,
        title: "Injection",
        description:
          "Using fine needles or cannulas, the filler is precisely injected into targeted areas.",
      },
      {
        step: 4,
        title: "Aftercare",
        description:
          "You'll receive post-treatment instructions. Results are immediate with final results visible in 1-2 weeks.",
      },
    ],
    faqs: [
      {
        question: "How long do dermal fillers last?",
        answer:
          "Results typically last 6-18 months depending on the type of filler used, treatment area, and individual metabolism. Lip fillers generally last 6-9 months, while cheek fillers can last up to 18 months.",
      },
      {
        question: "Is the procedure painful?",
        answer:
          "Most patients experience minimal discomfort. We use topical numbing cream and many fillers contain lidocaine for added comfort during the procedure.",
      },
      {
        question: "What areas can be treated?",
        answer:
          "Common treatment areas include lips, cheeks, nasolabial folds (smile lines), marionette lines, under-eye hollows, jawline, and chin.",
      },
      {
        question: "Are there any side effects?",
        answer:
          "Common side effects include temporary swelling, redness, and bruising at injection sites. These typically resolve within a few days.",
      },
      {
        question: "When can I return to normal activities?",
        answer:
          "Most patients return to normal activities immediately. However, we recommend avoiding strenuous exercise, alcohol, and excessive sun exposure for 24-48 hours.",
      },
    ],
    duration: "30-60 minutes",
    sessions: "Single session",
    recovery: "Minimal (24-48 hours)",
  },
  "co2-fractional-laser": {
    title: "CO2 Fractional Laser",
    subtitle: "Advanced skin resurfacing for dramatic rejuvenation",
    description:
      "CO2 Fractional Laser is the gold standard in skin resurfacing treatments. This advanced technology creates microscopic channels in the skin, triggering the body's natural healing response and stimulating collagen production. Dr. Sahira Gul uses this powerful treatment to address acne scars, deep wrinkles, sun damage, and uneven skin texture with remarkable results.",
    image: "/services/CO2-fractional-laser.png",
    benefits: [
      "Significant improvement in skin texture",
      "Reduces deep wrinkles and fine lines",
      "Effective for acne scar treatment",
      "Tightens and firms the skin",
      "Improves skin tone and pigmentation",
      "Stimulates long-term collagen production",
      "Single treatment can produce dramatic results",
      "Customizable intensity levels",
    ],
    process: [
      {
        step: 1,
        title: "Consultation",
        description:
          "Dr. Sahira evaluates your skin concerns and determines if CO2 laser is the right treatment for you.",
      },
      {
        step: 2,
        title: "Preparation",
        description:
          "Skin is cleansed and numbing cream is applied. For deeper treatments, local anesthesia may be used.",
      },
      {
        step: 3,
        title: "Treatment",
        description:
          "The fractional laser is precisely applied to target areas, creating controlled micro-injuries.",
      },
      {
        step: 4,
        title: "Recovery",
        description:
          "Post-treatment care instructions are provided. Healing typically takes 5-10 days with proper skincare.",
      },
    ],
    faqs: [
      {
        question: "How many sessions do I need?",
        answer:
          "Many patients see significant improvement after just one session. However, depending on your skin concerns, 2-3 sessions spaced 4-6 weeks apart may be recommended for optimal results.",
      },
      {
        question: "What is the downtime?",
        answer:
          "Expect 5-10 days of recovery. Skin will be red and may peel as it heals. Most patients can return to work after 7-10 days with proper makeup coverage.",
      },
      {
        question: "Is CO2 laser suitable for all skin types?",
        answer:
          "CO2 laser works best on lighter skin tones. Dr. Sahira will assess your skin type during consultation and may recommend alternative treatments for darker skin tones.",
      },
      {
        question: "When will I see results?",
        answer:
          "Initial results are visible once healing is complete (2-3 weeks). Collagen remodeling continues for 3-6 months, with progressive improvement over time.",
      },
      {
        question: "How do I prepare for the treatment?",
        answer:
          "Avoid sun exposure, retinoids, and certain medications for 2 weeks before treatment. Dr. Sahira will provide detailed pre-treatment instructions.",
      },
    ],
    duration: "30-90 minutes",
    sessions: "1-3 sessions",
    recovery: "5-10 days",
  },
  "prp-therapy": {
    title: "PRP Therapy",
    subtitle: "Harness your body's natural healing power",
    description:
      "Platelet-Rich Plasma (PRP) therapy uses your own blood's growth factors to rejuvenate skin and stimulate hair growth. Dr. Sahira Gul offers PRP treatments for both facial rejuvenation (Vampire Facial) and hair restoration. This natural treatment harnesses your body's healing abilities for remarkable results without synthetic chemicals or surgery.",
    image: "/services/prp.png",
    benefits: [
      "100% natural using your own blood",
      "Stimulates collagen and elastin production",
      "Effective for hair loss treatment",
      "Improves skin texture and tone",
      "Reduces fine lines and wrinkles",
      "Minimal risk of allergic reactions",
      "No synthetic chemicals",
      "Long-lasting natural results",
    ],
    process: [
      {
        step: 1,
        title: "Blood Draw",
        description:
          "A small amount of blood is drawn from your arm, similar to a routine blood test.",
      },
      {
        step: 2,
        title: "Processing",
        description:
          "The blood is placed in a centrifuge to separate the platelet-rich plasma from other components.",
      },
      {
        step: 3,
        title: "Application",
        description:
          "The concentrated PRP is injected into the treatment area (scalp for hair loss or face for rejuvenation).",
      },
      {
        step: 4,
        title: "Recovery",
        description:
          "Minimal downtime required. Some redness and swelling may occur but typically resolves within 24-48 hours.",
      },
    ],
    faqs: [
      {
        question: "How many PRP sessions do I need?",
        answer:
          "For optimal results, we recommend 3-4 sessions spaced 4-6 weeks apart, followed by maintenance treatments every 6-12 months.",
      },
      {
        question: "When will I see results for hair loss?",
        answer:
          "Hair growth results typically become visible after 3-6 months as hair follicles are stimulated and new growth begins.",
      },
      {
        question: "Is PRP painful?",
        answer:
          "Discomfort is minimal. Topical numbing cream is applied before treatment. Most patients describe it as mild pinching sensations.",
      },
      {
        question: "Are there any side effects?",
        answer:
          "Since PRP uses your own blood, allergic reactions are extremely rare. Temporary redness, swelling, and mild bruising may occur.",
      },
      {
        question: "Who is a good candidate for PRP?",
        answer:
          "PRP is suitable for most adults looking to improve skin quality or experiencing early to moderate hair thinning. Dr. Sahira will assess your suitability during consultation.",
      },
    ],
    duration: "45-60 minutes",
    sessions: "3-4 sessions recommended",
    recovery: "Minimal (24-48 hours)",
  },
  "exosome-therapy": {
    title: "Exosome Applications",
    subtitle: "Next-generation regenerative treatment",
    description:
      "Exosome therapy represents the cutting edge of regenerative medicine. These cell-derived vesicles contain powerful growth factors, proteins, and genetic material that communicate with cells to promote healing and rejuvenation. Dr. Sahira Gul offers exosome treatments for advanced skin rejuvenation, hair restoration, and enhanced healing after procedures.",
    image: "/services/exosome.png",
    benefits: [
      "Cutting-edge regenerative technology",
      "Enhances cellular communication",
      "Powerful anti-aging effects",
      "Accelerates healing and recovery",
      "Effective for hair restoration",
      "Improves skin texture and elasticity",
      "Can be combined with other treatments",
      "No risk of rejection",
    ],
    process: [
      {
        step: 1,
        title: "Consultation",
        description:
          "Dr. Sahira evaluates your concerns and determines if exosome therapy is right for your goals.",
      },
      {
        step: 2,
        title: "Preparation",
        description:
          "The treatment area is cleansed and prepared. Numbing may be applied for comfort.",
      },
      {
        step: 3,
        title: "Application",
        description:
          "Exosomes are applied through micro-injections, microneedling, or topically depending on the treatment area.",
      },
      {
        step: 4,
        title: "Recovery",
        description:
          "Minimal downtime with some redness possible. Results develop progressively over weeks.",
      },
    ],
    faqs: [
      {
        question: "What are exosomes?",
        answer:
          "Exosomes are tiny vesicles released by cells that carry proteins, growth factors, and genetic material. They help cells communicate and promote regeneration and healing.",
      },
      {
        question: "How is exosome therapy different from PRP?",
        answer:
          "While PRP uses growth factors from your own blood, exosomes contain a more concentrated and diverse array of regenerative factors that can produce more powerful results.",
      },
      {
        question: "How many sessions are needed?",
        answer:
          "Typically 2-4 sessions are recommended, spaced 3-4 weeks apart. Maintenance treatments may be suggested based on your results.",
      },
      {
        question: "When will I see results?",
        answer:
          "Some improvement may be noticed within days, but optimal results develop over 2-3 months as cellular regeneration occurs.",
      },
      {
        question: "Can exosomes be combined with other treatments?",
        answer:
          "Yes! Exosomes work excellently when combined with microneedling, PRP, or laser treatments to enhance and accelerate results.",
      },
    ],
    duration: "30-60 minutes",
    sessions: "2-4 sessions",
    recovery: "Minimal",
  },
  "laser-hair-removal": {
    title: "Laser Hair Removal",
    subtitle: "Permanent hair reduction for smooth, carefree skin",
    description:
      "Laser hair removal offers a long-term solution to unwanted hair. Dr. Sahira Gul uses advanced laser technology that targets hair follicles while protecting surrounding skin. This safe and effective treatment can be used on virtually any body area, providing smooth, hair-free skin with lasting results.",
    image: "/services/laser-hair-removal.png",
    benefits: [
      "Permanent hair reduction",
      "Suitable for most body areas",
      "Precise targeting of hair follicles",
      "Minimal discomfort",
      "No more ingrown hairs",
      "Saves time and money long-term",
      "Smooth, silky skin",
      "Safe for various skin types",
    ],
    process: [
      {
        step: 1,
        title: "Consultation",
        description:
          "Dr. Sahira assesses your skin and hair type to determine the best laser settings and treatment plan.",
      },
      {
        step: 2,
        title: "Preparation",
        description:
          "Treatment area should be shaved 24 hours before. Avoid sun exposure and tanning.",
      },
      {
        step: 3,
        title: "Treatment",
        description:
          "The laser is applied to the treatment area, targeting hair follicles with precise light pulses.",
      },
      {
        step: 4,
        title: "Aftercare",
        description:
          "Apply soothing cream as directed. Avoid sun exposure and follow post-treatment care instructions.",
      },
    ],
    faqs: [
      {
        question: "How many sessions do I need?",
        answer:
          "Most patients need 6-8 sessions spaced 4-6 weeks apart for optimal results. This varies based on hair color, thickness, and treatment area.",
      },
      {
        question: "Is laser hair removal permanent?",
        answer:
          "Laser hair removal provides permanent hair reduction. Most patients experience 80-90% reduction after completing their treatment course. Some maintenance sessions may be needed.",
      },
      {
        question: "Does it hurt?",
        answer:
          "Most patients describe the sensation as a rubber band snapping against the skin. Cooling technology and numbing options are available for comfort.",
      },
      {
        question: "What areas can be treated?",
        answer:
          "Common areas include face, underarms, arms, legs, bikini area, back, and chest. Almost any area with unwanted hair can be treated.",
      },
      {
        question: "How should I prepare for treatment?",
        answer:
          "Shave the area 24 hours before, avoid sun exposure for 2 weeks, and discontinue waxing or plucking 4 weeks before treatment.",
      },
    ],
    duration: "15-60 minutes (varies by area)",
    sessions: "6-8 sessions",
    recovery: "None",
  },
  "picosure-laser": {
    title: "Picosure & Q-Switch Lasers",
    subtitle: "Advanced solutions for pigmentation and tattoo removal",
    description:
      "Picosure and Q-Switch lasers represent the most advanced technology for treating pigmentation, melasma, and tattoo removal. Dr. Sahira Gul uses these precision lasers to break down unwanted pigment and ink particles without damaging surrounding skin. Whether you're dealing with stubborn melasma, sun spots, or unwanted tattoos, these lasers offer effective solutions.",
    image: "/services/picosure-Q-switch-lasers.png",
    benefits: [
      "Effective for stubborn pigmentation",
      "Treats melasma and sun damage",
      "Removes unwanted tattoos",
      "Minimal downtime",
      "Suitable for various skin tones",
      "Precise targeting of pigment",
      "Stimulates collagen production",
      "Faster results than traditional lasers",
    ],
    process: [
      {
        step: 1,
        title: "Consultation",
        description:
          "Dr. Sahira evaluates your pigmentation or tattoo and recommends the appropriate laser and treatment plan.",
      },
      {
        step: 2,
        title: "Preparation",
        description:
          "Skin is cleansed and protective eyewear is provided. Numbing may be applied for comfort.",
      },
      {
        step: 3,
        title: "Treatment",
        description:
          "The laser delivers ultra-short pulses to break down pigment particles without harming surrounding tissue.",
      },
      {
        step: 4,
        title: "Recovery",
        description:
          "Mild redness and darkening of treated spots is normal. Follow aftercare instructions for optimal results.",
      },
    ],
    faqs: [
      {
        question: "How many sessions for pigmentation?",
        answer:
          "Most pigmentation concerns require 3-6 sessions spaced 4-6 weeks apart. Melasma may require ongoing maintenance treatments.",
      },
      {
        question: "How many sessions for tattoo removal?",
        answer:
          "Tattoo removal typically requires 6-12 sessions depending on ink colors, depth, and age of the tattoo.",
      },
      {
        question: "Is the treatment painful?",
        answer:
          "Patients describe the sensation as similar to a rubber band snap. Numbing cream and cooling are used for comfort.",
      },
      {
        question: "What's the difference between Picosure and Q-Switch?",
        answer:
          "Picosure uses picosecond technology (faster pulses) which is more effective for certain pigments and colors. Q-Switch is excellent for general pigmentation. Dr. Sahira will recommend the best option.",
      },
      {
        question: "Are there any risks?",
        answer:
          "When performed by an experienced practitioner like Dr. Sahira, risks are minimal. Temporary redness, swelling, and darkening of pigmented spots may occur.",
      },
    ],
    duration: "15-45 minutes",
    sessions: "3-12 sessions (varies)",
    recovery: "1-7 days",
  },
  "acne-treatment": {
    title: "Acne & Skin Conditions",
    subtitle: "Comprehensive solutions for clear, healthy skin",
    description:
      "Acne and various skin conditions can significantly impact confidence and quality of life. Dr. Sahira Gul offers comprehensive treatment plans that address the root causes of skin issues, not just symptoms. From active acne to stubborn scars, eczema to psoriasis, our personalized approach combines medical expertise with advanced treatments for lasting results.",
    image: "/services/acne-skin-conditions.png",
    benefits: [
      "Personalized treatment plans",
      "Addresses root causes",
      "Combines medical and aesthetic treatments",
      "Reduces acne scars",
      "Controls active breakouts",
      "Treats various skin conditions",
      "Long-term skin health focus",
      "Expert dermatological care",
    ],
    process: [
      {
        step: 1,
        title: "Diagnosis",
        description:
          "Dr. Sahira thoroughly examines your skin, reviews your history, and identifies the underlying causes.",
      },
      {
        step: 2,
        title: "Treatment Plan",
        description:
          "A customized plan is created combining topical treatments, oral medications, and procedures as needed.",
      },
      {
        step: 3,
        title: "Treatment",
        description:
          "Treatments may include chemical peels, mesotherapy, laser therapy, or medical-grade skincare.",
      },
      {
        step: 4,
        title: "Maintenance",
        description:
          "Ongoing care plan and skincare regimen to maintain results and prevent recurrence.",
      },
    ],
    faqs: [
      {
        question: "What causes acne?",
        answer:
          "Acne is caused by a combination of factors including excess oil production, clogged pores, bacteria, hormones, and inflammation. Dr. Sahira identifies your specific triggers.",
      },
      {
        question: "How long until I see improvement?",
        answer:
          "Some improvement may be seen within 2-4 weeks, but significant results typically take 2-3 months of consistent treatment.",
      },
      {
        question: "Can acne scars be treated?",
        answer:
          "Yes! We offer multiple scar treatments including chemical peels, microneedling, PRP, and laser therapy to improve skin texture.",
      },
      {
        question: "What skin conditions do you treat?",
        answer:
          "We treat acne, eczema, psoriasis, rosacea, fungal infections, dermatitis, vitiligo, and many other skin conditions.",
      },
      {
        question: "Will my acne come back?",
        answer:
          "With proper treatment and maintenance skincare, acne can be effectively controlled. Dr. Sahira provides long-term care plans to prevent recurrence.",
      },
    ],
    duration: "30-60 minutes",
    sessions: "Varies by condition",
    recovery: "Minimal to none",
  },
  hydrafacial: {
    title: "Hydrafacial & Chemical Peels",
    subtitle: "Deep cleansing for radiant, glowing skin",
    description:
      "Hydrafacial and chemical peels are powerful treatments for achieving clear, radiant skin. Hydrafacial uses patented technology to cleanse, extract, and hydrate skin simultaneously, while chemical peels use carefully selected acids to exfoliate and renew. Dr. Sahira Gul customizes these treatments to address your specific skin concerns and goals.",
    image: "/services/hydrafacial-chemical-peels.png",
    benefits: [
      "Deep cleansing and exfoliation",
      "Instantly brighter skin",
      "Reduces fine lines and wrinkles",
      "Minimizes pore appearance",
      "Evens skin tone",
      "No downtime (Hydrafacial)",
      "Treats acne and congestion",
      "Suitable for all skin types",
    ],
    process: [
      {
        step: 1,
        title: "Consultation",
        description:
          "Dr. Sahira assesses your skin and recommends the best treatment option for your concerns.",
      },
      {
        step: 2,
        title: "Cleansing",
        description: "Skin is thoroughly cleansed and prepared for treatment.",
      },
      {
        step: 3,
        title: "Treatment",
        description:
          "Hydrafacial: Cleanse, extract, hydrate in one session. Chemical Peel: Application of customized peel solution.",
      },
      {
        step: 4,
        title: "Finishing",
        description:
          "Serums and moisturizers are applied. Post-care instructions provided for peels.",
      },
    ],
    faqs: [
      {
        question: "What's the difference between Hydrafacial and chemical peels?",
        answer:
          "Hydrafacial is a gentle, no-downtime treatment that cleanses and hydrates. Chemical peels provide deeper exfoliation with some peeling and recovery time depending on strength.",
      },
      {
        question: "How often should I get a Hydrafacial?",
        answer:
          "For optimal results, we recommend monthly Hydrafacials. They can also be done before special events for instant glow.",
      },
      {
        question: "What types of chemical peels do you offer?",
        answer:
          "We offer superficial, medium, and deep peels including glycolic, salicylic, TCA, and combination peels tailored to your needs.",
      },
      {
        question: "Is there downtime?",
        answer:
          "Hydrafacial has no downtime. Chemical peel recovery varies: superficial (1-3 days), medium (5-7 days), deep (10-14 days).",
      },
      {
        question: "Can I wear makeup after treatment?",
        answer:
          "After Hydrafacial, yes immediately. After chemical peels, wait until peeling is complete and skin has healed.",
      },
    ],
    duration: "30-60 minutes",
    sessions: "Monthly (Hydrafacial) / As needed (Peels)",
    recovery: "None to 14 days",
  },
  microneedling: {
    title: "Microneedling & Dermapen",
    subtitle: "Stimulate your skin's natural healing response",
    description:
      "Microneedling, also known as collagen induction therapy, uses tiny needles to create controlled micro-injuries that trigger the skin's natural healing process. Dr. Sahira Gul uses advanced Dermapen technology for precise, comfortable treatments that improve skin texture, reduce scars, and promote youthful, radiant skin.",
    image: "/services/microneedling-dermapen.png",
    benefits: [
      "Stimulates collagen production",
      "Reduces acne scars",
      "Improves skin texture",
      "Minimizes fine lines",
      "Reduces pore size",
      "Enhances product absorption",
      "Safe for all skin types",
      "Natural results over time",
    ],
    process: [
      {
        step: 1,
        title: "Consultation",
        description:
          "Dr. Sahira evaluates your skin concerns and creates a customized treatment plan.",
      },
      {
        step: 2,
        title: "Preparation",
        description:
          "Skin is cleansed and numbing cream is applied for 20-30 minutes.",
      },
      {
        step: 3,
        title: "Treatment",
        description:
          "The Dermapen is moved across the skin, creating controlled micro-channels at the appropriate depth.",
      },
      {
        step: 4,
        title: "Recovery",
        description:
          "Healing serums are applied. Skin will be red for 24-72 hours, similar to a sunburn.",
      },
    ],
    faqs: [
      {
        question: "How many sessions do I need?",
        answer:
          "Most patients benefit from 3-6 sessions spaced 4-6 weeks apart. Maintenance sessions every 3-6 months help sustain results.",
      },
      {
        question: "Is microneedling painful?",
        answer:
          "With topical numbing cream, most patients experience minimal discomfort, often describing it as a slight vibrating sensation.",
      },
      {
        question: "What can microneedling treat?",
        answer:
          "Microneedling effectively treats acne scars, fine lines, large pores, stretch marks, uneven skin texture, and dull skin.",
      },
      {
        question: "When will I see results?",
        answer:
          "Initial improvement is visible within 1-2 weeks. Collagen remodeling continues for 3-6 months with progressive improvement.",
      },
      {
        question: "Can I combine microneedling with other treatments?",
        answer:
          "Yes! Microneedling works excellently with PRP, exosomes, and growth factor serums for enhanced results.",
      },
    ],
    duration: "45-60 minutes",
    sessions: "3-6 sessions",
    recovery: "2-3 days",
  },
  cryotherapy: {
    title: "Cryotherapy & Electrocautery",
    subtitle: "Precise removal of skin growths and lesions",
    description:
      "Cryotherapy and electrocautery are effective methods for removing unwanted skin growths, warts, skin tags, and benign lesions. Dr. Sahira Gul uses these precise techniques to safely remove skin irregularities with minimal scarring and quick healing times.",
    image: "/services/cryotherapy-electrocautery.png",
    benefits: [
      "Quick and effective removal",
      "Minimal scarring",
      "Treats multiple lesions in one session",
      "No stitches required",
      "Fast healing time",
      "Safe and precise",
      "Immediate results",
      "Cost-effective treatment",
    ],
    process: [
      {
        step: 1,
        title: "Examination",
        description:
          "Dr. Sahira examines the growth to determine the best removal method and rule out any concerns.",
      },
      {
        step: 2,
        title: "Preparation",
        description:
          "Area is cleansed. Local anesthesia may be applied for larger lesions.",
      },
      {
        step: 3,
        title: "Removal",
        description:
          "Cryotherapy: Liquid nitrogen freezes the growth. Electrocautery: Electrical current removes the tissue.",
      },
      {
        step: 4,
        title: "Aftercare",
        description:
          "Wound care instructions provided. The area heals naturally over 1-3 weeks.",
      },
    ],
    faqs: [
      {
        question: "What can be removed?",
        answer:
          "We can remove warts, skin tags, seborrheic keratoses, moles (after evaluation), small cysts, and various benign skin growths.",
      },
      {
        question: "Is the procedure painful?",
        answer:
          "Cryotherapy causes a brief stinging/burning sensation. Electrocautery is performed with local anesthesia for comfort.",
      },
      {
        question: "Will it leave a scar?",
        answer:
          "Scarring is typically minimal. Proper aftercare helps ensure optimal healing with minimal marking.",
      },
      {
        question: "How long does healing take?",
        answer:
          "Most treated areas heal within 1-3 weeks. A small scab may form and naturally fall off.",
      },
      {
        question: "Can the growth come back?",
        answer:
          "Most growths are permanently removed. However, you may develop new growths in other areas over time, which can also be treated.",
      },
    ],
    duration: "15-30 minutes",
    sessions: "Usually single session",
    recovery: "1-3 weeks",
  },
};

// Slug mapping for service detail pages
export const SERVICE_SLUG_MAP: Record<string, string> = {
  "dermal-fillers": "dermal-fillers",
  "co2-fractional-laser": "co2-fractional-laser",
  "prp-therapy": "prp-therapy",
  "exosome-therapy": "exosome-therapy",
  "laser-hair-removal": "laser-hair-removal",
  "picosure-laser": "picosure-laser",
  "acne-treatment": "acne-treatment",
  hydrafacial: "hydrafacial",
  microneedling: "microneedling",
  cryotherapy: "cryotherapy",
};

