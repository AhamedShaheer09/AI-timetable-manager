
import React from 'react';

interface HeaderProps {
    onReset: () => void;
    hasData: boolean;
}

const Header: React.FC<HeaderProps> = ({ onReset, hasData }) => {
  return (
    <header className="bg-card shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight">
          <span className="text-primary">AI</span> Timetable Manager
        </h1>
        {hasData && (
            <button
                onClick={onReset}
                className="px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-secondary transition-colors"
            >
                Upload New
            </button>
        )}
      </div>
    </header>
  );
};

export default Header;
