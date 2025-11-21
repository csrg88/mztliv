import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleGenAI } from '@google/genai';

// --- TYPES & CONSTANTS ---

const UserRole = {
  ADMIN: 'ADMIN',
  AGENCY: 'AGENCY',
  AGENT: 'AGENT',
  BUYER: 'BUYER'
};

const PropertyType = {
  HOUSE: 'HOUSE',
  APARTMENT: 'APARTMENT',
  COMMERCIAL: 'COMMERCIAL',
  LAND: 'LAND'
};

const TRANSLATIONS = {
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

const MOCK_AGENCIES = [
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

const MOCK_REVIEWS = [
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

const MOCK_USERS = [
  { id: 'admin_1', name: 'Admin User', email: 'admin@mazatlanliving.mx', role: UserRole.ADMIN },
  { id: 'agent_1', name: 'Alejandro Ruiz', email: 'alex@pacificpearl.mx', role: UserRole.AGENT, agencyId: 'agc_1' },
  { id: 'agent_2', name: 'Maria Gonzalez', email: 'maria@centrohomes.mx', role: UserRole.AGENT, agencyId: 'agc_2' }
];

const MOCK_PROPERTIES = [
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

// --- SERVICES ---

// Notification Service
const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    console.warn("This browser does not support desktop notification");
    return;
  }
  if (Notification.permission !== "denied") {
    await Notification.requestPermission();
  }
};

const sendNotification = (title, body) => {
  if (!("Notification" in window)) return;
  if (Notification.permission === "granted") {
    new Notification(title, {
      body,
      icon: 'https://cdn-icons-png.flaticon.com/512/25/25694.png'
    });
  }
};

// Gemini Service
const getApiKey = () => {
  if (window.process && window.process.env && window.process.env.API_KEY) {
    return window.process.env.API_KEY;
  }
  return '';
};

const generatePropertyDescription = async (
  type,
  bedrooms,
  bathrooms,
  size,
  location,
  price,
  highlights,
  language
) => {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn("No API Key provided for Gemini. Edit index.html to add it.");
    return "AI generation unavailable. Please set your API KEY in index.html.";
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `
    Act as a professional real estate copywriter. Write a compelling and attractive property description for a listing.
    Language: ${language === 'en' ? 'English' : 'Spanish'}
    
    Details:
    - Type: ${type}
    - Bedrooms: ${bedrooms}
    - Bathrooms: ${bathrooms}
    - Size: ${size} sq ft / m²
    - Location: ${location}
    - Price: ${price}
    - Key Highlights: ${highlights}
    
    Keep it under 150 words. Focus on the lifestyle and benefits.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("Error generating description:", error);
    return "Error generating description. Please check your API Key or try again.";
  }
};

// --- UI COMPONENTS ---

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "px-4 py-2 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-secondary text-white hover:bg-blue-600",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    outline: "border-2 border-secondary text-secondary hover:bg-blue-50",
    danger: "bg-red-500 text-white hover:bg-red-600"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Input = ({ label, className = '', ...props }) => (
  <div className="mb-3 w-full">
    {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <input 
      className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${className}`}
      {...props}
    />
  </div>
);

const Select = ({ label, children, className = '', ...props }) => (
  <div className="mb-3 w-full">
    {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <select 
      className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${className}`}
      {...props}
    >
      {children}
    </select>
  </div>
);

const TextArea = ({ label, className = '', ...props }) => (
  <div className="mb-3 w-full">
    {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <textarea 
      className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent ${className}`}
      {...props}
    />
  </div>
);

const StarRating = ({ rating, count, size = 'sm', onRate }) => {
  const stars = [1, 2, 3, 4, 5];
  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-base',
    lg: 'text-xl'
  };

  return (
    <div className="flex items-center gap-1">
      {stars.map(star => (
        <i 
          key={star} 
          className={`fas fa-star ${sizeClasses[size]} ${star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'} ${onRate ? 'cursor-pointer hover:text-yellow-500' : ''}`}
          onClick={() => onRate && onRate(star)}
        ></i>
      ))}
      {count !== undefined && (
        <span className="text-gray-500 text-xs ml-1">({count})</span>
      )}
    </div>
  );
};

// --- FEATURE COMPONENTS ---

