export const BRAND_NAME = "PlumbFix";

export const CONTACT = {
  phoneDisplay: "(555) 000-0000",
  phoneHref: "tel:+15550000000",
  email: "hello@plumbfix.com",
  emailHref: "mailto:hello@plumbfix.com",
  address: "350 7 Avenue SW, Calgary, AB T2P 3N9, Canada",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=350+7+Avenue+SW+Calgary+AB+T2P+3N9+Canada",
} as const;

export const SITE_CONTENT = {
  brandName: BRAND_NAME,
  logo: {
    src: "/images/PviIQqeZCQk7PruYq6d23LutIUg.svg",
    alt: `${BRAND_NAME} logo`,
    width: 150,
    height: 31,
  },
  seo: {
    title: `${BRAND_NAME} | Reliable local plumbers for every home`,
    description:
      "Licensed plumbers for leaks, clogs, water heaters and repipes. You get a flat price before we start and a 1 year warranty on every repair.",
  },
  nav: {
    links: [
      { label: "Home", href: "#hero" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Contact", href: "#contact" },
    ],
    ctaLabel: "Contact us",
    ctaHref: "#contact",
  },
  floatingWidget: {
    avatar: "/images/bZ9rs0cQ2k5hufb7H0rXGTuKys.jpg",
    title: "Call a plumber",
    subtitle: "Online 24/7",
    href: CONTACT.phoneHref,
  },
  hero: {
    skyImage: "/images/q0RWL7iXnp6qnwyIPUDoJOOVQ.png",
    vanImage: "/images/bwRaWBZOOerhdM6wUPUD11eYDQ.webp",
    vanAlt: `${BRAND_NAME} service van with open tool shelves and smiling licensed plumber`,
    badgeChip: "24/7",
    badgeText: "Emergency plumbers on call",
    heading: "Plumbing fixed today, done right the first time",
    paragraph:
      "Licensed plumbers for leaks, clogs, water heaters and repipes. You get a flat price before we start and a 1 year warranty on every repair.",
    primaryCta: {
      label: "Book a plumber",
      href: "#contact",
    },
    secondaryCta: {
      label: `Call ${CONTACT.phoneDisplay}`,
      href: CONTACT.phoneHref,
    },
  },
  logos: {
    heading: "Trusted Home Service Professionals",
    items: [
      { src: "/images/mzO33jOGZ2kFTOb8RDrM7zYHIg.svg", alt: "Partner brand 1" },
      { src: "/images/fLfFG04FyCuuwjOnSXhU9AfMuA.svg", alt: "Partner brand 2" },
      { src: "/images/w6ur7mCbecnxjPpJRUSb4lTPpY.svg", alt: "Partner brand 3" },
      { src: "/images/GFx5Z5si5o4nnsPwySbFwdB8.svg", alt: "Partner brand 4" },
      { src: "/images/tuGt1ShDCCMJK51rciaYh8aezY.svg", alt: "Partner brand 5" },
      { src: "/images/A01KQilKR45cJ9BjDVqLYFnHfA.svg", alt: "Partner brand 6" },
    ],
  },
  about: {
    tag: "About us",
    statement:
      "Since 2015, we've been delivering trusted home repair and maintenance services with a perfect balance of quality, reliability, and efficiency. For over a decade, our skilled team has provided plumbing, electrical, and AC solutions—ensuring every home stays safe, functional, and comfortable every day.",
    images: [
      {
        src: "/images/JYa8x0EeBsXnaJqZvSHthSpk0Q.png",
        alt: "Two technicians collaborating on home maintenance materials",
        tall: false,
      },
      {
        src: "/images/coYTQXdMmIuZw6mUAE78efxisZE.png",
        alt: "Craftsperson building a wooden deck outdoors",
        tall: true,
      },
      {
        src: "/images/tUWaihWhSO5vY387bSa08TA.png",
        alt: "Smiling technician in green work apron inside workshop",
        tall: false,
      },
      {
        src: "/images/ASYAyybGVXm93p6wn4ChnpCgmY.png",
        alt: "Two specialists in high-visibility vests inspecting site plans by window",
        tall: true,
      },
    ],
  },
  whyChooseUs: {
    tag: "Why Choose Us",
    heading: "We are committed to delivering reliable, high-quality services.",
    ctaLabel: "Get Free Estimate",
    ctaHref: "#contact",
    cards: [
      {
        title: "Experienced Professionals",
        text: "Our skilled technicians bring years of hands-on experience to handle every job with precision and care.",
        icon: "/images/HmAGIRHlJTZpWzLvMuU9S7Tp02c.svg",
        image: "/images/zyUnxQrsLOYYc8evyVeVdwJf0I.png",
        imageAlt: "Engineer in a hard hat discussing project details on site",
      },
      {
        title: "Fast & Reliable Service",
        text: "We respond quickly and complete work efficiently without compromising on quality and reliability.",
        icon: "/images/kdTjDcsGBp9VRh344to0wFk0xo.svg",
        image: "/images/jlAKNg15d0DFVrMDT9fE3l5Cn70.png",
        imageAlt: "Service specialists shaking hands in high-visibility gear",
      },
      {
        title: "Affordable Pricing",
        text: "Transparent pricing with no hidden costs, ensuring great value for every service.",
        icon: "/images/U9U9iM3Wg3SKbWR7guOI1ddpUl4.svg",
        image: "/images/qInHvL7dDHhYKP3cItnVqTt3dg.png",
        imageAlt: "Specialist in hard hat reviewing repair estimate outdoors",
      },
      {
        title: "Customer Satisfaction",
        text: "Your satisfaction is our priority—we go the extra mile to exceed expectations.",
        icon: "/images/iYsZteT8603X2xstopfDABuNfWQ.svg",
        image: "/images/1aSNsAtdQeSbwyhtbgIZkNy2I.png",
        imageAlt: "Customer care coordinator at desk in green blazer",
      },
    ],
  },
  whoWeAre: {
    tag: "Who we are",
    heading: "Committed to quality home Repair",
    paragraph: `${BRAND_NAME} is a professional home service company dedicated to delivering reliable repair and maintenance solutions for modern households. We specialize in plumbing, AC servicing.`,
    ctaLabel: "Get Free Estimate",
    ctaHref: "#contact",
    videoSrc: "/videos/vIdBWjR0is66Z4pmrQNxF4zjs.mp4",
    posterSrc: "/images/SU8TTa3ehCXs3gKPBMxrgihGY.png",
    videoLabel: `${BRAND_NAME} crew arriving at a residential property`,
  },
  services: {
    tag: "Services",
    heading: "Complete home services under one roof",
    lead: `${BRAND_NAME} offers a wide range of home maintenance and repair solutions. Our technicians are trained to handle every job, big or small.`,
    backArrow: "/images/H0slccEiy9ErLLNFcA7CMCyTuFc.svg",
    nextArrow: "/images/gwSrDxzLMotj4JGkpBPLtbyY8sk.svg",
    cards: [
      {
        slug: "plumbing-services",
        title: "Plumbing Services",
        text: "Pipe leaks, drain blockage, faucet installation, bathroom fittings, and water pump repair.",
        image: "/images/kbsKFxo4SwhiiE5KOqw5Ivjngyk.png",
        body: `<h2>Complete Residential &amp; Commercial Plumbing</h2>
<p>${BRAND_NAME} provides same-day leak detection, copper and PEX repiping, drain cleaning, water heater service, and fixture upgrades backed by a 1-year warranty.</p>
<ul>
  <li>Flat-rate upfront pricing before work begins</li>
  <li>Licensed, background-checked plumbing specialists</li>
  <li>24/7 emergency dispatch for burst pipes and backups</li>
</ul>`,
      },
      {
        slug: "electrical-services",
        title: "Electrical Services",
        text: "Switch repair, wiring issues, lighting installation, circuit repair, and electrical maintenance.",
        image: "/images/0LjCDGxV6lKQoUNM9U91vHNiw.png",
        body: `<h2>Safe, Code-Compliant Electrical Repairs</h2>
<p>From breaker panel troubleshooting to outlet replacements and lighting installations, our technicians restore safe power throughout your home.</p>
<ul>
  <li>Circuit diagnostics and panel inspections</li>
  <li>GFCI outlets, switches, and indoor/outdoor lighting</li>
  <li>Upfront estimates and clean jobsite cleanup</li>
</ul>`,
      },
      {
        slug: "mechanical-service",
        title: "Mechanical Service",
        text: "Professional repair and maintenance for machinery and equipment, ensuring smooth performance.",
        image: "/images/KYEq9jwYYqiHGuyn1J6osDQGOCE.png",
        body: `<h2>Precision Mechanical Diagnostics &amp; Maintenance</h2>
<p>Keep pumps, boosters, motors, and home mechanical systems operating smoothly with scheduled tune-ups and rapid component repairs.</p>
<ul>
  <li>Sump pump, circulation pump, and valve servicing</li>
  <li>Vibration, seal, and pressure testing</li>
  <li>Preventive maintenance plans to avoid downtime</li>
</ul>`,
      },
      {
        slug: "equipment-services",
        title: "Equipment Services",
        text: "Reliable servicing and maintenance for construction equipment to keep projects efficiently and safely.",
        image: "/images/RblzMCnphGZ8YrKVPpKqHr7dR4.png",
        body: `<h2>Jobsite &amp; Utility Equipment Maintenance</h2>
<p>Our technicians inspect, calibrate, and service essential utility and site equipment so every renovation or build stays on schedule.</p>
<ul>
  <li>Scheduled safety and performance checks</li>
  <li>Prompt replacement of worn hoses, seals, and fittings</li>
  <li>On-site field support when deadlines matter</li>
</ul>`,
      },
      {
        slug: "appliance-repair",
        title: "Appliance Repair",
        text: "Repairs for washers, dryers, dishwashers, ovens and fridges, done right the first visit.",
        image: "/images/OVxSFc9dRG2PzQj8egmLAAtnHYk.png",
        body: `<h2>First-Visit Appliance Diagnostics &amp; Repair</h2>
<p>Stocked service vans let us diagnose and repair leaking dishwashers, washing machines, dryers, ovens, and refrigerators without needless return trips.</p>
<ul>
  <li>Water-line, drain pump, and heating element repairs</li>
  <li>Major residential brands serviced cleanly</li>
  <li>1-year parts and labor repair warranty</li>
</ul>`,
      },
    ],
    footerExtras: [
      { slug: "interior-services", title: "Interior Services" },
    ],
  },
  benefits: {
    topItems: [
      {
        title: "Fast Response",
        text: "Our technicians respond quickly to service requests, helping resolve plumbing issues before they become bigger problems.",
        icon: "/images/czrqwq9kZTmlgkxuUQFSITWz4s.svg",
      },
      {
        title: "Experienced Professionals",
        text: "Every technician is trained and experienced in handling residential plumbing repairs and installations.",
        icon: "/images/6cwZnPyp2GXeeSIZ6DsMl8Y7WA.svg",
      },
      {
        title: "Transparent Pricing",
        text: "Clear service estimates are provided before work begins, ensuring customers understand the cost upfront.",
        icon: "/images/jpkbItVhuTSB43VBEmAZnhG4Xs.svg",
      },
    ],
    backPhoto: {
      src: "/images/kFkPa3oOInNaR1zLQhivCb3dpGY.png",
      alt: "Smiling field service specialists outdoors",
    },
    frontPhoto: {
      src: "/images/apAgUZaL12XzPHPl3AFiBWzyEf4.png",
      alt: "Senior engineer in hard hat and glasses inspecting tablet",
    },
    tag: "Why Choose Us",
    heading: `${BRAND_NAME} focuses on delivering reliable home care.`,
    paragraph: `${BRAND_NAME} is a professional home service company dedicated to delivering reliable repair and maintenance solutions for modern households. We specialize in plumbing.`,
    ctaLabel: "Get Free Estimate",
    ctaHref: "#contact",
    checks: [
      "Certified and trained technicians",
      "Quality tools and professional",
    ],
    certifiedCard: {
      title: "Certified Technicians",
      text: "All technicians are trained and experienced in plumbing, AC repair, electrical work.",
      badgeSrc: "/images/uIF66BAth7lPwaXWtR68YYVCGw.png",
      badgeAlt: "Certified technicians laurel award",
    },
  },
  testimonials: {
    tag: "Testimonial",
    heading: "What our customers say",
    featured: {
      videoSrc: "/videos/mi2Fryl2JlzH6jOWMEKj8F1YArQ.mp4",
      posterSrc: "/images/eKBj5dm2JyFgMYpi6FtE8i5Xw8.png",
      videoLabel: "Customer testimonial video from Maple House",
      logoSrc: "/images/w6ur7mCbecnxjPpJRUSb4lTPpY.svg",
      quote: `“${BRAND_NAME} solved my plumbing problem quickly and professionally. The technician arrived on time and completed the repair efficiently.”`,
      name: "James Walker",
      company: "Maple House",
      statValue: "100+",
      statLabel: "Problem Resolved",
    },
    smallCards: [
      {
        logoSrc: "/images/mzO33jOGZ2kFTOb8RDrM7zYHIg.svg",
        quote: `“${BRAND_NAME} provided outstanding service when my AC stopped working. The technician was knowledgeable and fixed the issue in no time.”`,
        name: "Alex Ferguson",
        role: "Homeowner",
      },
      {
        logoSrc: "/images/fLfFG04FyCuuwjOnSXhU9AfMuA.svg",
        quote: `“I had an urgent electrical issue, and ${BRAND_NAME} handled it perfectly. Fast response, clear pricing, and very professional service throughout.”`,
        name: "Glenn Philips",
        role: "Office Manager",
      },
    ],
  },
  team: {
    tag: "Our team",
    heading: "Meet the experts behind our services",
    members: [
      {
        name: "Michael Carter",
        role: "Senior Plumbing Specialist",
        photo: "/images/q7MeucXJFptWDDP5P92O2LtfY.png",
        xHref: "https://x.com",
      },
      {
        name: "Daniel Foster",
        role: "Electrical Technician",
        photo: "/images/pRIlVBKAte7krNgNluRd8KpU.png",
        xHref: "https://x.com",
      },
      {
        name: "James Walker",
        role: "HVAC & AC Expert",
        photo: "/images/EWz60MIQaKsGYDafoicl9SDz18M.png",
        xHref: "https://x.com",
      },
      {
        name: "Ethan Brooks",
        role: "Service Coordinator",
        photo: "/images/wo2fdVuUwixHoTz1O6r2Wb04.png",
        xHref: "https://x.com",
      },
    ],
  },
  partner: {
    image: "/images/AwuBDRDkUhUncUg2uQ9lNb7s9F0.png",
    imageAlt: "Smiling bearded technician in green hard hat and shirt",
    tag: "Become a Partner",
    heading: "Partner with a team that delivers reliable work.",
    paragraph: `Join ${BRAND_NAME} and grow your professional service business with a trusted home services network. We partner with skilled technicians and service providers who want consistent work opportunities and reliable support.`,
    checks: ["Flexible Work Schedule", "Grow Your Business"],
    ctaLabel: "Get Free Estimate",
    ctaHref: "#contact",
    applyLabel: "Apply to Become a Partner",
  },
  faq: {
    heading: "Frequently asked questions",
    lead: "Need More Information? Contact Us Below",
    ctaLabel: "Contact us",
    ctaHref: "#contact",
    items: [
      {
        q: "How can I easily book a plumbing, AC, or home maintenance service online?",
        a: "Tap 'Book a plumber' or 'Get Free Estimate', pick the service and a time that suits you, and we'll confirm your booking by phone or email within the hour.",
      },
      {
        q: `How quickly can a ${BRAND_NAME} technician arrive at my home after booking?`,
        a: "Most visits are same-day. For emergencies we aim to have a technician at your door within 60 minutes.",
      },
      {
        q: "Do you provide emergency repair services for urgent plumbing or electrical problems?",
        a: "Yes. Our emergency line is open 24/7 for burst pipes, major leaks, no hot water and urgent electrical faults.",
      },
      {
        q: "Do I need to provide any tools or materials?",
        a: "No. Our technicians arrive with the tools and common parts needed for most jobs. If a special part is required, we'll source it and agree the price with you first.",
      },
      {
        q: "Which areas or locations do you currently provide home repair services in?",
        a: "We cover the city and surrounding suburbs. Call us or check with our team to confirm your address is in our service area.",
      },
      {
        q: "How long does a typical plumbing or home repair service usually take?",
        a: "Most repairs take 1-2 hours. Larger jobs like repipes or installations are scheduled in advance with a clear time estimate.",
      },
    ],
  },
  blog: {
    tag: "Blogs",
    heading: "Read articles",
    allLinkLabel: "All Blogs",
    allLinkHref: "/blogs",
    posts: [
      {
        slug: "how-regular-ac-maintenance-can-save-energy",
        date: "Mar 25, 2026",
        time: "2:30 PM",
        title: "How regular AC maintenance can save energy.",
        excerpt:
          "Seasonal coil cleaning, refrigerant checks, and airflow balancing keep cooling bills lower and prevent mid-summer breakdowns.",
        image: "/images/iZVcxJ31LtRx6ktU9n7dBRIyBCM.png",
        imageAlt: "Modern matte black faucet over dark green stone sink",
        overlayStyle: true,
        body: `<h2>Why Seasonal Maintenance Pays Back Every Month</h2>
<p>Dirty evaporator coils and clogged condensate lines force your cooling system to run longer cycles for the same indoor comfort. A quick annual inspection restores efficiency and protects compressor life.</p>
<ul>
  <li>Inspect and clean condensate drains to prevent indoor water leaks</li>
  <li>Replace clogged air filters every 60–90 days</li>
  <li>Check thermostat calibration and electrical connections</li>
</ul>`,
      },
      {
        slug: "plumbing-problems-every-homeowner-should-fix-early",
        date: "Mar 10, 2026",
        time: "2:15 PM",
        title: "Plumbing problems every homeowner should fix early",
        excerpt:
          "Catching slow drains, dripping valves, and fluctuating water pressure early protects walls, floors, and your monthly water bill.",
        image: "/images/9HhWP992jyykX1ZmKIoDOEJDB0.png",
        imageAlt: "Mint-green modern living room interior with armchair and plant",
        overlayStyle: false,
        body: `<h2>Small Leaks Turn Into Expensive Repairs</h2>
<p>A constantly running toilet or weeping shutoff valve rarely fixes itself. Addressing minor warning signs early keeps repair costs predictable and prevents hidden moisture damage.</p>
<ul>
  <li>Slow drains in multiple fixtures often signal a developing main-line blockage</li>
  <li>Water hammer or banging pipes point to high supply pressure or loose strapping</li>
  <li>Rust-tinted hot water means your water heater anode rod needs inspection</li>
</ul>`,
      },
    ],
  },
  contactBand: {
    heading: "Reliable plumbing solutions you can trust.",
    darkButtonLabel: "Contact us",
    darkButtonHref: CONTACT.emailHref,
    yellowButtonLabel: "Request a free Call",
    yellowButtonHref: CONTACT.phoneHref,
    checks: [
      "Skilled and certified technicians",
      "Expert tools and skilled professionals",
    ],
  },
  footer: {
    blurb: `Reliable home repair and maintenance services you can trust. ${BRAND_NAME} provides professional plumbing, electrical and AC care.`,
    officeLabel: "Office",
    ourServiceHeading: "Our Service",
    serviceLinks: [
      { label: "Appliance Repair", href: "/services/appliance-repair" },
      { label: "Plumbing Services", href: "/services/plumbing-services" },
      { label: "Electrical Services", href: "/services/electrical-services" },
      { label: "Mechanical Service", href: "/services/mechanical-service" },
      { label: "Equipment Services", href: "/services/equipment-services" },
      { label: "Interior Services", href: "/services/interior-services" },
    ],
    quickLinksHeading: "Quick Links",
    quickLinks: [
      { label: "About Us", href: "#about" },
      { label: "Customer Reviews", href: "#testimonials" },
      { label: "Blog & Resources", href: "/blogs" },
      { label: "Contact Us", href: "#contact" },
    ],
    newsletterHeading: "Newsletter",
    newsletterSub:
      "Subscribe for helpful home repair tips and updates from our service experts.",
    newsletterPlaceholder: "Enter your email address",
    newsletterButton: "Subscribe",
    newsletterSuccess: "Thanks! You're subscribed.",
    privacyLabel: "Privacy Policy",
    privacyHref: "/privacy-policy",
    termsLabel: "Terms & Conditions",
    termsHref: "/terms-and-conditions",
  },
} as const;
