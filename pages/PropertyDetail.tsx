
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { formatCurrency } from '../constants';
import { generatePropertyInsight } from '../services/gemini';
import { useProperties } from '../context/PropertyContext';

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPropertyById } = useProperties();
  const property = getPropertyById(id || '');
  
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    if (id && !property) {
      navigate('/listings');
    }
  }, [id, property, navigate]);

  if (!property) return null;

  const handleFetchInsight = async () => {
    setLoadingInsight(true);
    const insight = await generatePropertyInsight(property.title, property.type, property.location);
    setAiInsight(insight);
    setLoadingInsight(false);
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Gallery Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
          <div className="md:col-span-2 overflow-hidden rounded-3xl">
            <img src={property.imageUrl} alt={property.title} className="w-full h-full object-cover" />
          </div>
          <div className="hidden md:grid grid-rows-2 gap-4">
            <div className="overflow-hidden rounded-3xl">
              <img src="https://picsum.photos/seed/detail1/800/600" alt="Detail 1" className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-3xl">
              <img src="https://picsum.photos/seed/detail2/800/600" alt="Detail 2" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">{property.status}</span>
                <span className="bg-gray-100 text-gray-600 px-4 py-1 rounded-full text-sm font-bold">{property.type}</span>
              </div>
              <h1 className="text-5xl font-black text-gray-900 mb-6">{property.title}</h1>
              <p className="text-xl text-gray-500 font-medium flex items-center">
                <svg className="w-6 h-6 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                {property.location}, {property.city}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-10 border-y border-gray-100">
              <div className="text-center">
                <div className="text-3xl mb-1">🛏️</div>
                <div className="font-black text-xl text-gray-900">{property.bedrooms || 'N/A'}</div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Bedrooms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-1">🚿</div>
                <div className="font-black text-xl text-gray-900">{property.bathrooms || 'N/A'}</div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Bathrooms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-1">📏</div>
                <div className="font-black text-xl text-gray-900">{property.area}</div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Sq Ft</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-1">📍</div>
                <div className="font-black text-xl text-gray-900">{property.city}</div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">City</div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-black text-gray-900 mb-6">About this Property</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-10">
                {property.description || `This property is situated in one of India's most sought-after neighborhoods. 
                Whether you're looking for a comfortable living space or a lucrative investment, this ${property.type.toLowerCase()} 
                offers exceptional value. We ensure transparency and professional handling for every transaction.`}
              </p>
              
              <h4 className="text-xl font-black text-gray-900 mb-6">Premium Amenities</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {(property.amenities || ['Modern Design', 'Prime Location', '24/7 Security']).map((amenity) => (
                  <div key={amenity} className="flex items-center space-x-3 bg-gray-50 p-4 rounded-2xl">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                    <span className="font-bold text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insight Section */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-10 relative overflow-hidden">
               <div className="absolute top-4 right-4 text-4xl opacity-10">🤖</div>
               <h3 className="text-2xl font-black text-indigo-900 mb-4">Skyline AI Insights</h3>
               {aiInsight ? (
                 <div className="text-lg text-indigo-800 font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-4">
                   "{aiInsight}"
                 </div>
               ) : (
                 <div>
                   <p className="text-indigo-700/70 mb-6 font-medium">Get a data-backed investment perspective on this property powered by Google Gemini.</p>
                   <button
                    onClick={handleFetchInsight}
                    disabled={loadingInsight}
                    className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50"
                   >
                     {loadingInsight ? 'Analyzing Property...' : 'Generate AI Analysis'}
                   </button>
                 </div>
               )}
            </div>
          </div>

          {/* Pricing & Booking Sidebar */}
          <aside className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-gray-100 sticky top-28">
              <div className="mb-8">
                <div className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-2">Asking Price</div>
                <div className="text-4xl font-black text-indigo-600">{formatCurrency(property.price)}</div>
              </div>
              
              <div className="space-y-4 mb-8">
                <button className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-lg font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200">
                  Book a Site Visit
                </button>
                <button className="w-full bg-gray-900 text-white py-5 rounded-2xl text-lg font-black hover:bg-gray-800 transition-all">
                  Request Brochure
                </button>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <div className="flex items-center mb-6">
                  <img src="https://i.pravatar.cc/150?u=agent" className="w-14 h-14 rounded-full mr-4" />
                  <div>
                    <div className="font-bold text-gray-900 text-lg">Vikram Singh</div>
                    <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Senior Advisor</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center text-sm font-medium text-gray-600">
                    <svg className="w-5 h-5 mr-3 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path></svg>
                    +91 99887 76655
                  </div>
                  <div className="flex items-center text-sm font-medium text-gray-600">
                    <svg className="w-5 h-5 mr-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
                    vikram@skyline.in
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
