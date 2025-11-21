import { PropertyType, UserRole, User, Property, Agency, Review } from './types';

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      dashboard: 'Owner Dashboard',
      login: 'Sign In',
      logout: 'Sign Out',
      properties: 'Listings',
    },
    hero: {
      title: 'Paradise in Mazatlán',
      subtitle: 'Discover luxury condos, beachfront villas, and colonial treasures in the Pearl of the Pacific.',
      cta: 'Explore Properties'
    },
    filters: {
      title: 'Filters',
      price: 'Price ($USD)',
      size: 'Size',
      type: 'Type',
      beds: 'Beds',
      baths: 'Baths',
      location: 'Zone / Area',
      search: 'Find Properties',
      clear: 'Reset'
    },
    property: {
      price: 'Price',
      size: 'Area',
      location: 'Location',
      contact: 'Contact Agent',
      description: 'About this home',
      features: 'Amenities',
      gallery: 'Gallery',
      video: 'Virtual Tour',
      agent: 'Listing Agent',
      agency: 'Represented by',
      inquirySent: 'Request sent! An agent will contact you shortly.',
      sendInquiry: 'Request Info',
      name: 'Your Name',
      phone: 'Phone',
      offer: 'Offer Amount',
      message: 'Questions / Message'
    },
    agency: {
      about: 'About the Agency',
      listings: 'Active Listings',
      reviews: 'Client Reviews',
      contact: 'Contact',
      writeReview: 'Leave a Review',
      rating: 'Rating',
      submitReview: 'Post Review',
      reviewPlaceholder: 'How was your experience?',
      noReviews: 'No reviews yet.',
      name: 'Your Name'
    },
    dashboard: {
      title: 'Agent Dashboard',
      welcome: 'Hola,',
      createAgency: 'Register Agency',
      createAgent: 'Add Agent',
      addProperty: 'List New Property',
      myProperties: 'My Listings',
      inquiries: 'Leads',
      noInquiries: 'No leads yet.',
      formTitle: 'Listing Details',
      generateAI: 'Auto-Write Description',
      uploadImages: 'Upload Photos',
      save: 'Publish Listing',
      cancel: 'Cancel',
      role: 'Account Role',
      agencies: 'Brokerages',
      agents: 'Realtors'
    },
    types: {
      [PropertyType.HOUSE]: 'Villa / House',
      [PropertyType.APARTMENT]: 'Condo / Apt',
      [PropertyType.COMMERCIAL]: 'Commercial',
      [PropertyType.LAND]: 'Lot / Land'
    },
    map: {
      showMap: 'Map View',
      showList: 'List View'
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      dashboard: 'Panel',
      login: 'Entrar',
      logout: 'Salir',
      properties: 'Propiedades',
    },
    hero: {
      title: 'Paraíso en Mazatlán',
      subtitle: 'Descubre condominios de lujo, villas frente al mar y tesoros coloniales en la Perla del Pacífico.',
      cta: 'Explorar'
    },
    filters: {
      title: 'Filtros',
      price: 'Precio',
      size: 'Tamaño',
      type: 'Tipo',
      beds: 'Recámaras',
      baths: 'Baños',
      location: 'Zona / Colonia',
      search: 'Buscar',
      clear: 'Limpiar'
    },
    property: {
      price: 'Precio',
      size: 'Superficie',
      location: 'Ubicación',
      contact: 'Contactar',
      description: 'Descripción',
      features: 'Amenidades',
      gallery: 'Galería',
      video: 'Video Tour',
      agent: 'Agente',
      agency: 'Agencia',
      inquirySent: '¡Solicitud enviada! Te contactaremos pronto.',
      sendInquiry: 'Pedir Informes',
      name: 'Tu Nombre',
      phone: 'Teléfono',
      offer: 'Oferta / Presupuesto',
      message: 'Mensaje'
    },
    agency: {
      about: 'Sobre Nosotros',
      listings: 'Propiedades',
      reviews: 'Reseñas',
      contact: 'Contacto',
      writeReview: 'Escribir Opinión',
      rating: 'Calificación',
      submitReview: 'Enviar',
      reviewPlaceholder: 'Comparte tu experiencia...',
      noReviews: 'Sin reseñas.',
      name: 'Tu Nombre'
    },
    dashboard: {
      title: 'Panel de Control',
      welcome: 'Hola,',
      createAgency: 'Crear Agencia',
      createAgent: 'Alta Agente',
      addProperty: 'Publicar Propiedad',
      myProperties: 'Mis Propiedades',
      inquiries: 'Prospectos',
      noInquiries: 'Sin prospectos.',
      formTitle: 'Detalles de Propiedad',
      generateAI: 'Generar con IA',
      uploadImages: 'Subir Fotos',
      save: 'Publicar',
      cancel: 'Cancelar',
      role: 'Rol',
      agencies: 'Agencias',
      agents: 'Agentes'
    },
    types: {
      [PropertyType.HOUSE]: 'Casa / Villa',
      [PropertyType.APARTMENT]: 'Condo / Depto',
      [PropertyType.COMMERCIAL]: 'Comercial',
      [PropertyType.LAND]: 'Terreno'
    },
    map: {
      showMap: 'Ver Mapa',
      showList: 'Ver Lista'
    }
  }
};