const PropertyCard = ({ property, agency, onClick, onAgencyClick, language }) => {
  const t = TRANSLATIONS[language].property;
  const tTypes = TRANSLATIONS[language].types;

  const formatPrice = (price) => {
    return new Intl.NumberFormat(language === 'en' ? 'en-US' : 'es-ES', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);
  };

  const featuredImg = property.images[property.featuredImageIndex] || property.images[0];

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer group border border-gray-100 flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={featuredImg} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2 bg-secondary text-white text-xs font-bold px-2 py-1 rounded shadow">
          {tTypes[property.type]}
        </div>
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-3">
          <p className="text-white font-bold text-lg">{formatPrice(property.price)}</p>
        </div>
      </div>
      
      <div className="p-4 flex-grow">
        <h3 className="font-bold text-gray-800 mb-1 truncate">{property.title}</h3>
        <p className="text-gray-500 text-sm mb-3 flex items-center">
          <i className="fas fa-map-marker-alt mr-1 text-accent"></i>
          {property.neighborhood}, {property.location}
        </p>
        
        <div className="flex justify-between text-sm text-gray-600 border-t pt-3 mb-2">
          <span><i className="fas fa-bed mr-1"></i> {property.bedrooms} Beds</span>
          <span><i className="fas fa-bath mr-1"></i> {property.bathrooms} Baths</span>
          <span><i className="fas fa-ruler-combined mr-1"></i> {property.size} sqft</span>
        </div>
      </div>

      {agency && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <div 
            onClick={(e) => { e.stopPropagation(); onAgencyClick(agency.id); }}
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 rounded transition-colors -ml-1"
          >
            {agency.logo && <img src={agency.logo} className="w-6 h-6 rounded-full" alt={agency.name} />}
            <span className="text-xs font-semibold text-gray-700 hover:text-secondary">{agency.name}</span>
          </div>
          <StarRating rating={agency.rating} count={agency.reviewCount} size="sm" />
        </div>
      )}
    </div>
  );
};

const ImageGallery = ({ images, videoUrl }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="space-y-4">
      {/* Main View */}
      <div className="relative w-full h-64 md:h-96 bg-gray-100 rounded-lg overflow-hidden group">
        {showVideo && videoUrl ? (
           <div className="w-full h-full flex items-center justify-center bg-black text-white">
             <p>Video Player Simulation (URL: {videoUrl})</p>
             <button 
                onClick={() => setShowVideo(false)}
                className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white hover:bg-black/70"
             >
               <i className="fas fa-times"></i>
             </button>
           </div>
        ) : (
          <img 
            src={images[activeIndex]} 
            alt="Property Main" 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        )}
        
        {!showVideo && (
          <>
            <button 
              onClick={(e) => { e.stopPropagation(); setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1)); }}
              className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1)); }}
              className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto py-2">
        {images.map((img, idx) => (
          <button 
            key={idx}
            onClick={() => { setShowVideo(false); setActiveIndex(idx); }}
            className={`relative flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 ${activeIndex === idx && !showVideo ? 'border-secondary' : 'border-transparent'}`}
          >
            <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
          </button>
        ))}
        {videoUrl && (
          <button 
            onClick={() => setShowVideo(true)}
            className={`relative flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 bg-gray-900 flex items-center justify-center ${showVideo ? 'border-secondary' : 'border-transparent'}`}
          >
            <i className="fas fa-play text-white text-xl"></i>
          </button>
        )}
      </div>
    </div>
  );
};

