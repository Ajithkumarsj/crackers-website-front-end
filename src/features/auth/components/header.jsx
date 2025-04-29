import React from 'react';

const Header = ({ companyName, logoSrc }) => {
  return (
    <header className="bg-headerBg shadow-sm">
      <div className="max-w-7xl sm:px-6 lg:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img
              src={logoSrc}
              alt={`${companyName} logo`}
              className="h-20 w-auto rounded-full shadow-md object-cover"
            />
            <h1 className="ml-3 text-2xl font-bold text-headerTextPrimary">
              {companyName}
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
