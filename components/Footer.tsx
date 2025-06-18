import React from 'react';

const Footer: React.FC = () => (
  <footer className="w-full py-6 bg-gray-100 border-t border-gray-200 mt-8">
    <div className="container mx-auto text-center text-gray-500 text-sm px-4">
      &copy; {new Date().getFullYear()} birdburger.com. All rights reserved.
    </div>
  </footer>
);

export default Footer;
