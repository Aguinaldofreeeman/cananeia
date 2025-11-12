
import React from 'react';
import type { TouristSpot, SpotDetails } from '../types';

interface SpotDetailCardProps {
  spot: TouristSpot;
  details: SpotDetails | null;
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
}

const DetailSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div>
        <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-400 flex items-center mb-2">
            {icon}
            <span className="ml-2">{title}</span>
        </h3>
        <div className="text-gray-600 dark:text-gray-300 pl-8 space-y-2">{children}</div>
    </div>
);

const BulletList: React.FC<{ items: string[] }> = ({ items }) => (
    <ul className="list-disc list-inside">
        {items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
);

const SkeletonLoader: React.FC = () => (
    <div className="animate-pulse space-y-6">
        <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
        <div className="space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6"></div>
        </div>
        <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
        <div className="space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
        </div>
    </div>
);

const SpotDetailCard: React.FC<SpotDetailCardProps> = ({ spot, details, isLoading, error, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 transition-opacity" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform transition-transform scale-95 hover:scale-100 duration-300"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white dark:bg-gray-800 z-10">
          <div className="relative">
              <img src={spot.image} alt={spot.name} className="w-full h-48 object-cover rounded-t-2xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-white tracking-tight">{spot.name}</h2>
              <button 
                  onClick={onClose} 
                  className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/75 transition-colors"
                  aria-label="Fechar"
              >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
              </button>
          </div>
        </div>

        <div className="p-6 md:p-8">
          {isLoading && <SkeletonLoader />}
          {error && <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div>}
          {details && !isLoading && (
            <div className="space-y-6">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{details.description}</p>
              
              <DetailSection title="O que fazer" icon={<IconActivity />}>
                <BulletList items={details.whatToDo} />
              </DetailSection>

              <DetailSection title="Custos" icon={<IconCoin />}>
                <p>{details.estimatedCost}</p>
              </DetailSection>

              <DetailSection title="Resumo de Avaliações" icon={<IconStar />}>
                <p className="italic">"{details.reviewSummary}"</p>
              </DetailSection>

              <DetailSection title="Dicas do Viajante" icon={<IconLightbulb />}>
                <BulletList items={details.tips} />
              </DetailSection>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// SVG Icons
const IconActivity: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const IconCoin: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 10v-1m0 0c-1.11 0-2.08-.402-2.599-1M9.401 15c-.519-.598-.9-1.402-.9-2 0-.598.38-1.402.9-2m5.198 4c.519-.598.9-1.402.9-2 0-.598-.38-1.402-.9-2M12 6V5m0 14v-1" /></svg>;
const IconStar: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;
const IconLightbulb: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>;

export default SpotDetailCard;
