import React, { useEffect, useState } from 'react';
import { Temple } from '../types';
import { useLanguage } from '../context/LanguageContext';
import Slideshow from './Slideshow';

interface TempleModalProps {
  temple: Temple;
  onClose: () => void;
}

const StarIcon: React.FC<{ filled: boolean; half: boolean; className?: string }> = ({ filled, half, className = "h-5 w-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`${className} ${filled || half ? 'text-yellow-400' : 'text-gray-300'}`}>
        <defs>
            <linearGradient id="half-fill">
                <stop offset="50%" stopColor="rgb(250 204 21)" />
                <stop offset="50%" stopColor="rgb(209 213 219)" />
            </linearGradient>
        </defs>
        {half ? <path d="M0 0h24v24H0z" fill="url(#half-fill)" /> : null}
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
);


const StarRating: React.FC<{ rating: number, className?: string }> = ({ rating, className }) => (
    <div className="flex items-center">
        {[...Array(5)].map((_, i) => {
            const ratingValue = i + 1;
            return <StarIcon key={i} filled={ratingValue <= rating} half={ratingValue - 0.5 === rating} className={className} />;
        })}
    </div>
);


const TransportInfoCard: React.FC<{ icon: React.ReactNode; title: string; distance: number; description: string }> = ({ icon, title, distance, description }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 w-12 h-12 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center">{icon}</div>
        <div>
            <p className="text-lg font-semibold text-gray-800">{title} - {distance} km</p>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
    </div>
);


const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="py-6 border-b border-gray-200 last:border-b-0">
    <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
    {children}
  </div>
);


const TempleModal: React.FC<TempleModalProps> = ({ temple, onClose }) => {
  const { getTranslation } = useLanguage();
  const currentText = getTranslation(temple.text);
  
  const [distanceResult, setDistanceResult] = useState<{status: 'idle' | 'loading' | 'success' | 'error', message: string}>({status: 'idle', message: ''});


  const haversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
  };

  const handleCalculateDistance = () => {
    if (!navigator.geolocation) {
       setDistanceResult({status: 'error', message: "Geolocation is not supported by your browser."});
       return;
    }
    
    setDistanceResult({status: 'loading', message: "Getting your location..."});

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLon = position.coords.longitude;
        const templeLat = temple.coordinates.lat;
        const templeLon = temple.coordinates.lon;
        const dist = haversineDistance(userLat, userLon, templeLat, templeLon);
        setDistanceResult({status: 'success', message: `The approximate distance from your location is ${dist.toFixed(0)} km.`});
      },
      (error) => {
        let message = 'Could not get your location.';
        if (error.code === error.PERMISSION_DENIED) {
            message = 'Permission to access location was denied.';
        }
        setDistanceResult({status: 'error', message: message});
      }
    );
  };


  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const getDistanceMessageColor = () => {
      switch(distanceResult.status) {
          case 'success': return 'text-green-700 bg-green-100';
          case 'error': return 'text-red-700 bg-red-100';
          case 'loading': return 'text-blue-700 bg-blue-100';
          default: return 'text-gray-700 bg-gray-100';
      }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-full flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-shrink-0 relative">
          <Slideshow images={temple.images} />
           <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8">
               <h2 className="text-4xl font-extrabold text-white tracking-tight">{currentText.name}</h2>
            </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 bg-white/20 text-white rounded-full p-2 hover:bg-white/40 transition-colors z-10"
          >
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8">
            <Section title="About the Temple">
                <p className="text-gray-600 leading-relaxed">{currentText.description}</p>
            </Section>

            <Section title="Why it's Famous">
                 <p className="text-gray-600 leading-relaxed">{currentText.famousFor}</p>
            </Section>

             <Section title="Ratings & Reviews">
                <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg mb-6">
                    <div className="text-5xl font-bold text-brand-red">{temple.rating.toFixed(1)}</div>
                    <div>
                        <StarRating rating={temple.rating} />
                        <p className="text-gray-600">Based on {temple.reviews.length} reviews</p>
                    </div>
                </div>
                <div className="space-y-4">
                    {temple.reviews.map((review, index) => (
                        <div key={index} className="border-t pt-4 first:border-t-0">
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold text-gray-800">{review.author}</h4>
                                <StarRating rating={review.rating} />
                            </div>
                            <p className="text-gray-600 mt-1 italic">"{review.comment}"</p>
                        </div>
                    ))}
                </div>
            </Section>
            
            <Section title="Transportation">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TransportInfoCard icon={<BusIcon />} title="By Bus" distance={temple.transport.bus} description="Nearest bus complex is easily accessible."/>
                    <TransportInfoCard icon={<TrainIcon />} title="By Train" distance={temple.transport.train} description="Major railway station connecting to all cities."/>
                    <TransportInfoCard icon={<PlaneIcon />} title="By Air" distance={temple.transport.airport} description="Closest airport with domestic/international flights."/>
                    <TransportInfoCard icon={<TaxiIcon />} title="By Taxi/Auto" distance={temple.transport.taxi} description="Local services available from the nearest town."/>
                </div>
            </Section>

            <Section title="Distance From Your Location">
                <div className="flex flex-col sm:flex-row gap-2">
                    <button onClick={handleCalculateDistance} disabled={distanceResult.status === 'loading'} className="w-full py-3 px-6 text-white font-semibold rounded-lg bg-brand-red hover:bg-red-900 transition-colors disabled:bg-gray-400 disabled:cursor-wait">
                        {distanceResult.status === 'loading' ? 'Calculating...' : 'Get Distance from My Location'}
                    </button>
                </div>
                {distanceResult.message && <p className={`mt-4 p-4 rounded-lg text-center font-medium ${getDistanceMessageColor()}`}>{distanceResult.message}</p>}
            </Section>


            <Section title="Darshan Timings">
                <div className="flex space-x-8 text-lg">
                    <p><span className="font-semibold text-green-600">Open:</span> {temple.timings.open}</p>
                    <p><span className="font-semibold text-red-600">Closed:</span> {temple.timings.closed}</p>
                </div>
            </Section>

            <div className="grid md:grid-cols-2 gap-x-8">
                <Section title="Available Sevas">
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                        {currentText.sevas.map(seva => <li key={seva}>{seva}</li>)}
                    </ul>
                </Section>
                 <Section title="Available Darshans">
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                        {currentText.darshan.map(d => <li key={d}>{d}</li>)}
                    </ul>
                </Section>
            </div>
        </div>
      </div>
    </div>
  );
};


const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const TrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-2a4 4 0 014-4h10a4 4 0 014 4v2M3 7l9-4 9 4M5 10v6h14v-6" /></svg>;
const PlaneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const TaxiIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V9.618a1 1 0 01.553-.894L9 6m0 14v-5h6v5m0-14l5.447 2.724A1 1 0 0121 7.618v6.764a1 1 0 01-.553.894L15 18m-6-3h6" /></svg>;

export default TempleModal;