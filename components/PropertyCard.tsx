import React from 'react';
import { Property, Language, Agency } from '../types';
import { TRANSLATIONS } from '../constants';
import { StarRating } from './UI';

interface PropertyCardProps {
  property: Property;
  agency?: Agency;
  onClick: () => void;
  onAgencyClick: (agencyId: string) => void;
  language: Language;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, agency, onClick, onAgencyClick, language }) => {
  const t = TRANSLATIONS[language].property;
  const tTypes = TRANSLATIONS[language].types;

  const formatPrice = (price: number) => {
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