
import React from 'react';
import type { City } from '../types';

interface CitySelectorProps {
    cities: City[];
    selectedCity: City | null;
    onSelectCity: (city: City) => void;
}

export const CitySelector: React.FC<CitySelectorProps> = ({ cities, selectedCity, onSelectCity }) => {
    return (
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-center mb-6 text-gray-700 dark:text-gray-300">Explore uma Região</h2>
            <div className="flex flex-wrap justify-center gap-2 md:gap-4">
                {cities.map((city) => (
                    <button
                        key={city.id}
                        onClick={() => onSelectCity(city)}
                        className={`px-4 py-2 md:px-6 md:py-3 text-sm md:text-base font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900 focus:ring-emerald-500 ${
                            selectedCity?.id === city.id
                                ? 'bg-emerald-600 text-white shadow-lg'
                                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-emerald-100 dark:hover:bg-gray-600'
                        }`}
                    >
                        {city.name}
                    </button>
                ))}
            </div>
        </div>
    );
};
