
import React from 'react';

const LeafIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66C7.5 17.5 9 14 17 12V8M17 2C14.42 2 12.13 3.55 11.14 5.75c2.14.48 4 1.57 5.3 3.25C17.44 7.55 18 6 18 5c0-1.66-1.34-3-3-3m0 2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1Z" />
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-center">
        <LeafIcon className="w-8 h-8 text-emerald-500 mr-3" />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white tracking-tight">
          Guia Turístico Lagamar
        </h1>
      </div>
    </header>
  );
};

export default Header;
