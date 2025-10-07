
import React, { useState, useMemo } from 'react';
import { TEMPLES_DATA } from '../constants';
import { Temple } from '../types';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TempleCard from '../components/TempleCard';
import TempleModal from '../components/TempleModal';
import SearchBox from '../components/SearchBox';

const HomePage: React.FC = () => {
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { getTranslation } = useLanguage();

  const filteredTemples = useMemo(() => {
    if (!searchQuery) {
      return TEMPLES_DATA;
    }
    return TEMPLES_DATA.filter(temple =>
      getTranslation(temple.text).name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, getTranslation]);

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center my-8 md:my-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight">Devotional Places in Andhra Pradesh</h1>
            <p className="mt-4 text-lg text-gray-600">Discover the divine heritage and spiritual sanctuaries of AP.</p>
        </div>
        
        <SearchBox searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredTemples.map(temple => (
            <TempleCard
              key={temple.id}
              temple={temple}
              onSelect={() => setSelectedTemple(temple)}
            />
          ))}
        </div>
      </main>
      <Footer />
      {selectedTemple && (
        <TempleModal
          temple={selectedTemple}
          onClose={() => setSelectedTemple(null)}
        />
      )}
    </div>
  );
};

export default HomePage;
