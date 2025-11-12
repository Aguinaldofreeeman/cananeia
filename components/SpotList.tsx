
import React from 'react';
import type { TouristSpot } from '../types';

interface SpotListProps {
    spots: TouristSpot[];
    onSelectSpot: (spot: TouristSpot) => void;
}

const SpotCard: React.FC<{spot: TouristSpot, onSelectSpot: (spot: TouristSpot) => void;}> = ({ spot, onSelectSpot }) => (
    <div
        className="group relative rounded-xl overflow-hidden shadow-lg cursor-pointer transform hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
        onClick={() => onSelectSpot(spot)}
    >
        <img
            src={spot.image}
            alt={spot.name}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
            <h3 className="text-white text-xl font-bold">{spot.name}</h3>
        </div>
    </div>
);


export const SpotList: React.FC<SpotListProps> = ({ spots, onSelectSpot }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {spots.map((spot) => (
                <SpotCard key={spot.id} spot={spot} onSelectSpot={onSelectSpot} />
            ))}
        </div>
    );
};
