import { Zap } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="relative bg-black border-t border-red-900/30 py-12 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <Zap className="w-12 h-12 text-red-600 mx-auto mb-6 animate-pulse" />
        <h3 className="text-3xl font-bold stranger-title mb-4">
          STRANGER THINGS
        </h3>
        <p className="text-gray-500 mb-6">
          A Netflix Original Series
        </p>
        <div className="flex justify-center space-x-8 text-gray-600 text-sm">
          <span>Created by The Priscila Ramonna</span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:inline">2016 - 2025</span>
        </div>
        <div className="mt-8 text-gray-700 text-xs">
          Fan page - Página apenas para portifólio
        </div>
      </div>
    </footer>
  );
};