const Map = ({ 
  properties, 
  selectedProperty, 
  onSelectProperty, 
  language,
  enablePopup = true
}) => {
  const mapRef = useRef(null);
  const leafletMap = useRef(null);
  const markersRef = useRef([]);
  
  // Default center: Mazatlán, Mexico
  const defaultCenter = [23.2494, -106.4111];
  const [popupProperty, setPopupProperty] = useState(null);

  useEffect(() => {
    if (!mapRef.current || leafletMap.current) return;
    
    // Initialize Map
    const L = window.L;
    if (!L) return;

    const map = L.map(mapRef.current, {
      center: defaultCenter,
      zoom: 13,
      zoomControl: true, 
      attributionControl: false,
      dragging: true, 
      scrollWheelZoom: false, 
      doubleClickZoom: true
    });
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);
    
    leafletMap.current = map;
  }, []);

  useEffect(() => {
    const L = window.L;
    if (!leafletMap.current || !L) return;
    
    markersRef.current.forEach(m => leafletMap.current.removeLayer(m));
    markersRef.current = [];

    if (properties.length === 0) {
        leafletMap.current.setView(defaultCenter, 13);
        return;
    }

    const bounds = L.latLngBounds();

    properties.forEach(p => {
      const isSelected = selectedProperty?.id === p.id;
      const priceFormatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
        notation: 'compact' 
      }).format(p.price);

      const iconHtml = `
        <div class="absolute -translate-x-1/2 -translate-y-full cursor-pointer transition-all transform duration-200 hover:z-50 hover:scale-110 ${isSelected ? 'z-50 scale-110' : 'z-10'}">
            <div class="whitespace-nowrap bg-white text-sky-900 font-bold text-xs px-2 py-1 rounded-lg shadow-lg border ${isSelected ? 'border-accent bg-sky-900 text-white' : 'border-sky-200 hover:scale-105'}">
               ${priceFormatted}
            </div>
            <div class="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] ${isSelected ? 'border-t-sky-900' : 'border-t-white'} mx-auto drop-shadow-sm"></div>
        </div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'bg-transparent !w-0 !h-0 !border-none', 
        iconSize: [0, 0], 
        iconAnchor: [0, 0] 
      });

      const marker = L.marker([p.lat, p.lng], { icon }).addTo(leafletMap.current);
      
      marker.on('click', () => {
        if (enablePopup) {
            setPopupProperty(p);
            onSelectProperty(p);
        }
        leafletMap.current.setView([p.lat, p.lng], 15, { animate: true });
      });

      markersRef.current.push(marker);
      bounds.extend([p.lat, p.lng]);
    });

    if (properties.length === 1) {
         const p = properties[0];
         setTimeout(() => {
             leafletMap.current.invalidateSize();
             leafletMap.current.setView([p.lat, p.lng], 15);
         }, 100);
    } else if (!selectedProperty && properties.length > 0) {
       leafletMap.current.fitBounds(bounds, { padding: [50, 50] });
    }

  }, [properties, selectedProperty, enablePopup]);

  useEffect(() => {
    if (!enablePopup) {
        setPopupProperty(null);
        return;
    }
    if (!selectedProperty) {
        setPopupProperty(null);
    } else {
        setPopupProperty(selectedProperty);
    }
  }, [selectedProperty, enablePopup]);

  return (
    <div className="relative w-full h-full">
      <div id="map" ref={mapRef} className="w-full h-full z-0" />
      {enablePopup && popupProperty && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-[500]">
             <div className="relative">
                <button 
                    onClick={(e) => { e.stopPropagation(); setPopupProperty(null); onSelectProperty(null); }}
                    className="absolute -top-2 -right-2 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center shadow-md z-10 hover:bg-sky-800"
                >
                    <i className="fas fa-times text-xs"></i>
                </button>
                <PropertyCard 
                    property={popupProperty}
                    onClick={() => onSelectProperty(popupProperty)} 
                    onAgencyClick={() => {}} 
                    language={language}
                />
             </div>
        </div>
      )}
    </div>
  );
};

const ContactForm = ({ propertyId, agentId, language, onClose }) => {
  const t = TRANSLATIONS[language].property;
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    offer: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Inquiry sent:', { ...formData, propertyId, agentId });
    sendNotification("New Property Inquiry", `Offer of $${formData.offer} from ${formData.name}`);

    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="p-6 text-center bg-green-50 rounded-lg">
        <i className="fas fa-check-circle text-green-500 text-4xl mb-3"></i>
        <h3 className="text-xl font-bold text-green-700">{t.inquirySent}</h3>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
      <h3 className="text-xl font-bold mb-4 text-primary">{t.contact}</h3>
      <Input 
        label={t.name} 
        required 
        value={formData.name} 
        onChange={e => setFormData({...formData, name: e.target.value})}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
          label={t.phone} 
          type="tel" 
          required 
          value={formData.phone} 
          onChange={e => setFormData({...formData, phone: e.target.value})}
        />
         <Input 
          label="Email (Optional)" 
          type="email"
          value={formData.email} 
          onChange={e => setFormData({...formData, email: e.target.value})}
        />
      </div>
      <Input 
        label={t.offer} 
        type="number" 
        required 
        value={formData.offer} 
        onChange={e => setFormData({...formData, offer: e.target.value})}
      />
      <TextArea 
        label={t.message}
        rows={4}
        value={formData.message}
        onChange={e => setFormData({...formData, message: e.target.value})}
      />
      <Button type="submit" className="w-full mt-2">
        <i className="fas fa-paper-plane"></i> {t.sendInquiry}
      </Button>
    </form>
  );
};

const PropertyFilters = ({ filters, setFilters, language }) => {
  const t = TRANSLATIONS[language].filters;
  const tTypes = TRANSLATIONS[language].types;
  const [isOpen, setIsOpen] = useState(true);

  const handleChange = (field, value) => {
    setFilters({ ...filters, [field]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4 transition-all duration-300 overflow-hidden">
      <div 
        className="flex justify-between items-center p-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
           <h2 className="text-sm font-bold text-primary uppercase tracking-wide flex items-center">
              <i className="fas fa-filter mr-2 text-secondary"></i>{t.title}
           </h2>
           {!isOpen && (
             <span className="text-xs text-gray-400 ml-2">
               {filters.location || filters.type || 'Click to expand'}
             </span>
           )}
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={(e) => {
                e.stopPropagation();
                setFilters({
                    minPrice: 0, maxPrice: 10000000,
                    minSize: 0, maxSize: 10000,
                    bedrooms: '', bathrooms: '',
                    type: '', location: ''
                });
            }}
            className="text-xs text-gray-500 hover:text-red-500 font-medium underline"
          >
            {t.clear}
          </button>
          <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'} text-gray-400 transition-transform duration-300`}></i>
        </div>
      </div>
      
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-4 pt-0 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            <Input 
            label={t.location}
            placeholder="City, Neighborhood..." 
            value={filters.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="mb-0"
            />
            <Select 
            label={t.type}
            value={filters.type}
            onChange={(e) => handleChange('type', e.target.value)}
            className="mb-0"
            >
            <option value="">All Types</option>
            {Object.values(PropertyType).map(pt => (
                <option key={pt} value={pt}>{tTypes[pt]}</option>
            ))}
            </Select>
            <div className="flex gap-2">
            <Input 
                label="Min Price" 
                type="number" 
                placeholder="Min"
                value={filters.minPrice || ''}
                onChange={(e) => handleChange('minPrice', Number(e.target.value))}
                className="mb-0"
            />
            <Input 
                label="Max Price" 
                type="number" 
                placeholder="Max"
                value={filters.maxPrice || ''}
                onChange={(e) => handleChange('maxPrice', Number(e.target.value))}
                className="mb-0"
            />
            </div>
            <div className="flex gap-2">
            <Input 
                label="Min Size" 
                type="number" 
                placeholder="Sq Ft"
                value={filters.minSize || ''}
                onChange={(e) => handleChange('minSize', Number(e.target.value))}
                className="mb-0"
            />
            <Input 
                label="Max Size" 
                type="number" 
                placeholder="Sq Ft"
                value={filters.maxSize || ''}
                onChange={(e) => handleChange('maxSize', Number(e.target.value))}
                className="mb-0"
            />
            </div>
            <div className="flex gap-2 lg:col-span-2 lg:w-1/2">
            <Input 
                label={t.beds} 
                type="number" 
                placeholder="0+"
                value={filters.bedrooms}
                onChange={(e) => handleChange('bedrooms', e.target.value ? Number(e.target.value) : '')}
                className="mb-0"
            />
            <Input 
                label={t.baths} 
                type="number" 
                placeholder="0+"
                value={filters.bathrooms}
                onChange={(e) => handleChange('bathrooms', e.target.value ? Number(e.target.value) : '')}
                className="mb-0"
            />
            </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = ({ user, properties, addProperty, language }) => {
  const t = TRANSLATIONS[language].dashboard;
  const [showAddForm, setShowAddForm] = useState(false);
  
  const [newProp, setNewProp] = useState({
    type: PropertyType.APARTMENT,
    bedrooms: 1,
    bathrooms: 1,
    size: 0,
    price: 0,
    location: '',
    neighborhood: '',
    title: '',
    description: '',
    images: ['https://images.unsplash.com/photo-1600596542815-e32cb0fc74cf?auto=format&fit=crop&w=800&q=80'],
    agentId: user.id,
    featuredImageIndex: 0
  });
  const [generating, setGenerating] = useState(false);

  const handleGenerateDescription = async () => {
    setGenerating(true);
    const desc = await generatePropertyDescription(
      newProp.type,
      newProp.bedrooms || 0,
      newProp.bathrooms || 0,
      newProp.size || 0,
      `${newProp.neighborhood}, ${newProp.location}`,
      newProp.price || 0,
      newProp.title || "Great investment",
      language
    );
    setNewProp({ ...newProp, description: desc });
    setGenerating(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newProp.title && newProp.price && newProp.location) {
      addProperty({
        ...newProp,
        id: `prop_${Date.now()}`,
        agentId: user.id,
        createdAt: Date.now()
      });
      setShowAddForm(false);
    }
  };

  if (user.role === UserRole.ADMIN) {
    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-primary">{t.title} - Admin</h1>
          <Button><i className="fas fa-plus mr-2"></i> {t.createAgency}</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
            <h3 className="text-lg font-bold mb-2 text-secondary">Statistics</h3>
            <p className="text-3xl font-bold text-primary">12</p>
            <p className="text-gray-500 text-sm">{t.agencies}</p>
          </div>
        </div>
      </div>
    );
  }

  if (user.role === UserRole.AGENT) {
    const myProperties = properties.filter(p => p.agentId === user.id);

    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-primary">{t.title}</h1>
          <Button onClick={() => setShowAddForm(true)}><i className="fas fa-plus mr-2"></i> {t.addProperty}</Button>
        </div>

        {showAddForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-xl w-full max-w-2xl p-6 m-auto">
              <h2 className="text-xl font-bold mb-4">{t.formTitle}</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Title" required value={newProp.title} onChange={e => setNewProp({...newProp, title: e.target.value})} className="md:col-span-2" />
                <Select label="Type" value={newProp.type} onChange={e => setNewProp({...newProp, type: e.target.value})}>
                  {Object.values(PropertyType).map(pt => <option key={pt} value={pt}>{pt}</option>)}
                </Select>
                <Input label="Price ($)" type="number" required value={newProp.price || ''} onChange={e => setNewProp({...newProp, price: Number(e.target.value)})} />
                <Input label="Size (sq ft)" type="number" required value={newProp.size || ''} onChange={e => setNewProp({...newProp, size: Number(e.target.value)})} />
                <Input label="Location (City)" required value={newProp.location} onChange={e => setNewProp({...newProp, location: e.target.value})} />
                <Input label="Neighborhood" required value={newProp.neighborhood} onChange={e => setNewProp({...newProp, neighborhood: e.target.value})} />
                <Input label="Bedrooms" type="number" required value={newProp.bedrooms || ''} onChange={e => setNewProp({...newProp, bedrooms: Number(e.target.value)})} />
                <Input label="Bathrooms" type="number" required value={newProp.bathrooms || ''} onChange={e => setNewProp({...newProp, bathrooms: Number(e.target.value)})} />
                <div className="md:col-span-2">
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <button 
                      type="button" 
                      onClick={handleGenerateDescription}
                      disabled={generating}
                      className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded hover:bg-purple-200 flex items-center gap-1"
                    >
                      {generating ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-magic"></i>}
                      {t.generateAI}
                    </button>
                  </div>
                  <TextArea 
                    rows={4}
                    required 
                    value={newProp.description} 
                    onChange={e => setNewProp({...newProp, description: e.target.value})}
                  />
                </div>
                <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                  <Button type="button" variant="secondary" onClick={() => setShowAddForm(false)}>{t.cancel}</Button>
                  <Button type="submit">{t.save}</Button>
                </div>
              </form>
            </div>
          </div>
        )}

        <h2 className="text-lg font-bold mb-4 text-gray-700">{t.myProperties}</h2>
        <div className="bg-white rounded-lg shadow overflow-hidden">
           <table className="min-w-full divide-y divide-gray-200">
             <thead className="bg-gray-50">
               <tr>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                 <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
               </tr>
             </thead>
             <tbody className="bg-white divide-y divide-gray-200">
                {myProperties.map(p => (
                  <tr key={p.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <img className="h-10 w-10 rounded-full object-cover" src={p.images[0]} alt="" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{p.title}</div>
                          <div className="text-sm text-gray-500">{p.neighborhood}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${p.price.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(p.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <a href="#" className="text-secondary hover:text-blue-900">Edit</a>
                    </td>
                  </tr>
                ))}
             </tbody>
           </table>
        </div>
      </div>
    );
  }

  return <div>Role dashboard not implemented for this demo.</div>;
};

const AgencyProfile = ({ 
  agency, listings, reviews, onAddReview, onPropertyClick, language, onBack 
}) => {
  const t = TRANSLATIONS[language].agency;
  const [activeTab, setActiveTab] = useState('listings');
  const [authorName, setAuthorName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    const newReview = {
      id: `rev_${Date.now()}`,
      agencyId: agency.id,
      authorName: authorName || 'Anonymous',
      rating: reviewRating,
      comment: reviewText,
      timestamp: Date.now()
    };

    setTimeout(() => {
        onAddReview(newReview);
        setAuthorName('');
        setReviewText('');
        setReviewRating(5);
        setSubmitting(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <Button variant="secondary" onClick={onBack} className="mb-4">
         <i className="fas fa-arrow-left"></i> Back
      </Button>

      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
        <div className="h-32 bg-gradient-to-r from-blue-600 to-blue-400"></div>
        <div className="px-6 pb-6 relative">
          <div className="flex flex-col md:flex-row items-start md:items-end -mt-12 mb-4 gap-4">
            <img 
              src={agency.logo || "https://via.placeholder.com/128"} 
              alt={agency.name} 
              className="w-24 h-24 rounded-xl border-4 border-white shadow-md bg-white"
            />
            <div className="flex-grow">
              <h1 className="text-3xl font-bold text-gray-800">{agency.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                 <StarRating rating={agency.rating} count={agency.reviewCount} size="md" />
                 <span className="text-gray-400">•</span>
                 <span className="text-gray-600 text-sm"><i className="fas fa-map-marker-alt mr-1"></i> {agency.address}</span>
              </div>
            </div>
            <div className="flex gap-2 mt-4 md:mt-0">
                {agency.phone && (
                    <a href={`tel:${agency.phone}`} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition">
                        <i className="fas fa-phone mr-2"></i> Call
                    </a>
                )}
                 <a href={`mailto:${agency.email}`} className="px-4 py-2 bg-secondary hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition">
                    <i className="fas fa-envelope mr-2"></i> Contact
                </a>
            </div>
          </div>
          <div className="mt-4 text-gray-600 leading-relaxed">
            <h3 className="font-bold text-gray-800 mb-1">{t.about}</h3>
            <p>{agency.description}</p>
          </div>
        </div>
      </div>

      <div className="flex border-b border-gray-200 mb-4">
        <button 
          onClick={() => setActiveTab('listings')}
          className={`px-6 py-3 font-medium text-sm focus:outline-none border-b-2 transition-colors ${activeTab === 'listings' ? 'border-secondary text-secondary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          {t.listings} ({listings.length})
        </button>
        <button 
          onClick={() => setActiveTab('reviews')}
          className={`px-6 py-3 font-medium text-sm focus:outline-none border-b-2 transition-colors ${activeTab === 'reviews' ? 'border-secondary text-secondary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          {t.reviews} ({reviews.length})
        </button>
      </div>

      {activeTab === 'listings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map(p => (
            <PropertyCard 
              key={p.id} 
              property={p} 
              onClick={() => onPropertyClick(p)}
              onAgencyClick={() => {}} 
              language={language}
            />
          ))}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {reviews.length > 0 ? (
                reviews.map(r => (
                    <div key={r.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold text-xs">
                                    {r.authorName.charAt(0)}
                                </div>
                                <span className="font-bold text-gray-800">{r.authorName}</span>
                            </div>
                            <span className="text-xs text-gray-400">{new Date(r.timestamp).toLocaleDateString()}</span>
                        </div>
                        <div className="mb-2">
                            <StarRating rating={r.rating} size="sm" />
                        </div>
                        <p className="text-gray-600 text-sm">{r.comment}</p>
                    </div>
                ))
            ) : (
                <div className="text-center py-10 text-gray-400 bg-white rounded-lg border border-dashed border-gray-200">
                    <p>{t.noReviews}</p>
                </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-bold text-lg mb-4">{t.writeReview}</h3>
                <form onSubmit={handleReviewSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">{t.rating}</label>
                        <div className="flex gap-2">
                            <StarRating rating={reviewRating} size="lg" onRate={setReviewRating} />
                        </div>
                    </div>
                    <Input 
                        placeholder={t.name} 
                        required 
                        value={authorName} 
                        onChange={e => setAuthorName(e.target.value)} 
                    />
                    <TextArea 
                        placeholder={t.reviewPlaceholder}
                        required 
                        rows={4}
                        value={reviewText} 
                        onChange={e => setReviewText(e.target.value)} 
                    />
                    <Button type="submit" className="w-full" disabled={submitting}>
                        {submitting ? <i className="fas fa-spinner fa-spin"></i> : t.submitReview}
                    </Button>
                </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Layout = ({ 
  children, user, language, setLanguage, onLogin, onLogout, setView, currentView 
}) => {
  const t = TRANSLATIONS[language].nav;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-800 flex flex-col">
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-sky-100 h-16 flex-shrink-0">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-sky-200">
              <i className="fas fa-umbrella-beach"></i>
            </div>
            <span className="font-bold text-xl tracking-tight text-primary">Mazatlán<span className="text-secondary">Living</span></span>
          </div>

          <div className="hidden md:flex items-center gap-6">
             <button 
                onClick={() => setView('home')}
                className={`font-medium hover:text-secondary transition ${currentView === 'home' ? 'text-secondary' : 'text-gray-600'}`}
             >
               {t.home}
             </button>
             {user && (
                <button 
                  onClick={() => setView('dashboard')}
                  className={`font-medium hover:text-secondary transition ${currentView === 'dashboard' ? 'text-secondary' : 'text-gray-600'}`}
                >
                  {t.dashboard}
                </button>
             )}
          </div>

          <div className="flex items-center gap-4">
            <div 
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className={`relative w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${language === 'en' ? 'bg-secondary' : 'bg-emerald-500'}`}
              role="button"
              aria-label="Toggle Language"
            >
              <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 z-10 ${language === 'en' ? 'translate-x-0' : 'translate-x-7'}`}></div>
              <span className={`absolute left-2 text-[9px] font-bold text-white transition-opacity ${language === 'en' ? 'opacity-0' : 'opacity-100'}`}>ES</span>
              <span className={`absolute right-2 text-[9px] font-bold text-white transition-opacity ${language === 'en' ? 'opacity-100' : 'opacity-0'}`}>EN</span>
            </div>
            
            {user ? (
              <div className="flex items-center gap-3 pl-3 border-l border-gray-300">
                <span className="text-sm font-medium hidden sm:block text-primary">{user.name}</span>
                <Button variant="outline" onClick={onLogout} className="text-xs py-1 px-3">
                  {t.logout}
                </Button>
              </div>
            ) : (
              <Button onClick={onLogin} className="text-sm py-1 px-4 shadow-md shadow-sky-200">
                {t.login}
              </Button>
            )}
          </div>
        </div>
      </nav>
      <main className="flex-grow container mx-auto px-4 py-4 overflow-hidden flex flex-col">
        {children}
      </main>
      {currentView !== 'home' && (
        <footer className="bg-primary text-white py-8 mt-auto flex-shrink-0">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sky-200 text-sm">&copy; 2025 Mazatlán Living. The Pearl of the Pacific.</p>
          </div>
        </footer>
      )}
    </div>
  );
};

// --- APP ROOT ---

const App = () => {
  const [currentView, setView] = useState('home'); 
  const [language, setLanguage] = useState('en');
  const [user, setUser] = useState(null);
  
  const [properties, setProperties] = useState(MOCK_PROPERTIES);
  const [agencies, setAgencies] = useState(MOCK_AGENCIES);
  const [reviews, setReviews] = useState(MOCK_REVIEWS);

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedAgency, setSelectedAgency] = useState(null);
  const [highlightedProperty, setHighlightedProperty] = useState(null);
  const [showMapMobile, setShowMapMobile] = useState(false);

  const [filters, setFilters] = useState({
    minPrice: 0, maxPrice: 10000000,
    minSize: 0, maxSize: 10000,
    bedrooms: '', bathrooms: '',
    type: '', location: ''
  });

  useEffect(() => {
    requestNotificationPermission();
  }, []);

  useEffect(() => {
    if (user?.role === UserRole.AGENT) {
        const timer = setTimeout(() => {
            sendNotification("New Match Found!", "A new property matching your saved search has been listed in Downtown.");
        }, 10000); 
        return () => clearTimeout(timer);
    }
  }, [user]);

  const handleLogin = () => {
    setUser(MOCK_USERS[1]);
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('home');
  };

  const addProperty = (p) => {
    setProperties([p, ...properties]);
  };

  const handleAddReview = (newReview) => {
    setReviews([newReview, ...reviews]);
    const agencyReviews = [...reviews, newReview].filter(r => r.agencyId === newReview.agencyId);
    const avgRating = agencyReviews.reduce((acc, r) => acc + r.rating, 0) / agencyReviews.length;
    setAgencies(agencies.map(a => 
        a.id === newReview.agencyId 
            ? { ...a, rating: avgRating, reviewCount: agencyReviews.length }
            : a
    ));
  };

  const filteredProperties = properties.filter(p => {
    if (p.price < filters.minPrice || (filters.maxPrice > 0 && p.price > filters.maxPrice)) return false;
    if (p.size < filters.minSize || (filters.maxSize > 0 && p.size > filters.maxSize)) return false;
    if (filters.type && p.type !== filters.type) return false;
    if (filters.bedrooms !== '' && p.bedrooms < filters.bedrooms) return false;
    if (filters.bathrooms !== '' && p.bathrooms < filters.bathrooms) return false;
    if (filters.location && !p.location.toLowerCase().includes(filters.location.toLowerCase()) && !p.neighborhood.toLowerCase().includes(filters.location.toLowerCase())) return false;
    return true;
  });

  const renderHome = () => {
    const tMap = TRANSLATIONS[language].map;
    return (
      <div className="h-[calc(100vh-64px-2rem)] flex flex-col">
        <div className="flex-shrink-0 z-20 relative">
           <PropertyFilters filters={filters} setFilters={setFilters} language={language} />
        </div>
        <div className="flex-grow flex relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="md:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000]">
                <button 
                    onClick={() => setShowMapMobile(!showMapMobile)}
                    className="bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg font-bold flex items-center gap-2 transform transition hover:scale-105"
                >
                    <i className={`fas fa-${showMapMobile ? 'list' : 'map'}`}></i>
                    {showMapMobile ? tMap.showList : tMap.showMap}
                </button>
            </div>
            <div className={`w-full md:w-1/2 lg:w-2/5 h-full overflow-y-auto p-4 bg-gray-50 transition-transform duration-300 ${showMapMobile ? 'absolute inset-0 z-0 invisible md:visible md:relative' : 'relative z-10 visible'}`}>
                {filteredProperties.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                        <p className="text-gray-500 font-medium">{filteredProperties.length} places in this area</p>
                        {filteredProperties.map(p => (
                            <div 
                                key={p.id} 
                                onMouseEnter={() => setHighlightedProperty(p)}
                                onMouseLeave={() => setHighlightedProperty(null)}
                            >
                                <PropertyCard 
                                    property={p} 
                                    agency={agencies.find(a => a.id === p.agencyId)}
                                    language={language}
                                    onClick={() => { setSelectedProperty(p); setView('property_detail'); }} 
                                    onAgencyClick={(id) => { setSelectedAgency(agencies.find(a => a.id === id) || null); setView('agency_profile'); }}
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                        <i className="fas fa-search text-4xl mb-2"></i>
                        <p>No properties found matching your criteria.</p>
                    </div>
                )}
            </div>
            <div className={`w-full md:w-1/2 lg:w-3/5 h-full transition-transform duration-300 ${showMapMobile ? 'relative z-10 visible' : 'absolute inset-0 z-0 invisible md:visible md:relative'}`}>
                <Map 
                    properties={filteredProperties}
                    selectedProperty={highlightedProperty}
                    onSelectProperty={(p) => {
                        if (p) {
                            setSelectedProperty(p);
                            setView('property_detail');
                        } else {
                            setHighlightedProperty(null);
                        }
                    }}
                    language={language}
                    enablePopup={true}
                />
            </div>
        </div>
      </div>
    );
  };

  const renderPropertyDetail = () => {
    if (!selectedProperty) return null;
    const t = TRANSLATIONS[language].property;
    const agency = agencies.find(a => a.id === selectedProperty.agencyId);

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
        <div className="lg:col-span-2 space-y-6">
          <Button variant="secondary" onClick={() => setView('home')} className="mb-4">
             <i className="fas fa-arrow-left"></i> Back
          </Button>
          <ImageGallery images={selectedProperty.images} videoUrl={selectedProperty.videoUrl} />
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h1 className="text-3xl font-bold text-primary mb-1">{selectedProperty.title}</h1>
                    <p className="text-gray-500 text-lg"><i className="fas fa-map-marker-alt mr-2 text-red-500"></i>{selectedProperty.neighborhood}, {selectedProperty.location}</p>
                </div>
                <div className="text-right">
                    <p className="text-3xl font-bold text-secondary">${selectedProperty.price.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">{Math.round(selectedProperty.price / selectedProperty.size)} / sq ft</p>
                </div>
            </div>
            <div className="flex gap-6 border-y border-gray-100 py-4 mb-6">
                <div className="text-center px-4">
                    <span className="block text-xl font-bold text-gray-800">{selectedProperty.bedrooms}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Beds</span>
                </div>
                <div className="text-center px-4 border-l border-gray-100">
                    <span className="block text-xl font-bold text-gray-800">{selectedProperty.bathrooms}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Baths</span>
                </div>
                <div className="text-center px-4 border-l border-gray-100">
                    <span className="block text-xl font-bold text-gray-800">{selectedProperty.size}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Sq Ft</span>
                </div>
                 <div className="text-center px-4 border-l border-gray-100">
                    <span className="block text-xl font-bold text-gray-800">{selectedProperty.type}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Type</span>
                </div>
            </div>
            <h3 className="text-xl font-bold mb-2">{t.description}</h3>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line mb-8">{selectedProperty.description}</p>
            <div className="border-t border-gray-100 pt-6">
                 <h3 className="text-xl font-bold mb-4">{t.location}</h3>
                 <div className="w-full aspect-square max-w-md mx-auto rounded-lg overflow-hidden border border-gray-200 shadow-lg relative z-0">
                    <Map 
                        properties={[selectedProperty]}
                        selectedProperty={selectedProperty}
                        onSelectProperty={() => {}}
                        language={language}
                        enablePopup={false}
                    />
                 </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
                 {agency && (
                    <div 
                        className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition"
                        onClick={() => { setSelectedAgency(agency); setView('agency_profile'); }}
                    >
                        <p className="text-xs text-gray-500 uppercase font-bold mb-3">{t.agency}</p>
                        <div className="flex items-center gap-3">
                            <img src={agency.logo} className="w-12 h-12 rounded-full" alt={agency.name} />
                            <div>
                                <h4 className="font-bold text-gray-800">{agency.name}</h4>
                                <div className="text-xs text-yellow-500">
                                    <i className="fas fa-star"></i> {agency.rating.toFixed(1)} ({agency.reviewCount})
                                </div>
                            </div>
                            <i className="fas fa-chevron-right ml-auto text-gray-300"></i>
                        </div>
                    </div>
                 )}
                 <ContactForm 
                    propertyId={selectedProperty.id} 
                    agentId={selectedProperty.agentId} 
                    language={language} 
                    onClose={() => {}} 
                 />
            </div>
        </div>
      </div>
    );
  };

  return (
    <Layout 
        user={user} 
        language={language} 
        setLanguage={setLanguage} 
        onLogin={handleLogin} 
        onLogout={handleLogout}
        setView={setView}
        currentView={currentView}
    >
      {currentView === 'home' && renderHome()}
      {currentView === 'dashboard' && user && (
        <Dashboard 
            user={user} 
            properties={properties} 
            addProperty={addProperty} 
            language={language} 
        />
      )}
      {currentView === 'property_detail' && renderPropertyDetail()}
      {currentView === 'agency_profile' && selectedAgency && (
        <AgencyProfile 
            agency={selectedAgency}
            listings={properties.filter(p => p.agencyId === selectedAgency.id)}
            reviews={reviews.filter(r => r.agencyId === selectedAgency.id)}
            onAddReview={handleAddReview}
            onPropertyClick={(p) => { setSelectedProperty(p); setView('property_detail'); }}
            language={language}
            onBack={() => setView('home')}
        />
      )}
    </Layout>
  );
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);