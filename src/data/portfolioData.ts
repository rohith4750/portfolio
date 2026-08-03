import { Project, FreelanceService } from '../types/portfolio';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'skc-catering-system',
    title: 'SKC Catering Management System',
    clientName: 'SKC Caterers',
    subtitle: 'Web & Standalone Windows Desktop Software',
    category: 'web-desktop',
    categoryLabel: 'Web & Desktop Software',
    tagline: 'Enterprise-grade catering operations management system with automated billing, bilingual menus, and real-time order tracking.',
    overview: 'SKC Catering Management System is a custom full-stack enterprise application designed and developed for SKC Caterers. It handles end-to-end catering operations, event scheduling, dynamic bilingual menu selection (English & Telugu), automated billing/invoicing, transport & labor cost tracking, and financial ledgers.',
    image: '/images/skc_catering_web.png',
    featured: true,
    keyFeatures: [
      {
        title: 'Event & Order Scheduling',
        description: 'Full lifecycle tracking of catering orders from inquiry to event completion, including date scheduling, guest counts, and meal session planning.'
      },
      {
        title: 'Bilingual Menu Catalog',
        description: 'Dynamic item management supporting English & regional language (Telugu) translations for menu item selection and print templates.'
      },
      {
        title: 'Automated Bill & PDF Generator',
        description: 'Instant PDF invoice generation (Compact & B&W formats) with tax calculations, payment status badges, and print-ready options.'
      },
      {
        title: 'Financial & Expense Management',
        description: 'Real-time tracking of advance payments, balance updates, transport costs, labor expenses, and payment history logs.'
      },
      {
        title: 'Role-Based Access Control (RBAC)',
        description: 'Multi-tier user permissions (Admin, Supervisor, Manager) ensuring secure data access and action logging.'
      },
      {
        title: 'Cross-Platform Desktop Distribution',
        description: 'Packaged with Electron as a standalone Windows desktop app for offline and hybrid operations.'
      }
    ],
    techStack: {
      frontend: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'React Icons'],
      backend: ['Node.js', 'Next.js API Routes', 'Prisma ORM'],
      database: ['PostgreSQL (Neon DB)'],
      desktop: ['Electron', 'Electron Builder'],
      utilities: ['jsPDF / HTML2Canvas', 'WhatsApp API', 'Nodemailer', 'Pusher Realtime']
    },
    deliverables: [
      'Production Web App deployed on custom domain (www.skccaterers.in)',
      'Standalone Windows Desktop Installer (.exe) with offline support',
      'Automated WhatsApp & Email PDF invoice delivery system',
      'Bilingual menu selection engine (English & Telugu)'
    ],
    clientOutcome: 'Digitized 100% of catering order workflows, reduced bill generation time from 15 minutes to under 1 second, and automated financial expense tracking for all catering events.',
    liveUrl: 'https://www.skccaterers.in/'
  },
  {
    id: 'skc-catering-mobile',
    title: 'SKC Catering Mobile App',
    clientName: 'SKC Field Operations Team',
    subtitle: 'Cross-Platform iOS & Android Companion App',
    category: 'mobile',
    categoryLabel: 'Mobile App (iOS/Android)',
    tagline: 'Cross-platform mobile solution empowering catering managers and field teams with on-the-go order updates, event calendars, and mobile invoicing.',
    overview: 'Built as an essential mobile companion app for field supervisors and catering venue coordinators. Allows real-time order tracking, guest list updates, site location GPS navigation, and direct mobile PDF bill printing/sharing during live catering events.',
    image: '/images/skc_catering_mobile.png',
    featured: true,
    keyFeatures: [
      {
        title: 'Mobile Event Dashboard',
        description: 'Clean UI displaying daily event schedules, guest lists, kitchen setup tasks, and order status updates.'
      },
      {
        title: 'Mobile PDF Invoicing & Direct Sharing',
        description: 'On-demand invoice generation with direct sharing to clients via WhatsApp, Email, or mobile Bluetooth thermal printers.'
      },
      {
        title: 'Location & Site Navigation',
        description: 'Integrated GPS location services for catering setup team mapping, route optimization, and venue directions.'
      },
      {
        title: 'Offline Caching & Sync',
        description: 'Powered by Redux Toolkit and Async Storage for fluid performance and offline connectivity in low-network event venues.'
      }
    ],
    techStack: {
      mobile: ['React Native 0.81', 'Expo (v54)', 'TypeScript'],
      frontend: ['React Navigation (Native Stack + Bottom Tabs)'],
      utilities: ['Redux Toolkit', 'Async Storage', 'React Native Paper', 'Lucide React Native', 'Expo Print', 'Expo Location']
    },
    deliverables: [
      'Cross-platform mobile app for iOS & Android devices',
      'Bluetooth thermal printer integration for on-the-spot receipt printing',
      'Offline data caching for low-network event halls'
    ],
    clientOutcome: 'Enabled field teams to manage event site operations offline and issue instant printed/WhatsApp bills directly to event hosts.',
    liveUrl: 'https://www.skccaterers.in/'
  },
  {
    id: 'hotel-retinue-conventions',
    title: 'Hotel The Retinue & Conventions Management',
    clientName: 'Hotel The Retinue & Butchiraju Conventions',
    subtitle: 'Dual-Property Hospitality & Booking Engine',
    category: 'hospitality',
    categoryLabel: 'Hospitality Management Platform',
    tagline: 'Comprehensive hospitality management platform for hotel room reservations, convention hall bookings, and financial analytics.',
    overview: 'Custom hospitality platform engineered for dual-property management: a 10+ room hotel and the Butchiraju Conventions banquet venue. Automates guest check-in/out, 24-hour stay pricing, 18% GST tax compliance, convention event utility tracking, and real-time financial analytics.',
    image: '/images/hotel_retinue.png',
    featured: true,
    keyFeatures: [
      {
        title: 'Dual-Property Management',
        description: 'Seamlessly manages both hotel room stays and large-scale convention hall / banquet event reservations in one interface.'
      },
      {
        title: 'Dynamic 24h Stay & Tariff Calculator',
        description: 'Automated stay duration computation, discount validation (up to 50%), 18% GST tax application, and early check-out billing rules.'
      },
      {
        title: 'Convention & Banquet Management',
        description: 'Event booking system tracking hourly/daily rates, utility meter readings (electricity), and equipment setup requests.'
      },
      {
        title: 'Financial Analytics & Reports',
        description: 'Interactive visual charts powered by Recharts for occupancy rates, monthly revenue streams, and expense vs. profit breakdowns.'
      }
    ],
    techStack: {
      frontend: ['Next.js 14 (App Router)', 'React 18', 'TypeScript', 'Tailwind CSS', 'Recharts'],
      backend: ['Next.js API Routes', 'Prisma ORM'],
      database: ['Supabase PostgreSQL'],
      desktop: ['Electron Desktop Wrapper with Windows NSIS Installer'],
      utilities: ['@react-pdf/renderer', 'XLSX Export Engine']
    },
    deliverables: [
      'Production Web Application live at custom domain (hoteltheretinue.in)',
      'Automated 24h room stay pricing & 18% GST billing engine',
      'Convention hall event utility & electricity meter reading tracker',
      'Custom report export system (PDF stay receipts & Excel financial logs)'
    ],
    clientOutcome: 'Streamlined dual-property hotel and convention hall bookings, automated complex 24h stay tax calculations, and delivered real-time profit analytics for management.',
    liveUrl: 'https://hoteltheretinue.in/'
  },
  {
    id: 'raga-arts-store',
    title: 'Raga Arts E-Commerce & Retail Platform',
    clientName: 'Raga Arts',
    subtitle: 'Heritage Handicrafts & Home Décor E-Commerce Suite',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & Retail Suite',
    tagline: 'Custom e-commerce platform showcasing traditional Indian handicrafts, brass idols, Tanjore paintings, and heritage home decor.',
    overview: 'Raga Arts is an established Indian handicraft brand specializing in authentic brass/bronze idols, Tanjore & Madhubani paintings, pooja mandapams, and handcrafted home decor. Built a high-conversion e-commerce storefront with online payment integration, inventory management, product filtering, and order tracking.',
    image: '/images/raga_arts.png',
    featured: true,
    keyFeatures: [
      {
        title: 'Custom E-Commerce Storefront',
        description: 'Interactive catalog browsing for traditional Indian art, brass statues, Tanjore paintings, and wooden craft items.'
      },
      {
        title: 'Dynamic Category Filtering',
        description: 'Multi-attribute product search by material (Brass, Bronze, Copper), art style, price range, and occasion (Pooja, Housewarming, Gifting).'
      },
      {
        title: 'Payment Gateway & Order Tracking',
        description: 'Secure checkout integration with multi-currency payment handling, order status updates, and automated customer notifications.'
      },
      {
        title: 'Retail Inventory Management',
        description: 'Real-time stock level synchronization between physical retail stores (Bangalore) and the online e-commerce platform.'
      }
    ],
    techStack: {
      frontend: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js API Routes', 'Shopify Storefront API'],
      database: ['PostgreSQL / Shopify Cloud'],
      utilities: ['Razorpay / Stripe Payment Gateway', 'WhatsApp Order Updates']
    },
    deliverables: [
      'Production e-commerce storefront live at custom domain (www.ragaart.space)',
      'Custom handicraft product catalog with high-res image galleries',
      'Integrated online payment gateway & automated WhatsApp invoice notifications',
      'Inventory sync engine connecting retail store stock with online store'
    ],
    clientOutcome: 'Expanded Raga Arts brand presence worldwide, automated online customer orders, and digitized heritage handicraft retail sales.',
    liveUrl: 'https://www.ragaart.space/'
  }
];

