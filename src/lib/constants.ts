export const SITE = {
  name: "The Wellness Club Gym Xpress",
  short: "Wellness Club Gym Xpress",
  logo: "https://wellnessclub.co.in/wp-content/uploads/2025/08/cropped-Wellness-Gym-Xpress-Logo-01-1-1-1.png",
  heroImage:
    "https://wellnessclub.co.in/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-08-at-12.36.16-400x265.jpeg",
  defaultGymImage:
    "https://wellnessclub.co.in/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-08-at-12.55.56-400x265.jpeg",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/location", label: "Find a Gym" },
  { href: "/franchise", label: "Franchise" },
  { href: "/training", label: "Training" },
  { href: "/why-join-us", label: "Why Join Us" },
  { href: "/add-listing/places", label: "Add Listing" },
];

export const GALLERY = [
  "https://wellnessclub.co.in/wp-content/uploads/2021/06/blog-8.jpg",
  "https://wellnessclub.co.in/wp-content/uploads/2021/06/blog-4.jpg",
  "https://wellnessclub.co.in/wp-content/uploads/2021/06/blog-1.jpg",
  "https://wellnessclub.co.in/wp-content/uploads/2021/06/blog-5.jpg",
  "https://wellnessclub.co.in/wp-content/uploads/2021/06/blog-3.jpg",
  "https://wellnessclub.co.in/wp-content/uploads/2021/06/blog-2.jpg",
];

export const BUDGETS = [
  "Below ₹25 Lakh",
  "₹25 – 50 Lakh",
  "₹50 Lakh – 1 Crore",
  "Above ₹1 Crore",
  "Not sure yet",
];

export const FACILITY_OPTIONS = [
  "Cardio Zone",
  "Strength Zone",
  "Free Weights",
  "Yoga Studio",
  "Pilates",
  "Personal Training",
  "Locker Room",
  "Showers",
  "Parking",
  "Security",
];

export const FRANCHISE_STEPS = [
  { t: "Submit Enquiry", d: "Fill in the enquiry form with your details and preferred location." },
  { t: "Consultation", d: "Our franchise team contacts you to discuss the model and answer questions." },
  { t: "Location Selection", d: "Choose and evaluate the right location for your gym." },
  { t: "Agreement", d: "Review and sign the franchise agreement." },
  { t: "Gym Setup", d: "Set up the gym with guidance from our team." },
  { t: "Launch Your Gym", d: "Open your doors and welcome your first members." },
];

export const WHY_FRANCHISE = [
  { t: "Business Opportunity", d: "Join a growing gym franchise network across India and Nepal." },
  { t: "Training Support", d: "Guidance and training so your team is ready for day one." },
  { t: "Marketing Support", d: "Help promoting your gym and attracting members." },
  { t: "Operational Guidance", d: "Practical support on running the gym day to day." },
  { t: "Franchise Expansion", d: "Grow with the brand, including opportunities to own more than one gym." },
];

export const PILLARS = [
  { t: "Support", d: "A member-first team that helps you at every step of your fitness journey." },
  { t: "Convenience", d: "Gyms designed for easy access, so training fits into your routine." },
  { t: "Tools & Training", d: "Modern equipment and structured programs for every level." },
  { t: "Community", d: "Positivity, passion and progress, shared with people who push each other forward." },
];

export const EQUIPMENT = [
  "Treadmills",
  "Exercise Cycles",
  "Stair Climbers",
  "Rowing Machines",
  "Free Weights",
  "Cable Crossovers",
  "Kettlebells",
];
export const LIFESTYLE = [
  "Personal Training",
  "Team Workouts",
  "Spinning Classes",
  "Zumba",
  "Cardio Classes",
  "Yoga",
];
export const SERVICES = [
  "Gym Access",
  "Security",
  "Parking",
  "Private Restrooms",
  "Showers",
  "Wellness Programs",
];
