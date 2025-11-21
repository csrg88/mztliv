import React, { useEffect, useRef, useState } from 'react';
import { Property, Language } from '../types';
import { PropertyCard } from './PropertyCard';
import { TRANSLATIONS } from '../constants';

interface MapProps {
  properties: Property[];
  selectedProperty: Property | null;
  onSelectProperty: (p: Property) => void;
  language: Language;
  enablePopup?: boolean;
}

export const Map: React.FC<MapProps> = ({ 
  properties, 
  selectedProperty, 
  onSelectProperty, 
  language,
  enablePopup = true
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  
  // Default center: Mazatlán, Mexico
  const defaultCenter = [23.2494, -106.4111];
  const [popupProperty, setPopupProperty] = useState<Property | null>(null);

  useEffect(() => {
    if (!mapRef.current || leafletMap.current) return;
    
    // Initialize Map
    const L = (window as any).L;
    if (!L) return;

    const map = L.map(mapRef.current, {
      center: defaultCenter,
      zoom: 13,
      zoomControl: true, // Always show zoom controls
      attributionControl: false,
      dragging: true, // Always allow dragging
      scrollWheelZoom: false, // Keep scroll zoom off to avoid trapping page scroll
      doubleClickZoom: true
    });
    
    // Use a brighter, more "vacation" style map tile (Voyager)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);
    
    leafletMap.current = map;
  }, []);

  // Update markers when properties change
  useEffect(() => {
    const L = (window as any).L;
    if (!leafletMap.current || !L) return;
    
    // Clear existing markers
    markersRef.current.forEach(m => leafletMap.current.removeLayer(m));
    markersRef.current = [];

    if (properties.length === 0) {
        // If cleared, reset to Mazatlán
        leafletMap.current.setView(defaultCenter, 13);
        return;
    }

    const bounds = L.latLngBounds();

    properties.forEach(p => {
      const isSelected = selectedProperty?.id === p.id;
      
      // Custom price marker
      const priceFormatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
        notation: 'compact' 
      }).format(p.price);

      // We use absolute positioning with transform to center the marker dynamically
      // -translate-x-1/2 centers horizontally
      // -translate-y-full moves it up so the bottom tip touches the coordinate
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
        className: 'bg-transparent !w-0 !h-0 !border-none', // Reset leaflet defaults
        iconSize: [0, 0], // Let CSS handle sizing
        iconAnchor: [0, 0] // Let CSS translate handle anchoring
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

    // View positioning logic
    if (properties.length === 1) {
         // Single property view (e.g. Detail View)
         const p = properties[0];
         // Slight delay to allow map container to resize if needed
         setTimeout(() => {
             leafletMap.current.invalidateSize();
             leafletMap.current.setView([p.lat, p.lng], 15);
         }, 100);
    } else if (!selectedProperty && properties.length > 0) {
       // Fit all search results
       leafletMap.current.fitBounds(bounds, { padding: [50, 50] });
    }

  }, [properties, selectedProperty, enablePopup]);

  // Handle Popup Closing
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
      
      {/* Custom React Popup Overlay - Only when enabled */}
      {enablePopup && popupProperty && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-[500]">
             <div className="relative">
                <button 
                    onClick={(e) => { e.stopPropagation(); setPopupProperty(null); onSelectProperty(null as any); }}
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