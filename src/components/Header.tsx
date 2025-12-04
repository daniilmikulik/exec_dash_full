import { useState, useRef, useEffect } from 'react';
import { Search, Bell, User, Users, Package } from 'lucide-react';

interface SearchResult {
  id: string;
  name: string;
  type: 'employee' | 'team' | 'product';
  subtitle?: string;
  page: string;
}

const searchData: SearchResult[] = [
  {
    id: '1',
    name: 'Alex Chen',
    type: 'employee',
    subtitle: 'Senior Backend Engineer',
    page: 'employee-growth',
  },
  {
    id: '2',
    name: 'Checkout Core Team',
    type: 'team',
    subtitle: '6 members • Sprint Active',
    page: 'team-health',
  },
  {
    id: '3',
    name: 'MTS KION',
    type: 'product',
    subtitle: 'Video Streaming Platform',
    page: 'portfolio',
  },
];

interface HeaderProps {
  onNavigate: (page: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = searchData.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredResults(results);
      setIsSearchOpen(true);
    } else {
      setFilteredResults([]);
      setIsSearchOpen(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleResultClick = (result: SearchResult) => {
    onNavigate(result.page);
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'employee':
        return <User size={20} className="text-[#1890FF]" />;
      case 'team':
        return <Users size={20} className="text-[#52C41A]" />;
      case 'product':
        return <Package size={20} className="text-[#E30611]" />;
      default:
        return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'employee':
        return 'bg-[#E6F7FF] text-[#1890FF]';
      case 'team':
        return 'bg-[#F6FFED] text-[#52C41A]';
      case 'product':
        return 'bg-[#FFF1F0] text-[#E30611]';
      default:
        return 'bg-[#F5F5F5] text-[#595959]';
    }
  };

  return (
    <header className="bg-white h-[72px] border-b border-[#E8E8E8] px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-[#595959]">Dashboard</span>
        <span className="text-[#8C8C8C]">/</span>
        <span className="text-[#262626]">Executive Overview</span>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative" ref={searchRef}>
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8C8C]"
          />
          <input
            type="text"
            placeholder="Search employees, teams, products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => {
              if (searchQuery.trim() && filteredResults.length > 0) {
                setIsSearchOpen(true);
              }
            }}
            className="w-[400px] h-10 pl-10 pr-4 rounded-lg border border-[#D9D9D9] bg-white focus:border-[#E30611] focus:outline-none transition-colors"
          />

          {/* Search Results Dropdown */}
          {isSearchOpen && filteredResults.length > 0 && (
            <div className="absolute top-full mt-2 w-full bg-white border border-[#E8E8E8] rounded-lg shadow-lg overflow-hidden z-50">
              <div className="py-2">
                {filteredResults.map((result) => (
                  <button
                    key={result.id}
                    onClick={() => handleResultClick(result)}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#F5F5F5] transition-colors text-left"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTypeColor(
                        result.type
                      )}`}
                    >
                      {getIcon(result.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-[#262626] mb-0.5">
                        {result.name}
                      </div>
                      {result.subtitle && (
                        <div className="text-xs text-[#8C8C8C]">
                          {result.subtitle}
                        </div>
                      )}
                    </div>
                    <div className="flex-shrink-0">
                      <span
                        className={`px-2 py-1 text-xs rounded capitalize ${getTypeColor(
                          result.type
                        )}`}
                      >
                        {result.type}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {isSearchOpen && searchQuery.trim() && filteredResults.length === 0 && (
            <div className="absolute top-full mt-2 w-full bg-white border border-[#E8E8E8] rounded-lg shadow-lg p-4 z-50">
              <div className="text-center text-sm text-[#8C8C8C]">
                No results found for "{searchQuery}"
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center hover:bg-[#E8E8E8] transition-colors">
            <Bell size={18} className="text-[#262626]" />
          </button>
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#E30611] text-white text-xs rounded-full flex items-center justify-center">
            3
          </span>
        </div>
      </div>
    </header>
  );
}