export const FREELANCE_SERVICES: FreelanceService[] = [
  {
    title: 'Custom Web Application Development',
    description: 'Full-stack web applications built with Next.js 14, React 18, TypeScript, and modern UI frameworks. Designed for performance, scalability, and seamless user experiences.',
    iconName: 'Globe',
    features: [
      'Next.js 14 App Router & Server Actions',
      'Responsive, high-converting Tailwind CSS UI',
      'Database integration (PostgreSQL, Supabase, Prisma)',
      'Production deployment on custom domains'
    ]
  },
  {
    title: 'Cross-Platform Mobile App Development',
    description: 'Native-performing mobile applications for iOS & Android using React Native and Expo. Complete with offline caching, push notifications, and GPS integrations.',
    iconName: 'Smartphone',
    features: [
      'React Native 0.81 & Expo ecosystem',
      'Offline state management with Redux Toolkit',
      'Bluetooth thermal printer & PDF invoice generation',
      'Location services & real-time updates'
    ]
  },
  {
    title: 'Standalone Desktop Software Distribution',
    description: 'Packaging web applications into offline-first desktop applications for Windows using Electron. Perfect for hybrid operations and local database connectivity.',
    iconName: 'Monitor',
    features: [
      'Electron Windows desktop installers (.exe)',
      'Offline data synchronization & local storage',
      'Direct thermal printer & hardware peripheral access'
    ]
  },
  {
    title: 'Automated Billing & Tax Calculation Engines',
    description: 'Custom invoicing systems with complex pricing logic, 24-hour stay tariffs, GST tax compliance (18%), discount rules, and instant PDF generation.',
    iconName: 'Receipt',
    features: [
      '100% automated PDF bill generator (< 1s)',
      'Bilingual item catalogs (English & Telugu)',
      'WhatsApp API & Email invoice delivery',
      'Financial expense ledgers & Excel export'
    ]
  }
];
