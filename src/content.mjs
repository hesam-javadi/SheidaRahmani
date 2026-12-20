// All site copy lives here. The three demo templates only decide how it looks.
import { readFileSync } from 'node:fs';

const dims = JSON.parse(readFileSync(new URL('./images.json', import.meta.url)));

/** Image helper: returns src (relative to a demo folder) plus intrinsic size. */
export const img = (name, alt = '') => ({
  name,
  src: `../assets/img/${name}.webp`,
  w: dims[name][0],
  h: dims[name][1],
  alt,
});

export const site = {
  name: 'Sheida Rahmani',
  role: 'UI/UX Designer',
  year: 2026,
  // Content date for sitemap <lastmod>. Bump it when the copy changes (keeps builds reproducible).
  updated: '2026-12-20',
  email: 'sheidarahmani.design@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sheidadesign73/',
  instagram: 'https://www.instagram.com/sheidarahmani.design',
  tagline: 'UI/UX designer turning fragmented products into cohesive, intuitive experiences.',
  blurb: '4+ years across aviation, legal-tech and e-commerce.',
  status: 'Open to full-time roles and freelance projects',
  about: [
    'My journey into design started with curiosity about how structure and interaction shape the way people experience digital products. Over 4+ years, I’ve worked across aviation, legal-tech, and e-commerce — helping transform fragmented products into cohesive, intuitive experiences grounded in user research, wireframing, and usability testing.',
    'I care deeply about the details users never consciously notice — the flow that feels effortless, the interface that never makes you think twice. When I’m not in Figma, you’ll find me behind a camera, out in nature, or lost in a book.',
  ],
  stats: [
    { n: '4+', l: 'Years of experience' },
    { n: '3', l: 'Industries' },
    { n: '4', l: 'Product teams' },
  ],
  services: [
    'UX Design', 'UI Design', 'Mobile App Design', 'User Research', 'Information Architecture',
    'User Flows', 'Wireframing', 'Prototyping', 'Usability Testing', 'A/B Testing',
    'Design Systems', 'Responsive Design', 'Accessibility (WCAG)', 'SaaS', 'Figma',
  ],
  experience: [
    { when: 'Dec 2023 – Apr 2026', role: 'UI/UX Designer', company: 'Bonyan Pishtazan Parbaz' },
    { when: 'Jul 2022 – Feb 2023', role: 'UI/UX Designer', company: 'Loi Hub' },
    { when: 'Oct 2021 – Jul 2022', role: 'Graphic and UI Designer', company: 'Laris Phone' },
    { when: 'Jun 2020 – Oct 2021', role: 'Visual & Multimedia Designer', company: 'Novin Holding' },
  ],
  portrait: img('portrait', 'Portrait of Sheida Rahmani'),

  // Production site (src/site.mjs). Fields from the ATS spec (team/proposals/ats.md §1); facts from
  // Mohsen's answers and Sheida's own resume (team/inputs/). Never publish phone, date of birth,
  // country or city. The demos above keep using tagline/services/experience[].when.
  headline: 'UI/UX & Product Designer',
  altTitles: ['Product Designer', 'UX Designer', 'UI Designer'],
  valueLine: 'I turn fragmented products into one clear, consistent experience.',
  summary: 'UI/UX and Product Designer with 4+ years leading the design of web and mobile products from concept to execution, across aviation, legal-tech and e-commerce. Experienced in SaaS platforms, super apps and multi-sided ecosystems: user research, information architecture, user flows, wireframing, prototyping and usability validation, in close collaboration with product and engineering teams. M.A. in Industrial Design.',
  // Third-person description for structured data (JSON-LD Person).
  bio: 'Sheida Rahmani is a UI/UX and Product Designer with 4+ years designing web and mobile products for aviation, legal-tech and e-commerce, specialising in SaaS platforms, multi-sided ecosystems, information architecture and design systems.',
  contactTitle: 'Let’s work together',
  contactLede: 'Hiring for a design role, or have a product that needs design help? Email me or message me on LinkedIn.',
  skills: [
    { group: 'Research & Testing', items: ['User Research', 'User Interviews', 'Usability Testing', 'A/B Testing'] },
    { group: 'UX', items: ['Information Architecture', 'User Flows', 'Wireframing', 'Prototyping'] },
    { group: 'UI', items: ['UI Design', 'Mobile App Design', 'Responsive Design', 'Design Systems', 'Accessibility (WCAG)'] },
    { group: 'Domains', items: ['SaaS', 'Super Apps', 'Aviation', 'Legal-tech', 'E-commerce'] },
  ],
  workPrefs: 'Remote, or open to relocation',
  tools: [
    { group: 'Design', items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe After Effects'] },
    { group: 'Research', items: ['Hotjar'] },
    { group: 'Collaboration & Handoff', items: ['Jira', 'Notion', 'Trello'] },
  ],
  languages: ['English', 'Persian'],
  education: [
    { degree: 'M.A. Industrial Design', school: 'Iran University of Art', start: '2018', end: '2022' },
    { degree: 'B.A. Industrial Design', school: 'Art University of Isfahan', start: '2013', end: '2018' },
  ],
  certifications: [],
  // Order of the case studies on the production site (strongest and most recent first).
  workOrder: ['digilogbook', 'loi-hub', 'salon'],
  // Resume entries, most recent first. start/end are ISO months for <time datetime>.
  roles: [
    {
      role: 'UI/UX Designer', company: 'Bonyan Pishtazan Parbaz', type: 'Full-time', start: '2023-12', end: '2026-04', cases: ['digilogbook'],
      bullets: [
        'Designed 200+ screens for Digilogbook, an aviation-sports management platform.',
        'Helped evolve a single product into a 3-product ecosystem: two web panels and one mobile app.',
        'Delivered UX flows, wireframes and high-fidelity UI in collaboration with cross-functional teams.',
        'Redesigned the information architecture around role-based experiences for students, instructors, clubs and governing bodies, splitting complex record-keeping into step-by-step flows.',
        'Established a reusable design system (colour, type scale, components) shared across web and mobile.',
      ],
    },
    {
      role: 'UI/UX Designer', company: 'Loi Hub', type: 'Full-time', start: '2022-07', end: '2023-02', cases: ['loi-hub', 'salon'],
      bullets: [
        'Redesigned core modules of a legal-tech platform, improving UX across multiple services.',
        'Helped unify 3+ products (learning, podcasts, jobs, workspace booking) into a single ecosystem with shared navigation, one sign-on and one dashboard.',
        'Created end-to-end flows and high-fidelity designs while extending the design system.',
        'Designed salón, a professional social network for lawyers, from the ground up: product architecture, feeds, topic communities, search and profiles.',
      ],
    },
    {
      role: 'Graphic and UI Designer', company: 'Laris Phone', type: 'Full-time', start: '2021-10', end: '2022-07',
      bullets: [
        'Redesigned brand and e-commerce experiences across web and digital channels.',
        'Improved navigation, product discoverability and overall website usability.',
        'Created visual assets, landing pages and website designs aligned with brand goals.',
      ],
    },
    {
      role: 'Visual & Multimedia Designer', company: 'Novin Holding · Didogram Digital Marketing', type: 'Full-time', start: '2020-06', end: '2021-10',
      bullets: [
        'Produced 50+ video assets for marketing campaigns and educational programs.',
        'Managed filming, photography and post-production workflows.',
        'Delivered multimedia content across 3+ digital channels.',
      ],
    },
  ],

};

export const projects = [
  {
    slug: 'loi-hub',
    title: 'Loi Hub',
    client: 'Loi Hub',
    role: 'UI/UX Designer',
    duration: 'Jul 2022 – Feb 2023',
    platforms: 'Web, mobile',
    outcome: '3+ products unified under one sign-on and dashboard',
    year: '2022',
    field: 'Legal-tech',
    services: ['Prototyping', 'Mobile App Design', 'UI Design'],
    summary: 'A unified ecosystem for legal professionals.',
    headline: 'Designing a Unified Ecosystem for Legal Professionals',
    intro: [
      'Loi Hub is a digital ecosystem built to support legal professionals throughout their career journey. Instead of offering a single service, the platform combines education, career development, workspace solutions, content, and professional networking into one integrated experience.',
      'When I joined the project, these services were operating as separate products with disconnected user experiences. Working closely with the engineering team, we redesigned the platform around a unified architecture, allowing users to access every service through a single account and dashboard while maintaining a consistent and scalable experience across the ecosystem.',
    ],
    challenge: [
      'Designing Loi Hub meant bringing together multiple independent products into one seamless platform without increasing complexity for users.',
      'Each service had its own workflows, goals, and interaction patterns — from educational content and podcasts to job searching and office booking. The challenge was to create an experience where users could naturally move between services while still understanding where they were and what they could accomplish.',
      'Another important challenge was designing a system that could continue to grow. Since new services were expected to be added over time, the product needed a scalable navigation structure, reusable UI patterns, and a flexible design foundation that would support future expansion across both web and mobile platforms.',
    ],
    approach: [
      'My approach focused on designing the platform as a connected ecosystem rather than a collection of separate products.',
      'I began by mapping relationships between all services and identifying common user journeys. This helped define a shared information architecture that allowed users to transition smoothly between different parts of the platform.',
      'Working alongside the engineering team, we also aligned the user experience with a microservices architecture. Although each service remained technically independent, the design presented them as one unified product through a single authentication flow, consistent navigation, shared components, and a common visual language.',
      'To ensure scalability, I established reusable UI components, standardized interaction patterns, and responsive layouts that could be applied across every service while allowing each one to preserve its own functional identity.',
    ],
    solutions: [
      'Designed a unified user experience across multiple independent legal services.',
      'Created a single entry point with one authentication flow and one dashboard for accessing all products.',
      'Built a scalable navigation system that supports future services without requiring major redesigns.',
      'Developed reusable UI components and interaction patterns to maintain consistency across the ecosystem.',
      'Standardized responsive layouts for both desktop and mobile experiences.',
      'Collaborated closely with developers to ensure the design aligned with the platform’s microservices architecture.',
      'Reduced friction by eliminating repeated logins and disconnected user journeys between services.',
    ],
    features: [
      { t: 'Unified Dashboard', d: 'A centralized dashboard that provides users with quick access to every service within the ecosystem.' },
      { t: 'Single Sign-On Experience', d: 'Users authenticate once and seamlessly access all products without repeated login flows.' },
      { t: 'Scalable Design System', d: 'A consistent design language with reusable components that accelerates development while maintaining visual consistency.' },
      { t: 'Cross-Service Navigation', d: 'Navigation was designed to make transitions between products feel natural while preserving context and orientation.' },
      { t: 'Responsive Experience', d: 'Interfaces were optimized for both desktop and mobile, ensuring accessibility regardless of device.' },
      { t: 'Modular Product Architecture', d: 'The UX supports independent services while presenting them as one cohesive platform from the user’s perspective.' },
    ],
    reflection: [
      'Loi Hub taught me that designing complex products isn’t only about creating interfaces — it’s about designing systems.',
      'This project challenged me to think beyond individual screens and focus on information architecture, scalability, and cross-product consistency. Collaborating closely with engineers also helped me better understand how design decisions interact with technical architecture, particularly within a microservices environment.',
      'Looking back, the most valuable outcome wasn’t a single feature, but creating a foundation that allowed multiple products to feel like one cohesive experience while remaining flexible enough to evolve as the platform grew.',
    ],
    cover: img('loi-hub-cover', 'Loi Hub shown on a tablet and a phone resting on a stone ledge'),
    coverSm: img('loi-hub-cover-sm'),
    images: [
      img('loi-hub-1', 'Conceptual map of Loi Hub: learning, podcasts, lifestyle, jobs, workspace and network around one unified ecosystem'),
      img('loi-hub-2', 'Loi Hub mobile screens before and after the redesign'),
      img('loi-hub-3', 'The redesigned Loi Hub dashboard on a phone and on a tablet'),
      img('loi-hub-4', 'Before and after: Loi Hub content and podcast screens'),
      img('loi-hub-5', 'Loi Hub workspace booking on laptop and mobile'),
    ],
  },
  {
    slug: 'digilogbook',
    title: 'Digilogbook',
    client: 'Bonyan Pishtazan Parbaz',
    role: 'UI/UX Designer',
    platforms: 'Web panels, mobile app',
    outcome: '200+ screens; one product grown into a 3-product ecosystem',
    year: '2024–2026',
    field: 'Aviation',
    services: ['Mobile App Design', 'Prototyping', 'UX Design'],
    summary: 'A connected aviation management platform.',
    headline: 'Designing a Connected Aviation Management Platform',
    intro: [
      'Digilogbook is a digital platform designed to support operational record-keeping, training management, and activity tracking within the aviation sports industry. The platform brings together students, instructors, clubs, and governing organizations into a structured digital workflow, replacing fragmented and paper-based processes.',
      'As the product evolved beyond a simple digital logbook, new capabilities were introduced to improve visibility, simplify operational workflows, and support more reliable record management across different user roles.',
    ],
    challenge: [
      'The primary challenge was expanding an existing digital logbook into a comprehensive operational platform without increasing complexity for users.',
      'The product needed to support different user groups — including students, instructors, clubs, and administrative organizations — each with distinct goals and responsibilities. At the same time, information accuracy and traceability were critical, requiring workflows that encouraged correct data entry while remaining efficient and easy to use.',
      'Another challenge was designing within organizational and regulatory constraints while ensuring the interface remained intuitive despite increasingly complex functionality.',
    ],
    approach: [
      'My approach focused on reducing cognitive load while supporting structured operational workflows.',
      'Instead of presenting large amounts of information at once, I organized content into clear, progressive flows that guided users step by step through their tasks. Information architecture was redesigned to separate complex processes into smaller, understandable interactions, making the platform easier to learn and use.',
      'Working closely with the product team, we introduced consistent interaction patterns, reusable interface components, and a scalable navigation system that could accommodate future product growth without sacrificing usability.',
    ],
    solutions: [
      'Expanded the platform from a simple digital logbook into a broader operational management experience.',
      'Reduced cognitive load by breaking complex workflows into manageable steps.',
      'Designed clear information architecture for multiple user roles.',
      'Improved data-entry experiences to encourage accurate and consistent records.',
      'Built scalable navigation to support future product growth.',
      'Established reusable UI patterns across the platform.',
      'Balanced operational requirements with ease of use.',
    ],
    features: [
      { t: 'Operational Dashboard', d: 'A centralized dashboard providing users with quick access to relevant activities, records, and ongoing workflows.' },
      { t: 'Flight Logging', d: 'Structured workflows for recording operational activities while simplifying the data-entry experience.' },
      { t: 'Training Management', d: 'Tools for organizing and monitoring educational activities throughout the learning process.' },
      { t: 'Equipment Records', d: 'A dedicated area for managing operational equipment and maintaining organized documentation.' },
      { t: 'Search & Notifications', d: 'Advanced search capabilities and contextual notifications to help users quickly access important information.' },
      { t: 'Role-Based Experience', d: 'Interfaces designed to support different user responsibilities while maintaining a consistent overall experience.' },
    ],
    reflection: [
      'This project strengthened my understanding of designing products where usability and information accuracy are equally important.',
      'Working on a platform with multiple user roles and operational constraints taught me how thoughtful information architecture and interaction design can simplify complex workflows without removing necessary functionality.',
      'It also reinforced the importance of balancing user needs, business requirements, and organizational constraints to create a product that is both practical and scalable.',
    ],
    cover: img('digilogbook-cover', 'Digilogbook start screen on a phone floating in a dark studio'),
    coverSm: img('digilogbook-cover-sm'),
    images: [
      img('digilogbook-1', 'Conceptual map of Digilogbook: pilots, analytics, clubs, safety, organizations and competitions around one ecosystem'),
      img('digilogbook-2', 'Digilogbook on laptop, tablet and phone'),
      img('digilogbook-3', 'The Digilogbook design system: colours, type scale and components'),
      img('digilogbook-4', 'Wireframes of the Digilogbook data-entry flows'),
      img('digilogbook-5', 'Digilogbook mobile screens in the dark theme'),
    ],
  },
  {
    slug: 'salon',
    title: 'salón',
    aka: 'Salon',
    client: 'salón',
    role: 'UI/UX Designer',
    platforms: 'Mobile',
    year: '2022',
    field: 'Social · Legal-tech',
    services: ['UI Design', 'Mobile App Design', 'UX Design'],
    summary: 'A professional social network for legal conversations.',
    headline: 'Designing a Professional Social Network for Legal Conversations',
    intro: [
      'salón was a social platform within the Loi Hub ecosystem, created exclusively for legal professionals. Inspired by the historical French salons — where intellectuals gathered to exchange ideas — the platform aimed to provide an open space for lawyers and legal experts to discuss legal topics, share opinions, and build meaningful professional connections.',
      'Unlike traditional social networks, salón balanced informal conversations with professional discourse, creating an environment where legal professionals could openly exchange knowledge while remaining within a trusted, industry-specific community.',
    ],
    challenge: [
      'Designing salón required balancing two fundamentally different user behaviors.',
      'On one hand, users expected the simplicity and familiarity of modern social platforms. On the other, legal discussions demanded structure, credibility, and topic-focused conversations rather than casual social interactions.',
      'Another challenge was organizing a feature-rich product — including personalized feeds, communities, advanced search, notifications, trending topics, and user relationships — without overwhelming users. The platform also needed to fit seamlessly within the broader Loi Hub ecosystem while maintaining its own unique identity.',
      'Working within a small product team meant every design decision needed to maximize usability while remaining practical to implement.',
    ],
    approach: [
      'Rather than treating salón as another social feed, I approached it as a professional knowledge-sharing platform.',
      'I started by defining the overall product structure, mapping user journeys, and organizing content into intuitive navigation patterns. Inspired by the collaborative nature of traditional salons, the experience was designed to encourage thoughtful discussions while making it easy for users to discover conversations relevant to their interests.',
      'Special attention was given to reducing complexity through clear information hierarchy, familiar interaction patterns, and scalable navigation. The design also aligned visually and functionally with the broader Loi Hub ecosystem, creating a consistent experience across products.',
    ],
    solutions: [
      'Designed the product architecture from the ground up.',
      'Created a scalable navigation system for a feature-rich social platform.',
      'Balanced social interactions with professional knowledge sharing.',
      'Structured conversations around topic-based communities (Salons).',
      'Simplified discovery through advanced search, hashtags, and trending topics.',
      'Established consistent interaction patterns across feeds, profiles, and communities.',
      'Maintained visual consistency with the Loi Hub ecosystem.',
    ],
    features: [
      { t: 'Professional Feed', d: 'A personalized feed where legal professionals could publish short posts (“Saluts”), engage with discussions, and discover relevant legal content.' },
      { t: 'Topic-Based Salons', d: 'Dedicated communities centered around specific legal subjects, allowing focused discussions among professionals with shared interests.' },
      { t: 'Advanced Discovery', d: 'Powerful search, hashtags, trending topics, and recommendation mechanisms helped users quickly find relevant conversations and communities.' },
      { t: 'Professional Profiles', d: 'Profiles emphasized expertise and professional identity, encouraging meaningful networking rather than purely social engagement.' },
      { t: 'Community Engagement', d: 'Users could follow professionals, participate in discussions, receive notifications, and stay connected with evolving legal conversations.' },
      { t: 'Integrated Experience', d: 'salón was designed as a natural extension of the Loi Hub ecosystem, allowing users to move seamlessly between community discussions and other professional services.' },
    ],
    reflection: [
      'salón was one of my first opportunities to design a social product from the ground up.',
      'The project taught me how to simplify complex products by focusing on information architecture, navigation, and user flows before visual design. It also reinforced the importance of designing around user behavior rather than simply replicating familiar social media patterns.',
      'Looking back, the most valuable lesson was learning how to create an experience that encouraged meaningful professional conversations while keeping the interface approachable, scalable, and aligned with a larger product ecosystem.',
    ],
    cover: img('salon-cover', 'salón app screens laid out on a dark surface'),
    coverSm: img('salon-cover-sm'),
    images: [
      img('salon-1', 'salón product map: user needs, core challenges and the design approach'),
      img('salon-2', 'salón feed, menu and welcome screens on three phones'),
      img('salon-3', 'salón community and discovery screens'),
      img('salon-4', 'salón profile, compose and notification screens'),
      img('salon-5', 'salón feed, thread and calendar screens'),
    ],
  },
];