// Mock Data - Mazatlán Themed
export const MOCK_AGENCIES: Agency[] = [
  { 
    id: 'agc_1', 
    name: 'Pacific Pearl Realty', 
    email: 'info@pacificpearl.mx',
    description: 'Experts in beachfront luxury and Golden Zone investments. We help you find your slice of paradise in Mazatlán.',
    phone: '+52 (669) 123-4567',
    address: 'Av. Camarón Sábalo 100, Zona Dorada',
    rating: 4.8,
    reviewCount: 12,
    logo: 'https://ui-avatars.com/api/?name=Pacific+Pearl&background=0ea5e9&color=fff&size=128&font-size=0.33'
  },
  { 
    id: 'agc_2', 
    name: 'Centro Histórico Homes', 
    email: 'hola@centrohomes.mx',
    description: 'Specializing in restored colonial properties and Olas Altas living. Discover the culture of Old Mazatlán.',
    phone: '+52 (669) 987-6543',
    address: 'Calle Carnaval 45, Centro',
    rating: 4.2,
    reviewCount: 8,
    logo: 'https://ui-avatars.com/api/?name=Centro+Homes&background=fbbf24&color=fff&size=128&font-size=0.33'
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    agencyId: 'agc_1',
    authorName: 'Sarah Johnson',
    rating: 5,
    comment: 'Found us the perfect condo on the Malecon! Amazing views.',
    timestamp: Date.now() - 86400000
  },
  {
    id: 'rev_2',
    agencyId: 'agc_2',
    authorName: 'Miguel Rodriguez',
    rating: 4,
    comment: 'Very knowledgeable about the historic regulations for renovation.',
    timestamp: Date.now() - 172800000
  }
];

export const MOCK_USERS: User[] = [
  { id: 'admin_1', name: 'Admin User', email: 'admin@mazatlanliving.mx', role: UserRole.ADMIN },
  { id: 'agent_1', name: 'Alejandro Ruiz', email: 'alex@pacificpearl.mx', role: UserRole.AGENT, agencyId: 'agc_1' },
  { id: 'agent_2', name: 'Maria Gonzalez', email: 'maria@centrohomes.mx', role: UserRole.AGENT, agencyId: 'agc_2' }
];

// Coordinates: Mazatlán, Sinaloa, Mexico
export const MOCK_PROPERTIES: Property[] = [
  {
    id: 'prop_1',
    agentId: 'agent_1',
    agencyId: 'agc_1',
    title: 'Luxury Condo - Golden Zone',
    description: 'Stunning 10th floor apartment with direct ocean views. Located in the heart of Zona Dorada, steps away from the best restaurants and nightlife. Features infinity pool access and private beach club.',
    price: 425000,
    size: 1450,
    location: 'Zona Dorada',
    neighborhood: 'Sábalo Country',
    bedrooms: 2,
    bathrooms: 2,
    type: PropertyType.APARTMENT,
    images: [
      'https://images.unsplash.com/photo-1512359736792-452d0b46430c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=800&q=80'
    ],
    featuredImageIndex: 0,
    createdAt: Date.now(),
    lat: 23.2358,
    lng: -106.4455
  },
  {
    id: 'prop_2',
    agentId: 'agent_1',
    agencyId: 'agc_1',
    title: 'Modern Villa in Marina',
    description: 'Exclusive property in Marina Mazatlán with private dock slip. Open concept living, marble floors, and a lush tropical garden with pool. Secure gated community.',
    price: 850000,
    size: 3200,
    location: 'Marina Mazatlán',
    neighborhood: 'El Cid',
    bedrooms: 4,
    bathrooms: 4,
    type: PropertyType.HOUSE,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'
    ],
    featuredImageIndex: 0,
    createdAt: Date.now() - 100000,
    lat: 23.2737,
    lng: -106.4543
  },
  {
    id: 'prop_3',
    agentId: 'agent_2',
    agencyId: 'agc_2',
    title: 'Restored Colonial Casa',
    description: 'Beautifully restored 19th-century home in Centro Histórico. High ceilings, original tile floors, and a rooftop terrace with views of the Cathedral and Olas Altas.',
    price: 320000,
    size: 1800,
    location: 'Centro',
    neighborhood: 'Centro Histórico',
    bedrooms: 2,
    bathrooms: 2,
    type: PropertyType.HOUSE,
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599619351208-3e6c839d6828?auto=format&fit=crop&w=800&q=80'
    ],
    featuredImageIndex: 0,
    createdAt: Date.now() - 200000,
    lat: 23.1973,
    lng: -106.4266
  },
  {
    id: 'prop_4',
    agentId: 'agent_2',
    agencyId: 'agc_2',
    title: 'Commercial Space Olas Altas',
    description: 'Prime commercial location on the famous Olas Altas boardwalk. Perfect for a restaurant or boutique hotel. High tourist foot traffic.',
    price: 550000,
    size: 2500,
    location: 'Centro',
    neighborhood: 'Olas Altas',
    bedrooms: 0,
    bathrooms: 2,
    type: PropertyType.COMMERCIAL,
    images: [
      'https://images.unsplash.com/photo-1569388330292-79cc1ec67270?auto=format&fit=crop&w=800&q=80'
    ],
    featuredImageIndex: 0,
    createdAt: Date.now() - 300000,
    lat: 23.1932,
    lng: -106.4289
  }
];