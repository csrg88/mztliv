import React, { useState } from 'react';
import { Agency, Property, Review, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { PropertyCard } from './PropertyCard';
import { StarRating, Button, TextArea, Input } from './UI';

interface AgencyProfileProps {
  agency: Agency;
  listings: Property[];
  reviews: Review[];
  onAddReview: (review: Review) => void;
  onPropertyClick: (property: Property) => void;
  language: Language;
  onBack: () => void;
}

export const AgencyProfile: React.FC<AgencyProfileProps> = ({ 
  agency, listings, reviews, onAddReview, onPropertyClick, language, onBack 
}) => {
  const t = TRANSLATIONS[language].agency;
  const [activeTab, setActiveTab] = useState<'listings' | 'reviews'>('listings');
  
  // Review Form State
  const [authorName, setAuthorName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    const newReview: Review = {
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

      {/* Header Card */}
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

      {/* Tabs */}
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

      {/* Content */}
      {activeTab === 'listings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map(p => (
            <PropertyCard 
              key={p.id} 
              property={p} 
              // We don't need to pass agency here as we are already in the profile
              onClick={() => onPropertyClick(p)}
              onAgencyClick={() => {}} // No-op since we are here
              language={language}
            />
          ))}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Review List */}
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

          {/* Write Review Form */}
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