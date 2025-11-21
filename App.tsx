import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { PropertyFilters } from './components/PropertyFilters';
import { PropertyCard } from './components/PropertyCard';
import { Dashboard } from './components/Dashboard';
import { ImageGallery } from './components/ImageGallery';
import { ContactForm } from './components/ContactForm';
import { AgencyProfile } from './components/AgencyProfile';
import { Map } from './components/Map';
import { Button } from './components/UI';
import { MOCK_PROPERTIES, MOCK_USERS, MOCK_AGENCIES, MOCK_REVIEWS, TRANSLATIONS } from './constants';
import { Property, User, Language, FilterState, UserRole, Agency, Review } from './types';
import { requestNotificationPermission, sendNotification } from './services/notificationService';

export default function App() {
  // --- State ---
  const [currentView, setView] = useState('home'); // home, dashboard, property_detail, agency_profile
  const [language, setLanguage] = useState<Language>('en');
  const [user, setUser] = useState<User | null>(null);
  
  // Data
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [agencies, setAgencies] = useState<Agency[]>(MOCK_AGENCIES);
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);

  // Navigation Selection State
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedAgency, setSelectedAgency] = useState<Agency | null>(null);
  const [highlightedProperty, setHighlightedProperty] = useState<Property | null>(null);
  
  // Mobile Map Toggle
  const [showMapMobile, setShowMapMobile] = useState(false);

  // Filters
  const [filters, setFilters] = useState<FilterState>({
    minPrice: 0, maxPrice: 10000000,
    minSize: 0, maxSize: 10000,
    bedrooms: '', bathrooms: '',
    type: '', location: ''
  });

  // --- Effects ---
  useEffect(() => {
    // Request notification permission on mount
    requestNotificationPermission();
  }, []);

  useEffect(() => {
    // Simulate "Matching Properties" notification for Agent
    if (user?.role === UserRole.AGENT) {
        const timer = setTimeout(() => {
            sendNotification("New Match Found!", "A new property matching your saved search has been listed in Downtown.");
        }, 10000); // 10 seconds after login
        return () => clearTimeout(timer);
    }
  }, [user]);

  // --- Logic ---
  const handleLogin = () => {
    // Simulate Login as Agent 1
    setUser(MOCK_USERS[1]);
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('home');
  };

  const addProperty = (p: Property) => {
    setProperties([p, ...properties]);
  };

  const handleAddReview = (newReview: Review) => {
    setReviews([newReview, ...reviews]);
    
    // Recalculate Agency Rating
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

  // --- View Rendering ---

  const renderHome = () => {
    const tMap = TRANSLATIONS[language].map;
    
    return (
      <div className="h-[calc(100vh-64px-2rem)] flex flex-col">
        {/* Filters Bar - Collapsible */}
        <div className="flex-shrink-0 z-20 relative">
           <PropertyFilters filters={filters} setFilters={setFilters} language={language} />
        </div>
        
        {/* Split Content - Fills remaining space */}
        <div className="flex-grow flex relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            
            {/* Toggle Button (Mobile) */}
            <div className="md:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000]">
                <button 
                    onClick={() => setShowMapMobile(!showMapMobile)}
                    className="bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg font-bold flex items-center gap-2 transform transition hover:scale-105"
                >
                    <i className={`fas fa-${showMapMobile ? 'list' : 'map'}`}></i>
                    {showMapMobile ? tMap.showList : tMap.showMap}
                </button>
            </div>

            {/* List View (Left) */}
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

            {/* Map View (Right) */}
            <div className={`w-full md:w-1/2 lg:w-3/5 h-full transition-transform duration-300 ${showMapMobile ? 'relative z-10 visible' : 'absolute inset-0 z-0 invisible md:visible md:relative'}`}>
                <Map 
                    properties={filteredProperties}
                    selectedProperty={highlightedProperty}
                    onSelectProperty={(p) => {
                        if (p) {
                            // If clicking map popup for details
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
                 {/* Square Map Container */}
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
                 {/* Agency Card Small */}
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
}