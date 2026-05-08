'use client';

import React from 'react';
import Image from 'next/image';
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const properties = [
  {
    id: 1,
    title: "Luxury Marble Villa",
    location: "Civil Lines, Jabalpur",
    price: "₹4.5 Cr",
    image: "/property-1.png",
    beds: 4,
    baths: 4,
    sqft: "3,200",
  },
  {
    id: 2,
    title: "Modern Glass Apartment",
    location: "Vijay Nagar, Jabalpur",
    price: "₹1.8 Cr",
    image: "/property-2.png",
    beds: 3,
    baths: 3,
    sqft: "1,850",
  },
  {
    id: 3,
    title: "Skyline Penthouse",
    location: "Wright Town, Jabalpur",
    price: "₹2.2 Cr",
    image: "/property-3.png",
    beds: 3,
    baths: 2,
    sqft: "2,100",
  }
];

const PropertyCard = ({ property, index }: { property: any, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-zinc-100"
    >
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Price Tag */}
        <div className="absolute top-4 left-4">
          <span className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-full shadow-lg backdrop-blur-md bg-opacity-90">
            {property.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-zinc-900 mb-1 group-hover:text-indigo-600 transition-colors">
          {property.title}
        </h3>
        <div className="flex items-center text-zinc-500 mb-4 gap-1">
          <MapPin size={16} className="text-indigo-500" />
          <span className="text-sm">{property.location}</span>
        </div>

        {/* Specs Row */}
        <div className="flex items-center justify-between py-4 border-y border-zinc-50 mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Bed size={18} />
            </div>
            <span className="text-sm font-medium text-zinc-700">{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Bath size={18} />
            </div>
            <span className="text-sm font-medium text-zinc-700">{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Square size={16} />
            </div>
            <span className="text-sm font-medium text-zinc-700">{property.sqft} sqft</span>
          </div>
        </div>

        {/* WhatsApp Button */}
        <a 
          href={`https://wa.me/910000000000?text=${encodeURI(`Hello, I saw the ${property.title} in ${property.location} on your website. Please share the Google Maps location and a time to visit.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-4 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-md hover:shadow-xl active:scale-[0.98]"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.658 1.43 5.63 1.43h.008c6.547 0 11.88-5.335 11.883-11.892a11.826 11.826 0 00-3.488-8.412Z"/>
          </svg>
          Get Location on WhatsApp
        </a>
      </div>
    </motion.div>
  );
};

const PropertyGrid = () => {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 mb-4 tracking-tight">
              Featured <span className="text-indigo-600">Properties</span>
            </h2>
            <p className="text-zinc-500 max-w-xl text-lg">
              Explore our curated selection of ultra-luxury residences in Jabalpur's most sought-after neighborhoods.
            </p>
          </div>
          <button className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors flex items-center gap-2 group">
            View All Properties
            <div className="w-6 h-[2px] bg-indigo-600 group-hover:w-10 transition-all duration-300" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyGrid;
