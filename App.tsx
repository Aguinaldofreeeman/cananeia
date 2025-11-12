
import React, { useState, useCallback } from 'react';
import { getSpotDetails } from './services/geminiService';
import type { City, TouristSpot, SpotDetails } from './types';
import { CITIES } from './constants';
import Header from './components/Header';
import SpotDetailCard from './components/SpotDetailCard';
import { CitySelector } from './components/CitySelector';
import { SpotList } from './components/SpotList';

const App: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<City | null>(CITIES[0]);
  const [selectedSpot, setSelectedSpot] = useState<TouristSpot | null>(null);
  const [spotDetails, setSpotDetails] = useState<SpotDetails | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectSpot = useCallback(async (spot: TouristSpot) => {
    if (!selectedCity) return;
    
    setSelectedSpot(spot);
    setIsLoading(true);
    setError(null);
    setSpotDetails(null);

    try {
      const details = await getSpotDetails(spot.name, selectedCity.name);
      setSpotDetails(details);
    } catch (err) {
      console.error(err);
      setError('Não foi possível buscar as informações. Tente novamente mais tarde.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedCity]);

  const handleCloseDetail = () => {
    setSelectedSpot(null);
    setSpotDetails(null);
    setError(null);
  };
  
  const handleSelectCity = (city: City) => {
    setSelectedCity(city);
    handleCloseDetail();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <CitySelector
          cities={CITIES}
          selectedCity={selectedCity}
          onSelectCity={handleSelectCity}
        />
        
        {selectedCity && (
          <SpotList
            spots={selectedCity.spots}
            onSelectSpot={handleSelectSpot}
          />
        )}

        {selectedSpot && (
          <SpotDetailCard
            spot={selectedSpot}
            details={spotDetails}
            isLoading={isLoading}
            error={error}
            onClose={handleCloseDetail}
          />
        )}
      </main>
      <footer className="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
        <p>Potencializado por Gemini API</p>
      </footer>
    </div>
  );
};

export default App;
