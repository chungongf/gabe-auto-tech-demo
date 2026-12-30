export const SITE = {
  name: "Gabe Auto Tech",
  tagline: "Independent auto repair shop",
  addressLine: "2441 S Orange Blossom Trail",
  cityStateZip: "Apopka, FL 32703",
  addressFull: "2441 S Orange Blossom Trail, Apopka, FL 32703",
  phoneDisplay: "(407) 445-6061",
  phoneTel: "+14074456061",
  email: "gabeautotech@aol.com",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=2441+S+Orange+Blossom+Trail+Apopka+FL+32703",
  mapsEmbed:
    "https://maps.google.com/maps?q=2441+S+Orange+Blossom+Trail+Apopka+FL+32703&z=15&output=embed",
  siteUrl: "https://chungongf.github.io/gabe-auto-tech-demo/",
  ogImage: "https://chungongf.github.io/gabe-auto-tech-demo/images/og-preview.webp",
  title: "Gabe Auto Tech | Auto Repair in Apopka, FL",
  description:
    "Auto repair, diagnostics and maintenance in Apopka, FL at 2441 S Orange Blossom Trail. Call Gabe Auto Tech at (407) 445-6061 or request an appointment online.",
  demoBanner:
    "Independent Website Demonstration Concept — Prepared for Gabe Auto Tech (Apopka, FL) • Not an official or live business website",
  footerDisclaimer:
    "This is an independent demonstration concept and is not affiliated with or endorsed by Gabe Auto Tech. Services, hours and imagery are placeholders to confirm with the owner.",
  servicesLabel: "Sample Service List — To Be Confirmed with Owner",
  hoursLabel: "Sample Hours — To Be Confirmed",
  serviceAreaLabel: "Service area — to be confirmed with owner",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/appointment/", label: "Appointment" },
  { href: "/contact/", label: "Contact" },
] as const;

export const SERVICE_AREA = [
  "Apopka",
  "Ocoee",
  "Winter Garden",
  "Altamonte Springs",
  "Wekiva Springs",
  "Mount Dora",
  "Northwest Orange County",
] as const;

export const SAMPLE_HOURS = [
  { day: "Monday", hours: "8:00 AM – 5:30 PM" },
  { day: "Tuesday", hours: "8:00 AM – 5:30 PM" },
  { day: "Wednesday", hours: "8:00 AM – 5:30 PM" },
  { day: "Thursday", hours: "8:00 AM – 5:30 PM" },
  { day: "Friday", hours: "8:00 AM – 5:30 PM" },
  { day: "Saturday", hours: "8:00 AM – 12:00 PM" },
  { day: "Sunday", hours: "Closed" },
] as const;

export const SERVICES = [
  {
    slug: "diagnostics",
    title: "Check Engine & Diagnostics",
    summary:
      "Warning lights, unusual noises, and drivability concerns start with a careful diagnostic conversation.",
    image: "/images/service-diagnostics.webp",
    imageAlt: "Placeholder photo of a diagnostic scan tool connected in a vehicle cabin",
  },
  {
    slug: "brakes",
    title: "Brakes",
    summary:
      "Inspection and repair for pads, rotors, fluid, and related brake-system concerns.",
    image: "/images/service-brakes.webp",
    imageAlt: "Placeholder photo of a vehicle brake rotor and caliper",
  },
  {
    slug: "oil",
    title: "Oil Changes & Maintenance",
    summary:
      "Routine maintenance visits that keep fluids, filters, and wear items on a clear schedule.",
    image: "/images/service-oil.webp",
    imageAlt: "Placeholder photo of motor oil being poured during a maintenance visit",
  },
  {
    slug: "ac",
    title: "A/C & Cooling",
    summary:
      "Help with cabin cooling, overheating, coolant leaks, and related climate or cooling issues.",
    image: "/images/service-ac.webp",
    imageAlt: "Placeholder photo of automotive air-conditioning service gauges",
  },
  {
    slug: "suspension",
    title: "Suspension & Steering",
    summary:
      "Evaluation of ride quality, pulling, vibration, and steering feel before any repair plan.",
    image: "/images/service-suspension.webp",
    imageAlt: "Placeholder photo of a vehicle suspension strut and coil spring",
  },
  {
    slug: "electrical",
    title: "Electrical & Battery",
    summary:
      "Starting, charging, lighting, and electrical concerns checked before parts are recommended.",
    image: "/images/service-electrical.webp",
    imageAlt: "Placeholder photo of a vehicle battery with jumper cables attached",
  },
  {
    slug: "engine",
    title: "Engine Repair",
    summary:
      "Engine performance issues reviewed with diagnostics first, then a clear repair plan.",
    image: "/images/service-engine.webp",
    imageAlt: "Placeholder photo of a technician inspecting an open engine bay",
  },
  {
    slug: "tires",
    title: "Tires & Alignment",
    summary:
      "Tire wear, replacement, and alignment concerns that affect handling and tire life.",
    image: "/images/service-tires.webp",
    imageAlt: "Placeholder photo of a tire being positioned in a repair shop",
  },
] as const;

export const SERVICE_OPTIONS = SERVICES.map((service) => service.title);

export const WARNING_SIGNS = [
  "Check-engine or other dashboard warning lights stay on",
  "Squealing, grinding, or a soft pedal when braking",
  "The vehicle pulls, vibrates, or wanders while driving",
  "The engine cranks slowly or the battery will not hold a charge",
  "Cabin air stays warm, or the temperature gauge climbs",
  "Fluid spots appear under the vehicle after it is parked",
  "The ride feels harsh, bouncy, or uneven over bumps",
  "Tires show uneven wear or the steering wheel sits off-center",
] as const;
