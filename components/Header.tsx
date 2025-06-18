import React from 'react';

const Header: React.FC = () => (
  <header className="w-full py-4 bg-gray-100 border-b border-gray-200">
    <div className="container mx-auto flex items-center justify-between px-4">
      <a href="/" className="text-2xl font-bold text-gray-900">birdburger.com</a>
      {/* Add navigation here if needed */}
    </div>
  </header>
);

export default Header;
