import React, { useState } from 'react';
import { FilterState, PropertyType, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { Button, Input, Select } from './UI';

interface PropertyFiltersProps {
  filters: FilterState;
  setFilters: (f: FilterState) => void;
  language: Language;
}

export const PropertyFilters: React.FC<PropertyFiltersProps> = ({ filters, setFilters, language }) => {
  const t = TRANSLATIONS[language].filters;
  const tTypes = TRANSLATIONS[language].types;
  const [isOpen, setIsOpen] = useState(true);

  const handleChange = (field: keyof FilterState, value: any) => {
    setFilters({ ...filters, [field]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4 transition-all duration-300 overflow-hidden">
      {/* Header / Toggle Bar */}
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
      
      {/* Filter Inputs */}
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-4 pt-0 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {/* Location */}
            <Input 
            label={t.location}
            placeholder="City, Neighborhood..." 
            value={filters.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="mb-0"
            />

            {/* Type */}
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

            {/* Price Range */}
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

            {/* Size Range */}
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

            {/* Beds & Baths */}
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