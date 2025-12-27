
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProperties } from '../context/PropertyContext';
import { PropertyType, ListingStatus, Property } from '../types';
import PropertyCard from '../components/PropertyCard';

const AddProperty: React.FC = () => {
  const { addProperty } = useProperties();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<Partial<Property>>({
    title: '',
    type: 'Apartment',
    status: 'Buy',
    price: 0,
    location: '',
    city: '',
    bedrooms: 1,
    bathrooms: 1,
    area: 0,
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
    description: '',
    amenities: [],
    featured: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newProperty: Property = {
      ...formData as Property,
      id: Date.now().toString(),
      price: Number(formData.price),
      area: Number(formData.area),
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      featured: false,
      amenities: formData.amenities || ['Modern Design']
    };

    // Simulate network delay
    setTimeout(() => {
      addProperty(newProperty);
      setLoading(false);
      navigate('/listings');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-black text-gray-900 mb-4">List Your Property</h1>
          <p className="text-gray-500 font-medium">Reach thousands of potential buyers and renters across India.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Property Title</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium"
                    placeholder="e.g. Sunny Riverside Villa"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Property Type</label>
                  <select
                    className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium appearance-none"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as PropertyType })}
                  >
                    <option>Apartment</option>
                    <option>Villa</option>
                    <option>Bungalow</option>
                    <option>Office</option>
                    <option>Commercial</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Listing Status</label>
                  <select
                    className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium appearance-none"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as ListingStatus })}
                  >
                    <option>Buy</option>
                    <option>Rent</option>
                    <option>Sell</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Price (INR)</label>
                  <input
                    required
                    type="number"
                    className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium"
                    placeholder="5000000"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Total Area (Sq Ft)</label>
                  <input
                    required
                    type="number"
                    className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium"
                    placeholder="1200"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: Number(e.target.value) })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium"
                    placeholder="Mumbai"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Location / Area</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium"
                    placeholder="Andheri West"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Image URL</label>
                <input
                  type="url"
                  className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  rows={4}
                  className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium resize-none"
                  placeholder="Describe your property in detail..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 disabled:opacity-50"
              >
                {loading ? 'Publishing Listing...' : 'List Property Now'}
              </button>
            </form>
          </div>

          {/* Preview */}
          <div className="space-y-8">
            <div className="sticky top-28">
              <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm mr-3">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                </span>
                Live Preview
              </h3>
              <PropertyCard property={formData as Property} />
              <div className="mt-8 bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
                <p className="text-indigo-800 text-sm font-medium">
                  <strong>Tip:</strong> High-quality images increase listing conversion by up to 40%. Make sure your cover photo is bright and clear.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProperty;
