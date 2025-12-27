
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Property } from '../types';
import { PROPERTIES as INITIAL_PROPERTIES } from '../constants';

interface PropertyContextType {
  properties: Property[];
  addProperty: (property: Property) => void;
  getPropertyById: (id: string) => Property | undefined;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export const PropertyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);

  const addProperty = (property: Property) => {
    setProperties((prev) => [property, ...prev]);
  };

  const getPropertyById = (id: string) => {
    return properties.find((p) => p.id === id);
  };

  return (
    <PropertyContext.Provider value={{ properties, addProperty, getPropertyById }}>
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperties = () => {
  const context = useContext(PropertyContext);
  if (context === undefined) {
    throw new Error('useProperties must be used within a PropertyProvider');
  }
  return context;
};
