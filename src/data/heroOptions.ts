export const HERO_OPTIONS = [
  { n: 1, name: "Sky carousel", summary: "Framed open sky with a 3D carousel of course cards.", tone: "dark" },
  { n: 2, name: "London at dusk", summary: "Brighter Thames view with a cycling course showcase.", tone: "dark" },
  { n: 3, name: "Chef poster", summary: "Giant condensed type behind a chef portrait on gold.", tone: "light" },
  { n: 4, name: "Expanding panels", summary: "Six photo panels that open when you pick a course.", tone: "dark" },
  { n: 5, name: "Boarding pass", summary: "Cruise liner scene with a boarding-pass course picker.", tone: "dark" },
  { n: 6, name: "Bento grid", summary: "Headline, photos, stats and a graduate quote in one grid.", tone: "light" },
  { n: 7, name: "Grand hotel arches", summary: "Arched windows and fine serif type for a luxury feel.", tone: "dark" },
  { n: 8, name: "Photo headline", summary: "Oversized headline with photos set between the words.", tone: "light" },
  { n: 9, name: "Course finder", summary: "Pick a goal and see the matching course right away.", tone: "light" },
  { n: 10, name: "Moving gallery", summary: "Tilted columns of photos scrolling beside the headline.", tone: "dark" },
  { n: 11, name: "Global orbit", summary: "Courses orbiting a globe, with a live course detail card.", tone: "dark" },
  { n: 12, name: "Tasting menu", summary: "Courses laid out like a restaurant menu with previews.", tone: "light" },
  { n: 13, name: "Career ribbon", summary: "A winding gold path linking photos from class to career.", tone: "light" },
].map((o) => ({ ...o, href: `/hero${o.n}`, thumb: `/images/heroes/previews/option-${o.n}.jpg` }));

export const HERO_COURSES = [
  {
    id: "culinary", name: "Culinary", full: "Diploma in Culinary Skills", award: "CTH Level 2 Diploma", months: 6,
    goal: "Become a chef", role: "Commis Chef", entry: "Class 10 or 12",
    copy: "Knife skills, mother sauces, seafood cookery and fine dining plating.",
    skills: ["Knife skills", "Mother sauces", "Seafood cookery"],
    image: "/images/courses/culinary-skills.jpg", pos: "60% 20%", href: "/courses/diploma-in-culinary-skills",
  },
  {
    id: "pastry", name: "Patisserie", full: "Diploma in Patisserie & Confectionery", award: "CTH Level 2 Diploma", months: 6,
    goal: "Bake professionally", role: "Pastry Chef", entry: "Class 10, age 16+",
    copy: "Viennoiserie, chocolate tempering, entremets and cake finishing.",
    skills: ["Viennoiserie", "Chocolate work", "Entremets"],
    image: "/images/courses/patisserie-skills.jpg", pos: "60% 20%", href: "/courses/diploma-in-patisserie-and-confectionery-skills",
  },
  {
    id: "cruise", name: "Cruise", full: "Diploma in Cruise Hospitality", award: "CTH Level 2 Diploma", months: 6,
    goal: "Work at sea", role: "Guest Service Associate", entry: "Class 10",
    copy: "Onboard dining, housekeeping standards, guest protocol and maritime safety.",
    skills: ["Onboard dining", "Guest protocol", "Maritime safety"],
    image: "/images/courses/cruise-hospitality.jpg", pos: "64% 50%", href: "/courses/diploma-in-cruise-hospitality-services",
  },
  {
    id: "bar", name: "Bartending", full: "Professional Bartending Skills", award: "CTH Level 2 Certificate", months: 3,
    goal: "Run a bar", role: "Mixologist", entry: "Class 10",
    copy: "Classic and modern mixology, wines and spirits, and bar setup.",
    skills: ["Mixology", "Wines & spirits", "Bar setup"],
    image: "/images/courses/bartending-skills.jpg", pos: "55% 20%", href: "/courses/certificate-in-professional-bartending-skills",
  },
  {
    id: "service", name: "Front of House", full: "Restaurant Front of House Service", award: "CTH Level 2 Certificate", months: 3,
    goal: "Host guests", role: "Fine Dining Server", entry: "Class 10 or 12",
    copy: "Table setting, wine service, banquets and guest communication.",
    skills: ["Table setting", "Wine service", "Banquets"],
    image: "/images/courses/front-of-house.jpg", pos: "72% 20%", href: "/courses/certificate-in-restaurant-front-of-house-service",
  },
  {
    id: "basics", name: "Basic Cookery", full: "Award in Basic Cookery Skills", award: "CTH Level 1 Award", months: 1,
    goal: "Start from scratch", role: "Trainee Cook", entry: "Age 15+ or Class 10",
    copy: "Knife safety, food prep, core stocks and kitchen hygiene.",
    skills: ["Knife safety", "Food prep", "Kitchen hygiene"],
    image: "/images/courses/basic-cookery.jpg", pos: "50% 20%", href: "/courses/award-in-basic-cookery-skills",
  },
];

export const enrollHref = (href: string) => `/enroll?course=${href.split("/").pop()}`;
export const monthsLabel = (m: number) => `${m} month${m > 1 ? "s" : ""}`;

export const GRADUATES = [
  { name: "Brendon Francis Monteiro", course: "Culinary Skills", image: "/testinomials/BRENDON.jpg", face: "/images/heroes/face-brendon.jpg", quote: "The hands-on commercial kitchen training in Goa gave me complete confidence in classical techniques, knife precision, and brigade discipline—culminating in my official CTH UK Diploma." },
  { name: "Suzana John", course: "Patisserie & Confectionery", image: "/testinomials/SUZANA.jpg", face: "/images/heroes/face-suzana.jpg", quote: "Learning European pastry techniques, artisan baking, and plated desserts in small batches helped me master every skill needed for luxury patisserie kitchens." },
  { name: "Ruchira Vijay Parab", course: "Culinary Skills", image: "/testinomials/RUCHIRA.jpg", face: "/images/heroes/face-ruchira.jpg", quote: "Daily practical sessions with experienced chef mentors and UK-standard assessments transformed my passion for cooking into an internationally recognized hospitality qualification." },
  { name: "Deepkumari Kusari", course: "Patisserie & Confectionery", image: "/testinomials/DEEPKUMARI.jpg", face: "/images/heroes/face-deepkumari.jpg", quote: "Earning an Ofqual-regulated CTH diploma from the UK is a proud milestone in my career." },
];

export const WHATSAPP = "https://wa.me/918329208271?text=Hi%20Excellence%20Education%20Academy,%20I%20am%20interested%20in%20your%20culinary%20and%20hospitality%20courses.";

const shot = (id: string) => `/testinomials/Copy%20of%20ASH${id}.jpg`;
export const CAMPUS = {
  plating: shot("09990"), garnish: shot("09987"), mentor: shot("09972"), piping: shot("09978"),
  graduates: shot("09981"), kitchen: shot("09965"), bar: shot("09930"),
};
export const VISIT = "/contact#admissions";
