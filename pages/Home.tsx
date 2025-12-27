
import React from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS } from '../constants';
import PropertyCard from '../components/PropertyCard';
import { useProperties } from '../context/PropertyContext';

const Home: React.FC = () => {
  const { properties } = useProperties();
  const featuredProperties = properties.filter(p => p.featured).slice(0, 3);
  
  // If no featured, just take the latest 3
  const displayProperties = featuredProperties.length > 0 ? featuredProperties : properties.slice(0, 3);

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/40"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-white space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <h1 className="text-6xl md:text-7xl font-black leading-tight">
              Find Your <span className="text-indigo-400">Skyline</span> in India.
            </h1>
            <p className="text-xl text-gray-200 font-medium">
              We connect you with India's most exclusive luxury homes and prime commercial assets. Your vision, our expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/listings"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl shadow-indigo-500/25 flex items-center justify-center"
              >
                Browse Listings
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </Link>
              <Link
                to="/list-property"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all flex items-center justify-center"
              >
                List Your Property
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Stat cards for desktop */}
        <div className="hidden lg:flex absolute bottom-12 right-12 space-x-6">
          {[
            { label: 'Properties', value: '2.5k+' },
            { label: 'Happy Clients', value: '10k+' },
            { label: 'Cities', value: '25+' }
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl text-white min-w-[150px]">
              <div className="text-3xl font-black mb-1">{stat.value}</div>
              <div className="text-sm font-medium opacity-70">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Property Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-4">Explore by Category</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">
            From modern city apartments to quiet suburban villas, find exactly what fits your lifestyle.
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: 'Apartments', icon: '🏢', color: 'bg-blue-50', text: 'blue-600' },
            { name: 'Villas', icon: '🏡', color: 'bg-orange-50', text: 'orange-600' },
            { name: 'Offices', icon: '💼', color: 'bg-emerald-50', text: 'emerald-600' },
            { name: 'Bungalows', icon: '🏰', color: 'bg-purple-50', text: 'purple-600' }
          ].map((cat) => (
            <Link
              key={cat.name}
              to={`/listings?type=${cat.name.slice(0, -1)}`}
              className={`${cat.color} group p-8 rounded-3xl text-center hover:scale-105 transition-all duration-300 border border-transparent hover:border-gray-200`}
            >
              <span className="text-5xl block mb-4 transform group-hover:rotate-12 transition-transform">{cat.icon}</span>
              <span className={`text-xl font-bold text-gray-900 block`}>{cat.name}</span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-2 block">Explore More</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-gray-900 mb-4">Latest Listings</h2>
              <p className="text-gray-500 font-medium">Handpicked and freshly listed premium properties.</p>
            </div>
            <Link to="/listings" className="text-indigo-600 font-bold hover:underline flex items-center">
              View All
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm">Testimonials</span>
            <h2 className="text-4xl font-black text-gray-900 mt-4 mb-8">What Our Clients Say About Skyline</h2>
            <div className="space-y-8">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <p className="text-gray-600 italic mb-6 leading-relaxed">"{t.content}"</p>
                  <div className="flex items-center">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full mr-4" />
                    <div>
                      <div className="font-bold text-gray-900">{t.name}</div>
                      <div className="text-xs text-indigo-600 font-bold uppercase tracking-wider">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-600 rounded-3xl rotate-3"></div>
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
              alt="Team"
              className="relative rounded-3xl shadow-2xl object-cover aspect-square"
            />
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-indigo-600 rounded-[3rem] p-12 md:p-20 text-center text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-black leading-tight">Ready to Find Your Perfect Property?</h2>
            <p className="text-xl text-indigo-100 font-medium">
              Schedule a free consultation with our property experts today and get a personalized market analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/list-property"
                className="bg-white text-indigo-600 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-indigo-50 transition-all shadow-xl"
              >
                List Your Property
              </Link>
              <Link
                to="/listings"
                className="bg-transparent border-2 border-white/30 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white/10 transition-all"
              >
                Explore Properties
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
