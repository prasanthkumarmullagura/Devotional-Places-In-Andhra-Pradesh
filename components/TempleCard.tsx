import React from 'react';
import { Temple } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface TempleCardProps {
  temple: Temple;
  onSelect: () => void;
}

const TempleCard: React.FC<TempleCardProps> = ({ temple, onSelect }) => {
  const { getTranslation } = useLanguage();
  const currentText = getTranslation(temple.text);

  return (
    <div
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform hover:-translate-y-2 transition-transform duration-300 ease-in-out group flex flex-col"
      onClick={onSelect}
    >
      <div className="relative">
        <img
          className="w-full h-56 object-cover"
          src={temple.images[0]}
          alt={currentText.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4 text-white">
            <h3 className="text-xl font-bold leading-tight">
              {currentText.name}
            </h3>
            <p className="text-sm opacity-90 font-medium">{temple.district} District</p>
        </div>
      </div>
       <div className="p-4 flex flex-col flex-grow">
          <div className="flex justify-between items-center text-xs text-gray-700 mb-3">
             <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full font-semibold">Open: {temple.timings.open}</span>
             <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full font-semibold">Closed: {temple.timings.closed}</span>
        </div>
        <p className="text-gray-600 line-clamp-2 mb-3 flex-grow">{currentText.description}</p>
        <div className="mt-auto">
            <span className="font-semibold text-brand-red group-hover:underline">View Details →</span>
        </div>
      </div>
    </div>
  );
};

export default TempleCard;
