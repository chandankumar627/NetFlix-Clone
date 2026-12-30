import { useEffect, useRef, useState } from 'react';
import { FaBell, FaSearch, FaTimes, FaChevronDown, FaSignOutAlt, FaUser } from 'react-icons/fa';
import { NAV_ITEMS } from '../data/catalog';

const AppNavbar = ({
  activePage,
  onNavigate,
  userEmail,
  userName,
  onSignOut,
  searchQuery,
  onSearchChange,
  notifications = [],
  onSelectTitle,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [showSearch]);

  const initial = ((userName || userEmail)?.trim()?.[0] || 'N').toUpperCase();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        isScrolled
          ? 'bg-[#141414]/95 backdrop-blur-md shadow-lg'
          : 'bg-gradient-to-b from-black/90 via-black/60 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 sm:px-8 lg:px-14 h-16 gap-4">
        {/* Left: Logo + Nav Links */}
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onNavigate('home');
            }}
            className="text-2xl sm:text-3xl font-extrabold text-[#e50914] tracking-wide shrink-0 cursor-pointer hover:opacity-90 transition"
          >
            NETFLIX
          </button>

          <nav className="hidden lg:flex items-center gap-5 text-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    onNavigate(item.id);
                  }}
                  className={`cursor-pointer whitespace-nowrap transition ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Search, Notifications, Profile */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          {/* Search */}
          <div className="relative flex items-center">
            {showSearch || searchQuery ? (
              <div className="flex items-center bg-black/85 border border-white/60 rounded px-2.5 py-1.5 w-40 sm:w-56 transition-all">
                <FaSearch className="text-gray-300 text-xs shrink-0 mr-2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Titles, genres, languages"
                  className="bg-transparent text-xs sm:text-sm text-white placeholder-gray-400 outline-none w-full"
                />
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    onSearchChange('');
                    setShowSearch(false);
                  }}
                  className="text-gray-400 hover:text-white ml-1 cursor-pointer"
                >
                  <FaTimes className="text-xs" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-label="Open search"
                onClick={() => setShowSearch(true)}
                className="text-white hover:text-gray-300 transition p-1.5 cursor-pointer"
              >
                <FaSearch className="text-base" />
              </button>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => {
                setShowNotifications((prev) => !prev);
                setShowProfileMenu(false);
              }}
              className="text-white hover:text-gray-300 transition p-1.5 relative cursor-pointer"
            >
              <FaBell className="text-base" />
              {notifications.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#e50914] rounded-full" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-72 sm:w-80 bg-black/95 border border-white/15 rounded-md shadow-2xl overflow-hidden">
                <div className="px-4 py-2.5 border-b border-white/10 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  New & Coming Soon
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setShowNotifications(false);
                        onSelectTitle(item);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition text-left cursor-pointer border-b border-white/5 last:border-b-0"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-12 h-16 object-cover rounded shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{item.releaseNote}</p>
                        <p className="text-[11px] text-gray-500 mt-0.5">
                          {item.originalLanguage} · {item.year}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowProfileMenu((prev) => !prev);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded bg-gradient-to-br from-[#e50914] to-red-800 flex items-center justify-center text-sm font-bold text-white shadow">
                {initial}
              </div>
              <FaChevronDown
                className={`text-[10px] text-gray-300 transition-transform ${
                  showProfileMenu ? 'rotate-180' : ''
                }`}
              />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-3 w-60 bg-black/95 border border-white/15 rounded-md shadow-2xl overflow-hidden text-sm">
                <div className="px-4 py-3 border-b border-white/10">
                  <p className="text-xs text-gray-400">Signed in as</p>
                  {userName && (
                    <p className="text-white font-semibold truncate mt-0.5">{userName}</p>
                  )}
                  <p className="text-xs text-gray-300 truncate mt-0.5">{userEmail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    onNavigate('my-netflix');
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-gray-200 hover:bg-white/10 transition cursor-pointer"
                >
                  <FaUser className="text-xs text-gray-400" />
                  My Netflix
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    onSignOut();
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-gray-200 hover:bg-white/10 transition border-t border-white/10 cursor-pointer"
                >
                  <FaSignOutAlt className="text-xs text-gray-400" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet horizontal nav strip */}
      <nav className="lg:hidden flex items-center gap-4 px-4 sm:px-8 pb-2.5 overflow-x-auto hide-scrollbar text-xs sm:text-sm">
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSearchChange('');
                onNavigate(item.id);
              }}
              className={`cursor-pointer whitespace-nowrap px-3 py-1 rounded-full transition ${
                isActive
                  ? 'bg-white text-black font-semibold'
                  : 'bg-white/10 text-gray-200 hover:bg-white/20'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};

export default AppNavbar;
