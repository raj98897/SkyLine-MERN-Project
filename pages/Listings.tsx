
import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { PropertyType } from '../types';
import { useProperties } from '../context/PropertyContext';

const Listings: React.FC = () => {
  const { properties } = useProperties();
  const [searchParams] = useSearchParams();
  const initialType = (searchParams.get('type') as PropertyType) || 'All';
  
  const [filters, setFilters] = useState({
    type: initialType,
    search: '',
    priceRange: 200000000, // max slider value
  });

  const filteredProperties = useMemo(() => {
    return properties.filter(p => {
      const matchesType = filters.type === 'All' || p.type === filters.type;
      const matchesSearch = p.title.toLowerCase().includes(filters.search.toLowerCase()) || 
                          p.location.toLowerCase().includes(filters.search.toLowerCase()) ||
                          p.city.toLowerCase().includes(filters.search.toLowerCase());
      const matchesPrice = p.price <= filters.priceRange;
      return matchesType && matchesSearch && matchesPrice;
    });
  }, [filters, properties]);

  const propertyTypes: (PropertyType | 'All')[] = ['All', 'Apartment', 'Villa', 'Bungalow', 'Office'];

  return (
    <div className="min-h-screen pt-12 pb-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl font-black text-gray-900 mb-4">Available Listings</h1>
          <p className="text-gray-500 font-medium">Discover {filteredProperties.length} properties matching your search.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Filters Sidebar */}
          <aside className="space-y-10">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-black text-gray-900 mb-6">Search Properties</h3>
              <div className="relative mb-8">
                <input
                  type="text"
                  placeholder="City, area or title..."
                  className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm font-medium"
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                />
              </div>

              <h3 className="text-lg font-black text-gray-900 mb-6">Property Type</h3>
              <div className="space-y-3">
                {propertyTypes.map((type) => (
                  <label key={type} className="flex items-center group cursor-pointer">
                    <input
                      type="radio"
                      name="propertyType"
                      checked={filters.type === type}
                      onChange={() => setFilters({ ...filters, type })}
                      className="hidden"
                    />
                    <span className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all ${
                      filters.type === type ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300'
                    }`}>
                      {filters.type === type && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                    </span>
                    <span className={`font-bold text-sm ${filters.type === type ? 'text-indigo-600' : 'text-gray-500 group-hover:text-gray-900'}`}>
                      {type}s
                    </span>
                  </label>
                ))}
              </div>

              <h3 className="text-lg font-black text-gray-900 mt-10 mb-6">Max Price</h3>
              <div className="space-y-4">
                <input
                  type="range"
                  min="50000"
                  max="200000000"
                  step="50000"
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  value={filters.priceRange}
                  onChange={(e) => setFilters({ ...filters, priceRange: parseInt(e.target.value) })}
                />
                <div className="text-right text-sm font-bold text-indigo-600">
                  Up to ₹{(filters.priceRange / 100000).toFixed(1)} Lakhs+
                </div>
              </div>
            </div>
            
            <div className="bg-indigo-600 rounded-3xl p-8 text-white">
              <h4 className="text-xl font-bold mb-4">Need Help?</h4>
              <p className="text-indigo-100 text-sm mb-6 leading-relaxed">Our experts are here to find you the best deals matching your budget.</p>
              <button className="w-full bg-white text-indigo-600 py-3 rounded-xl font-bold text-sm">Contact Support</button>
            </div>
          </aside>

          {/* Main Grid */}
          <div className="lg:col-span-3">
            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProperties.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-20 text-center shadow-sm border border-gray-100">
                <div className="text-6xl mb-6">🔍</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Properties Found</h3>
                <p className="text-gray-500 max-w-sm mx-auto">Try adjusting your filters or search terms to find what you're looking for.</p>
                <button
                  onClick={() => setFilters({ type: 'All', search: '', priceRange: 200000000 })}
                  className="mt-8 text-indigo-600 font-bold hover:underline"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listings;
