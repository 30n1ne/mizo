import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Tv } from 'lucide-react';

const Navbar: React.FC = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setQuery('');
    }
  };

  return (
    <nav className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-primary hover:text-primary-hover transition-colors">
          <Tv className="w-8 h-8" />
          <span className="text-xl font-bold tracking-tight">Otaku Vibe</span>
        </Link>

        <form onSubmit={handleSearch} className="flex-1 max-w-md relative">
          <input
            type="text"
            placeholder="Search anime..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-background/50 border border-white/10 rounded-full py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm transition-all"
          />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>
    </nav>
  );
};

export default Navbar;
