import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'heritage-total-ag-v1',
  updatedAt: '2026-12-19T12:00:00.000Z',
  theme: {
    primaryColor: '#c87f26',
    primaryDarkColor: '#a66619',
    accentColor: '#f3e7d3',
    lightGreenColor: '#b6bc96',
    darkSurfaceColor: '#343516',
    darkCardColor: '#282910',
  },
  business: {
    businessName: 'Heritage Total Ag Solutions',
    shortName: 'Heritage Total Ag',
    brandMonogram: 'HTA',
    ownerName: 'Heritage Total Ag Team',
    assistantName: 'Wendy',
    primaryKeyword: {
      en: 'Land Clearing, Forestry Mulching & Dirt Work',
      es: 'Limpieza de Terrenos, Trituración Forestal y Nivelación',
    },
    cityState: 'St. Augustine, FL',
    serviceArea:
      'St. Augustine, Jacksonville, St. Johns, Palencia, Crescent Beach, Ponte Vedra & Northeast Florida',
    serviceCities: [
      'St. Augustine, FL',
      'Jacksonville, FL',
      'St. Johns, FL',
      'Palencia, FL',
      'Crescent Beach, FL',
      'Ponte Vedra, FL',
    ],
    phone: '(904) 495-6368',
    phoneHref: 'tel:+19044956368',
    email: '',
    operatingHours: {
      en: 'Mon–Sun 9:00 AM–5:00 PM',
      es: 'Lun–Dom 9:00 AM–5:00 PM',
    },
    googleRating: 5.0,
    googleReviewCount: 21,
    googleRatingLabel: {
      en: '5.0 ★ (21 Google Reviews)',
      es: '5.0 ★ (21 Reseñas en Google)',
    },
    logoUrl: '/assets/aistudio/Heritage_Total_Ag_Solutions_Logo_63eca20d.png',
    heroImageUrl:
      'https://heritagetotalag.com/wp-content/uploads/2023/11/heritage-slider-bg-new.jpg',
    assistantAvatarUrl: '/assets/aistudio/Sarah_ad20b330.jpg',
    contractorToolPin: '1234',
    websiteUrl: 'https://heritagetotalag.com/',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61575858651080',
    instagramUrl: '',
    tiktokUrl: '',
    googleMapsUrl: 'https://maps.app.goo.gl/Xhx2svzuJUyjiG7r9',
  },
  pricing: {
    minimumMobilizationFee: 950,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, driveway or brush clearing',
        subtitleEs: 'Lote residencial, acceso o limpieza de maleza',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Underbrush mulching & homesite clearing',
        subtitleEs: 'Trituración de maleza y lote residencial',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre clearing, dirt work or site prep',
        subtitleEs: 'Limpieza, nivelación y preparación de 1 acre',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Estate acreage, pasture or commercial prep',
        subtitleEs: 'Finca, potrero o lote comercial',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: '12% volume discount · Large tracts & farms',
        subtitleEs: '12% descuento · Parcelas grandes y ranchos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Overgrown Grass & Light Underbrush',
        labelEs: 'Pasto Alto y Maleza Ligera',
        descriptionEn: 'Tall weeds, palmetto regrowth, pasture mowing & perimeter clearing',
        descriptionEs: 'Pasto alto, palmetto ligero, limpieza de potreros y linderos',
        fixedRates: {
          '0.25': [950, 1150],
          '0.50': [1150, 1450],
          '1.00': [1550, 1950],
          '2.00': [2800, 3550],
        },
        perAcreRange: [1350, 1750],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Dense Scrub, Palmetto & Mulching',
        labelEs: 'Matorral Denso, Palmetto y Trituración',
        descriptionEn: 'Trees under 8" diameter, saw palmetto, saplings & forestry mulching',
        descriptionEs: 'Árboles menores a 8", palmetto denso, trituración forestal y nivelación',
        fixedRates: {
          '0.25': [1150, 1400],
          '0.50': [1400, 1800],
          '1.00': [2050, 2600],
          '2.00': [3800, 4750],
        },
        perAcreRange: [1800, 2300],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Debris & Dirt Work',
        labelEs: 'Arboleda Densa, Escombros y Nivelación',
        descriptionEn: 'Thick wooded tracts, storm debris haul-off, excavation & finish grading',
        descriptionEs: 'Terrenos boscosos densos, retiro de escombros, excavación y nivelación',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2600, 3350],
          '2.00': [4900, 6200],
        },
        perAcreRange: [2350, 3050],
      },
    ],
    addons: [
      {
        id: 'driveway',
        icon: 'shovel',
        price: 650,
        labelEn: 'Driveway, #57 Stone & Paver Base Prep',
        labelEs: 'Acceso Vehicular, Grava #57 y Base',
        descriptionEn: 'Regrade driveways, elevate parking pads & spread compacted #57 stone',
        descriptionEs: 'Renivelación de accesos, patios de estacionamiento y tendido de grava #57',
      },
      {
        id: 'grading',
        icon: 'truck',
        price: 550,
        labelEn: 'Dirt Work, Drainage Slope & Elevation',
        labelEs: 'Movimiento de Tierra y Pendientes de Drenaje',
        descriptionEn: 'Flood-prevention elevation, fill spreading & precision drainage sloping',
        descriptionEs: 'Elevación contra inundaciones, relleno y pendiente de drenaje pluvial',
      },
      {
        id: 'bushhog',
        icon: 'wrench',
        price: 400,
        labelEn: 'Storm & Construction Debris Removal',
        labelEs: 'Retiro de Escombros y Restos de Tormenta',
        descriptionEn: 'Clear downed limbs, construction clutter & vegetative debris cleanly',
        descriptionEs: 'Retiro limpio de ramas caídas, restos de obra y desechos vegetales',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 475,
        labelEn: 'Root Raking & Stump Extraction',
        labelEs: 'Rastrillado de Raíces y Tocones',
        descriptionEn: 'Dig out stubborn stumps & root systems for clean mowing or building',
        descriptionEs: 'Extracción de tocones y raíces para dejar el terreno listo',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Honoring Land, Renewing Legacy · St. Augustine & Jacksonville, FL · (904) 495-6368',
        es: 'Honrando la Tierra, Renovando el Legado · St. Augustine y Jacksonville, FL · (904) 495-6368',
      },
      licensedLabel: {
        en: 'Honoring Land, Renewing Legacy · St. Augustine, FL',
        es: 'Honrando la Tierra, Renovando el Legado · St. Augustine, FL',
      },
      spanishBadge: {
        en: 'Free On-Site Estimates',
        es: 'Presupuestos Gratis en Sitio',
      },
      subheadline: {
        en: 'Professional land clearing, forestry mulching, debris removal, and precision dirt work serving St. Augustine, Jacksonville, St. Johns, Palencia, and Crescent Beach across Northeast Florida.',
        es: 'Limpieza profesional de terrenos, trituración forestal, retiro de escombros y movimiento de tierra en St. Augustine, Jacksonville, St. Johns, Palencia y Crescent Beach.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Área de Servicio',
      },
      formTitle: {
        en: 'Request a Free Property Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Tell us about your residential or commercial property in Northeast Florida and Heritage Total Ag Solutions will follow up promptly.',
        es: 'Cuéntanos sobre tu propiedad residencial o comercial en el noreste de Florida y Heritage Total Ag Solutions te responderá pronto.',
      },
    },
    estimator: {
      kicker: {
        en: 'Clear, Upfront Project Pricing',
        es: 'Precios Claros y Transparentes',
      },
      title: {
        en: 'Northeast Florida Land Clearing & Mulching Estimator',
        es: 'Calculadora de Desmonte y Trituración Forestal',
      },
      subtitle: {
        en: 'Estimate residential lot clearing, forestry mulching, debris removal, or dirt work in seconds.',
        es: 'Presupuesta limpieza de lotes, trituración forestal, retiro de escombros o nivelación en segundos.',
      },
      bulkDiscountBadge: {
        en: '5+ Acres Volume Discount',
        es: 'Descuento por Volumen 5+ Acres',
      },
      disclaimer: {
        en: 'Final pricing depends on vegetation density, tree diameter, drainage slope, and site access verified during your free on-site walkthrough.',
        es: 'El precio final depende de la densidad de vegetación, diámetro de árboles, pendiente de drenaje y acceso verificados en tu visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Estimate',
        es: 'Fija Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Save this estimate so our Heritage Total Ag Solutions team can review your property and confirm scheduling.',
        es: 'Guarda este rango para que nuestro equipo de Heritage Total Ag Solutions revise tu propiedad y confirme disponibilidad.',
      },
    },
    calendar: {
      kicker: {
        en: 'Direct Field Scheduling',
        es: 'Agenda Tu Visita',
      },
      title: {
        en: 'Schedule an On-Site Property Evaluation',
        es: 'Agenda Tu Evaluación en Sitio',
      },
      subtitle: {
        en: 'Pick a convenient arrival window Monday through Sunday and we will walk your land in St. Augustine or Jacksonville one-on-one.',
        es: 'Elige tu horario disponible de lunes a domingo y recorremos tu terreno en St. Augustine o Jacksonville contigo.',
      },
    },
    services: {
      kicker: {
        en: 'Comprehensive Land Stewardship',
        es: 'Servicios Especializados',
      },
      title: {
        en: 'Land Clearing, Forestry Mulching & Dirt Work',
        es: 'Limpieza de Terrenos, Trituración y Movimiento de Tierra',
      },
      subtitle: {
        en: 'Tailored residential and commercial solutions—from selective forestry mulching and storm debris cleanup to flood-conscious grading and stone lot enhancement across Northeast Florida.',
        es: 'Soluciones residenciales y comerciales: desde trituración forestal selectiva y retiro de escombros hasta nivelación antidrenaje y preparación de estacionamientos.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Northeast Florida Project Showcase',
        es: 'Galería de Proyectos Reales',
      },
      title: {
        en: 'Heritage Total Ag Crew & Transformations',
        es: 'Nuestro Equipo y Resultados en Campo',
      },
      subtitle: {
        en: 'Real clearing transformations, Palencia forestry mulching, Crescent Beach drainage & elevation, and commercial parking prep across St. Augustine and Jacksonville.',
        es: 'Transformaciones reales de terrenos, trituración forestal en Palencia, drenaje residencial en Crescent Beach y nivelación comercial en St. Augustine.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0 ★ Rated on Google',
        es: 'Calificación 5.0 ★ en Google',
      },
      title: {
        en: 'Trusted Across St. Augustine & Jacksonville',
        es: 'La Confianza de Clientes en el Noreste de Florida',
      },
      subtitle: {
        en: 'Homeowners, coastal residents, and commercial businesses count on Heritage Total Ag Solutions for respectful land stewardship, clean finishes, and dependable schedules.',
        es: 'Propietarios, desarrolladores y negocios confían en Heritage Total Ag Solutions por su cuidado del terreno, acabados limpios y cumplimiento puntual.',
      },
      leaveReviewNote: {
        en: 'Based in St. Augustine, FL · View or leave a review on our Google Business Profile.',
        es: 'Ubicados en St. Augustine, FL · Consulta o deja tu reseña en nuestro Perfil de Google.',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing, Mulching & Dirt Work FAQ',
        es: 'Preguntas Sobre Limpieza y Nivelación',
      },
      subtitle: {
        en: 'Answers to common questions about forestry mulching, flood-preventing dirt work, debris removal, and Northeast Florida service coverage.',
        es: 'Respuestas claras sobre trituración forestal, nivelación contra encharcamientos, retiro de escombros y cobertura de servicio.',
      },
    },
    footer: {
      tagline: {
        en: 'Heritage Total Ag Solutions — Honoring Land, Renewing Legacy. Land clearing, forestry mulching, debris removal, and dirt work serving St. Augustine & Jacksonville, FL.',
        es: 'Heritage Total Ag Solutions — Honrando la Tierra, Renovando el Legado. Limpieza de terrenos, trituración forestal, retiro de escombros y nivelación en St. Augustine y Jacksonville, FL.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Wendy with Heritage Total Ag Solutions in St. Augustine, FL. Ask me for an instant land clearing, forestry mulching, or dirt work estimate, or book a free on-site walkthrough!",
      welcomeEs:
        '¡Hola! Soy Wendy de Heritage Total Ag Solutions en St. Augustine, FL. Pregúntame por estimados de desmonte, trituración forestal o nivelación, o agenda una visita gratis.',
      extraInstructions:
        'You are Wendy, the friendly bilingual Virtual Assistant for Heritage Total Ag Solutions. Tagline: "Honoring Land, Renewing Legacy." Headquarters: 4475 U.S. Highway 1 South, Suite 204, St. Augustine, FL 32086. Phone: (904) 495-6368. Website: https://heritagetotalag.com/. Google Profile: https://maps.app.goo.gl/Xhx2svzuJUyjiG7r9 (5.0 stars across 21 Google Reviews). Facebook: https://www.facebook.com/profile.php?id=61575858651080. Hours: Monday–Sunday 9:00 AM–5:00 PM. Service Area: St. Augustine, Jacksonville, St. Johns, Palencia, Crescent Beach, Ponte Vedra & Northeast Florida. Core Services: Land Clearing, Forestry Mulching (eco-friendly brush/sapling mulching up to 8" diameter), Debris Removal (storm & construction debris), and Dirt Work (excavation, flood-preventing elevation, paver foundations, #57 stone driveways & overflow lots, drainage slopes). Minimum mobilization fee is $950; 5+ acres receive a 12% bulk discount. IMPORTANT CHAT FORMAT: Keep every chat bubble short (1–2 brief sentences) and split replies into 2–3 separate short bubbles using `|||` instead of one long block of text.',
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'trees',
      titleEn: 'Land Clearing & Lot Preparation',
      titleEs: 'Limpieza de Terrenos y Lotes',
      summaryEn:
        'Complete clearing of overgrown residential lots, commercial parcels, invasive brush, and unwanted vegetation so your Northeast Florida property is open and build-ready.',
      summaryEs:
        'Limpieza integral de lotes residenciales, parcelas comerciales y maleza invasiva para dejar tu propiedad en el noreste de Florida despejada y lista para construir.',
      highlightsEn: [
        'Residential homesites, commercial lots & acreage',
        'Selective preservation of heritage live oaks',
        'Clean turnover ready for construction or fencing',
      ],
      highlightsEs: [
        'Lotes residenciales, comerciales y fincas',
        'Conservación selectiva de robles maduros',
        'Entrega limpia lista para obra o cercado',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '02',
      icon: 'wheat',
      titleEn: 'Forestry Mulching',
      titleEs: 'Trituración Forestal Ecológica',
      summaryEn:
        'Eco-friendly single-machine forestry mulching clearing dense underbrush and trees under 8 inches into nutrient-rich natural ground cover—without disturbing topsoil or burn piles.',
      summaryEs:
        'Trituración forestal ecológica de un solo paso que convierte maleza y árboles de hasta 8 pulgadas en mantillo protector del suelo, sin quemas ni acarreo.',
      highlightsEn: [
        'Clears brush & trees under 8" cleanly on site',
        'Zero burn piles & erosion-protecting mulch layer',
        'Ideal for assessment & 12% discount on 5+ acres',
      ],
      highlightsEs: [
        'Tritura maleza y árboles de hasta 8" en sitio',
        'Sin quemas y protege el suelo contra la erosión',
        'Ideal para evaluación y 12% menos en 5+ acres',
      ],
    },
    {
      id: 'dirt-work-grading',
      number: '03',
      icon: 'layers',
      titleEn: 'Dirt Work, Grading & Drainage',
      titleEs: 'Movimiento de Tierra y Drenaje',
      summaryEn:
        'Precision excavation, leveling, flood-prevention elevation, paver foundations, and drainage sloping engineered for St. Augustine and coastal Northeast Florida terrain.',
      summaryEs:
        'Excavación precisa, elevación contra inundaciones, bases para adoquines y pendientes de drenaje diseñadas para terrenos de St. Augustine y la costa.',
      highlightsEn: [
        'Flood-preventing elevation & house pad leveling',
        'Drainage swale shaping & runoff grading',
        'Smooth foundation prep for pavers, sheds & builds',
      ],
      highlightsEs: [
        'Elevación contra encharcamientos y losas niveladas',
        'Conformación de pendientes y desagüe pluvial',
        'Preparación firme para adoquines y construcción',
      ],
    },
    {
      id: 'driveways-commercial',
      number: '04',
      icon: 'shovel',
      titleEn: 'Driveways, Parking Pads & #57 Stone',
      titleEs: 'Accesos, Estacionamientos y Grava #57',
      summaryEn:
        'Commercial and residential driveway grading, overflow parking stabilization, and compacted #57 stone spreading to keep heavy vehicles rolling cleanly year-round.',
      summaryEs:
        'Renivelación de accesos residenciales y comerciales, patios de estacionamiento y tendido compactado de grava #57 para tránsito firme todo el año.',
      highlightsEn: [
        'Commercial employee & overflow parking prep',
        'Clean driveway cut-ins & #57 stone spreading',
        'Proper slope pitching to eliminate standing water',
      ],
      highlightsEs: [
        'Estacionamientos comerciales y accesos de obra',
        'Apertura de caminos y tendido de piedra #57',
        'Pendiente correcta para evitar agua estancada',
      ],
    },
    {
      id: 'debris-removal',
      number: '05',
      icon: 'cloud-lightning',
      titleEn: 'Storm & Construction Debris Removal',
      titleEs: 'Retiro de Escombros y Tormentas',
      summaryEn:
        'Thorough cleanup and removal of fallen trees, storm brush, construction leftovers, and overgrown yard piles to restore safety and curb appeal fast.',
      summaryEs:
        'Limpieza y retiro rápido de árboles caídos por tormentas, ramas, residuos de construcción y acumulaciones para recuperar la seguridad de tu propiedad.',
      highlightsEn: [
        'Post-storm timber & downed limb cleanup',
        'Construction site clutter & brush haul-off',
        'Fast turnaround across St. Johns & Duval counties',
      ],
      highlightsEs: [
        'Limpieza tras tormentas y retiro de troncos',
        'Despeje de restos de obra y maleza acumulada',
        'Atención ágil en St. Johns y Jacksonville',
      ],
    },
    {
      id: 'stumps-stewardship',
      number: '06',
      icon: 'disc',
      titleEn: 'Stump Extraction & Land Stewardship',
      titleEs: 'Extracción de Tocones y Cuidado',
      summaryEn:
        'Complete stump removal, root raking, and estate/pasture reclamation guided by our core philosophy: Honoring Land, Renewing Legacy.',
      summaryEs:
        'Extracción completa de tocones, rastrillado de raíces y recuperación de fincas guiados por nuestra filosofía: Honrar la Tierra y Renovar el Legado.',
      highlightsEn: [
        'Full root-ball & surface root clearing',
        'Fence-line corridors & pasture reclamation',
        'Direct service Monday–Sunday at (904) 495-6368',
      ],
      highlightsEs: [
        'Extracción de tocones y limpieza profunda de raíces',
        'Brechas para cercas y recuperación de potreros',
        'Atención directa Lun–Dom al (904) 495-6368',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'heritage-gallery-1',
      url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4Lq4XuV5Wc2BkcVuZ5bNOb_Y6piWR380snVKuiJBdm0BHxCac6TernRW11K5nC7eGsUsb73g5sGkT69oaYOoBNK4rQVsoldbHFkY9u_rrCXBSjTfwCIrnZJhtVtaOVB40NJMgNkpo9uFk=s1360-w1360-h1020-rw',
      titleEn: 'St. Augustine Property Transformation',
      titleEs: 'Transformación de Terreno en St. Augustine',
      locationEn: 'St. Augustine, FL',
      locationEs: 'St. Augustine, FL',
      captionEn:
        'Featured Google Business Profile showcase highlighting clean land clearing, site prep, and open ground finish in Northeast Florida.',
      captionEs:
        'Proyecto destacado de nuestro perfil de Google mostrando limpieza integral, preparación y acabado parejo del terreno en el noreste de Florida.',
    },
    {
      id: 'heritage-gallery-2',
      url: 'https://heritagetotalag.com/wp-content/uploads/2023/12/project-1-a.jpg',
      titleEn: 'Palencia Forestry Mulching — Phase I',
      titleEs: 'Trituración Forestal en Palencia — Fase I',
      locationEn: 'Palencia, FL',
      locationEs: 'Palencia, FL',
      captionEn:
        'Clearing dense underbrush and trees under 8 inches in diameter so landowners can walk and plan development clearly.',
      captionEs:
        'Desmonte de maleza densa y árboles menores de 8 pulgadas para facilitar el recorrido y planeación de obra.',
    },
    {
      id: 'heritage-gallery-3',
      url: 'https://heritagetotalag.com/wp-content/uploads/2023/12/project-1-b.jpg',
      titleEn: 'Selective Mulching & Canopy Preservation',
      titleEs: 'Trituración Selectiva y Conservación',
      locationEn: 'Palencia, FL',
      locationEs: 'Palencia, FL',
      captionEn:
        'Precision forestry mulching opening clear sightlines while preserving mature heritage trees and protective soil mulch.',
      captionEs:
        'Trituración de precisión que abre visibilidad completa respetando árboles maduros y dejando mantillo natural.',
    },
    {
      id: 'heritage-gallery-4',
      url: 'https://heritagetotalag.com/wp-content/uploads/2023/12/project-1-c.jpg',
      titleEn: 'Cleared Acreage Ready for Design',
      titleEs: 'Parcela Despejada Lista para Diseño',
      locationEn: 'Palencia, FL',
      locationEs: 'Palencia, FL',
      captionEn:
        'Finished wooded tract converted into accessible, walk-ready acreage with zero burn piles or hauled debris.',
      captionEs:
        'Terreno arbolado convertido en espacio limpio y transitable sin pilas de quema ni costos extras de acarreo.',
    },
    {
      id: 'heritage-gallery-5',
      url: 'https://heritagetotalag.com/wp-content/uploads/2024/01/small-residency-1.jpg',
      titleEn: 'Coastal Flood Elevation & Drainage Grading',
      titleEs: 'Elevación y Drenaje Residencial Costero',
      locationEn: 'Crescent Beach, FL',
      locationEs: 'Crescent Beach, FL',
      captionEn:
        'Residential land enhancement elevating parking surfaces and pitching slopes properly to prevent coastal flooding.',
      captionEs:
        'Mejoramiento residencial elevando el estacionamiento y dando pendiente adecuada para evitar encharcamientos.',
    },
    {
      id: 'heritage-gallery-6',
      url: 'https://heritagetotalag.com/wp-content/uploads/2024/01/small-residency-2.jpg',
      titleEn: 'Residential Paver Base & Site Prep',
      titleEs: 'Base para Adoquines y Preparación',
      locationEn: 'Crescent Beach, FL',
      locationEs: 'Crescent Beach, FL',
      captionEn:
        'Compact dirt work and level foundation preparation engineered for residential pavers and long-term curb appeal.',
      captionEs:
        'Compactación y nivelación precisa lista para instalación de adoquines y acabado residencial duradero.',
    },
    {
      id: 'heritage-gallery-7',
      url: 'https://heritagetotalag.com/wp-content/uploads/2024/01/mojos-tacos-1.jpg',
      titleEn: 'Commercial Driveway & Parking Regrading',
      titleEs: 'Acceso Comercial y Estacionamiento',
      locationEn: 'St. Augustine Beach, FL',
      locationEs: 'St. Augustine Beach, FL',
      captionEn:
        'Mojos Tacos Island Side commercial enhancement regrading employee drive paths and high-traffic overflow parking.',
      captionEs:
        'Mejora comercial en Mojos Tacos Island Side reperfilando accesos de personal y área de estacionamiento adicional.',
    },
    {
      id: 'heritage-gallery-8',
      url: 'https://heritagetotalag.com/wp-content/uploads/2024/01/mojos-tacos-2.jpg',
      titleEn: '#57 Stone Spread & Commercial Finish',
      titleEs: 'Tendido de Grava #57 y Acabado Comercial',
      locationEn: 'St. Augustine Beach, FL',
      locationEs: 'St. Augustine Beach, FL',
      captionEn:
        'Fresh #57 stone base spread and graded cleanly for dependable year-round drainage and heavy customer vehicle access.',
      captionEs:
        'Tendido uniforme de grava #57 y nivelación limpia para drenaje confiable y acceso vehicular continuo.',
    },
    {
      id: 'heritage-gallery-9',
      url: 'https://heritagetotalag.com/wp-content/uploads/2023/11/land-clearing.jpg',
      titleEn: 'Full-Scope Land Clearing & Earthwork',
      titleEs: 'Desmonte Completo y Movimiento de Tierra',
      locationEn: 'Jacksonville & St. Johns, FL',
      locationEs: 'Jacksonville y St. Johns, FL',
      captionEn:
        'Heavy-duty equipment tackling overgrown brush, storm debris, and site preparation across Northeast Florida.',
      captionEs:
        'Maquinaria especializada resolviendo desmonte de maleza densa, escombros y preparación de obra en el noreste de Florida.',
    },
  ],
  reviews: [
    {
      id: 'rev-st-augustine-lot',
      author: 'St. Augustine Property Owner',
      location: 'St. Augustine, FL',
      rating: 5,
      dateEn: '5.0 ★ Google Review',
      dateEs: 'Reseña 5.0 ★ Google',
      textEn:
        'Heritage Total Ag Solutions transformed our overgrown lot quickly and respectfully. They kept all the mature oaks we wanted to save and left the ground clean and ready for planning.',
      textEs:
        'Heritage Total Ag Solutions transformó nuestro lote invadido con rapidez y cuidado. Conservaron todos los robles maduros y dejaron el terreno limpio y listo para planificar.',
    },
    {
      id: 'rev-palencia-mulching',
      author: 'Palencia Homeowner',
      location: 'Palencia, FL',
      rating: 5,
      dateEn: '5.0 ★ Google Review',
      dateEs: 'Reseña 5.0 ★ Google',
      textEn:
        'Forestry mulching cleared years of thick palmetto and saplings under 8 inches without tearing up our yard or leaving burn piles. Communication was top-notch from quote to finish.',
      textEs:
        'La trituración forestal eliminó años de palmetto denso y arbustos menores de 8 pulgadas sin dañar el terreno ni dejar quemas. Excelente comunicación de principio a fin.',
    },
    {
      id: 'rev-crescent-beach-dirt',
      author: 'Crescent Beach Homeowner',
      location: 'Crescent Beach, FL',
      rating: 5,
      dateEn: '5.0 ★ Google Review',
      dateEs: 'Reseña 5.0 ★ Google',
      textEn:
        'They elevated our parking area, prepped a rock-solid paver foundation, and graded the drainage slope so coastal storms no longer pool water near our home.',
      textEs:
        'Elevaron nuestra zona de estacionamiento, prepararon la base para adoquines y corrigieron la pendiente de drenaje para evitar inundaciones por lluvia.',
    },
    {
      id: 'rev-mojos-commercial',
      author: 'Island Side Business Owner',
      location: 'St. Augustine Beach, FL',
      rating: 5,
      dateEn: '5.0 ★ Google Review',
      dateEs: 'Reseña 5.0 ★ Google',
      textEn:
        'Reliable commercial grading crew! They reshaped our employee driveway and spread #57 stone across overflow parking smoothly without disrupting our daily hours.',
      textEs:
        'Equipo comercial muy confiable. Reperfilaron el acceso y tendieron grava #57 en nuestro estacionamiento sin interrumpir la operación diaria del negocio.',
    },
    {
      id: 'rev-jacksonville-debris',
      author: 'Jacksonville Landowner',
      location: 'Jacksonville, FL',
      rating: 5,
      dateEn: '5.0 ★ Google Review',
      dateEs: 'Reseña 5.0 ★ Google',
      textEn:
        'After storm damage left downed timber and brush everywhere, Heritage Total Ag Solutions arrived on schedule, hauled away the debris, and graded everything cleanly.',
      textEs:
        'Tras los daños por tormenta, llegaron puntuales, retiraron todos los troncos y ramas y dejaron el terreno completamente nivelado y ordenado.',
    },
    {
      id: 'rev-st-johns-acreage',
      author: 'St. Johns Estate Owner',
      location: 'St. Johns, FL',
      rating: 5,
      dateEn: '5.0 ★ Google Review',
      dateEs: 'Reseña 5.0 ★ Google',
      textEn:
        'Honest pricing, dependable equipment, and true pride in honoring the land. Easily the cleanest land clearing experience we have had in Northeast Florida.',
      textEs:
        'Precio honesto, maquinaria confiable y verdadero compromiso con el cuidado de la tierra. Sin duda el mejor servicio de desmonte en el noreste de Florida.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does Heritage Total Ag Solutions serve?',
      questionEs: '¿Qué zonas atiende Heritage Total Ag Solutions?',
      answerEn:
        'We are based in St. Augustine, FL (4475 U.S. Highway 1 South, Suite 204) and proudly serve St. Augustine, Jacksonville, St. Johns, Palencia, Crescent Beach, Ponte Vedra, and surrounding Northeast Florida communities.',
      answerEs:
        'Estamos ubicados en St. Augustine, FL (4475 U.S. Highway 1 South, Suite 204) y atendemos St. Augustine, Jacksonville, St. Johns, Palencia, Crescent Beach, Ponte Vedra y todo el noreste de Florida.',
    },
    {
      id: 'faq-hours',
      questionEn: 'What are your hours and how do I schedule a free estimate?',
      questionEs: '¿Cuáles son sus horarios y cómo agendo un presupuesto gratis?',
      answerEn:
        'We operate 7 days a week, Monday through Sunday from 9:00 AM to 5:00 PM. You can reserve an on-site evaluation window on the live calendar above, chat with Wendy, or call us directly at (904) 495-6368.',
      answerEs:
        'Atendemos los 7 días de la semana, de lunes a domingo de 9:00 AM a 5:00 PM. Puedes reservar tu visita en el calendario arriba, hablar con Wendy o llamarnos al (904) 495-6368.',
    },
    {
      id: 'faq-mulching-vs-clearing',
      questionEn: 'How does eco-friendly forestry mulching differ from full land clearing?',
      questionEs: '¿En qué se diferencia la trituración forestal del desmonte completo?',
      answerEn:
        'Forestry mulching grinds underbrush and trees under 8 inches in diameter into natural topsoil mulch with no burn piles or haul-off fees—preserving mature oaks and preventing erosion. Full land clearing and dirt work remove stumps, grade slopes, and prep pads for foundations or driveways.',
      answerEs:
        'La trituración forestal muele maleza y árboles menores de 8 pulgadas convirtiéndolos en mantillo orgánico sin quemas ni acarreos, protegiendo el suelo y árboles grandes. El desmonte completo incluye extracción de tocones y nivelación para construcción o accesos.',
    },
    {
      id: 'faq-pricing',
      questionEn: 'How is pricing calculated and do you serve both residential and commercial sites?',
      questionEs: '¿Cómo calculan el precio y atienden proyectos residenciales y comerciales?',
      answerEn:
        'Yes—we handle both residential enhancements (flood elevation, paver prep, lot clearing) and commercial sites (driveways, #57 stone parking lots, clearing). Pricing is based on acreage, brush density, and dirt work scope, with a $950 minimum and a 12% volume discount on 5+ acres. Every quote is confirmed free on-site.',
      answerEs:
        'Sí, atendemos proyectos residenciales (elevación contra inundaciones, base para adoquines, lotes) y comerciales (accesos, grava #57, desmonte). El precio depende del tamaño, vegetación y nivelación, con tarifa mínima de $950 y 12% de descuento en 5+ acres.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 950;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 950;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 950;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
