
import React from 'react';
import { Link } from 'react-router-dom';
import { Property } from '../types';
import { formatCurrency } from '../constants';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {property.status}
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
          {property.type}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{property.title}</h3>
        </div>
        
        <p className="text-gray-500 text-sm flex items-center mb-4">
          <svg className="w-4 h-4 mr-1 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.location}
        </p>
        
        <div className="flex items-center space-x-4 mb-6 text-sm text-gray-600">
          {property.bedrooms && (
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1 opacity-60" fill="currentColor" viewBox="0 0 24 24"><path d="M21 10.41V3h-2v2h-2V3h-2v2h-2V3h-2v2H9V3H7v2H5V3H3v7.41c0 .53.21 1.04.59 1.41l2.41 2.41V21h12v-6.76l2.41-2.41c.38-.37.59-.88.59-1.42zM7 19v-3.59l-2-2V10h14v3.41l-2 2V19H7z"/></svg>
              {property.bedrooms} Beds
            </span>
          )}
          <span className="flex items-center">
             <svg className="w-4 h-4 mr-1 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            {property.area} sqft
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-2xl font-black text-indigo-600">
            {formatCurrency(property.price)}
          </span>
          <Link
            to={`/property/${property.id}`}
            className="text-sm font-bold text-gray-900 hover:text-indigo-600 transition-colors"
          >
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
