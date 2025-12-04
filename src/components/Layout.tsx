import React from 'react';
import Navbar from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-background text-text font-sans">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-surface py-6 text-center text-muted text-sm">
        <p>&copy; {new Date().getFullYear()} Otaku Vibe. Powered by Jikan API.</p>
      </footer>
    </div>
  );
};

export default Layout;
