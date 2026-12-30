import { useState } from 'react';
import { FaBell, FaCheck, FaFire, FaCalendarAlt, FaStar } from 'react-icons/fa';
import MediaRow from '../components/MediaRow';
import { CATALOG } from '../data/catalog';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'New on Netflix' },
  { id: 'top10', label: 'Top 10' },
  { id: 'soon', label: 'Coming Soon' },
];

const NewPopularPage = ({
  myList,
  likedIds,
  remindedIds,
  onToggleMyList,
  onToggleLike,
  onToggleRemind,
  onPlay,
  onSelect,
}) => {
  const [activeTab, setActiveTab] = useState('all');

  const newReleases = CATALOG.filter((item) => item.isNew);
  const top10 = [...CATALOG].sort((a, b) => a.rank - b.rank);
  const comingSoon = CATALOG.filter((item) => item.comingSoon);

  const rowProps = {
    myList,
    likedIds,
    remindedIds,
    onToggleMyList,
    onToggleLike,
    onToggleRemind,
    onPlay,
    onSelect,
  };

  return (
    <div className="pt-28 lg:pt-24 pb-16 min-h-screen">
      {/* Header & Tabs */}
      <div className="px-4 sm:px-8 lg:px-14 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              New &amp; Popular
            </h1>
            <p className="text-gray-400 text-sm sm:text-base mt-1">
              Fresh drops, trending hits in India, and upcoming titles worth waiting for.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-black'
                    : 'bg-zinc-900 border border-white/15 text-gray-200 hover:bg-zinc-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* New on Netflix */}
      {(activeTab === 'all' || activeTab === 'new') && (
        <div className="mb-4">
          <div className="px-4 sm:px-8 lg:px-14 flex items-center gap-2 text-[#e50914] text-xs font-bold uppercase tracking-wider mb-1">
            <FaStar /> Fresh Arrivals
          </div>
          <MediaRow title="New on Netflix" items={newReleases} {...rowProps} />
        </div>
      )}

      {/* Top 10 */}
      {(activeTab === 'all' || activeTab === 'top10') && (
        <div className="mb-4">
          <div className="px-4 sm:px-8 lg:px-14 flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <FaFire /> Trending Today
          </div>
          <MediaRow title="Top 10 in India Today" items={top10} showRank {...rowProps} />
        </div>
      )}

      {/* Worth the Wait / Coming Soon spotlight cards */}
      {(activeTab === 'all' || activeTab === 'soon') && (
        <section className="px-4 sm:px-8 lg:px-14 pt-6">
          <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider mb-1">
            <FaCalendarAlt /> Worth the Wait
          </div>
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-5">
            Coming Soon
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {comingSoon.map((item) => {
              const reminded = remindedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-zinc-900/80 border border-white/10 rounded-xl overflow-hidden flex flex-col sm:flex-row hover:border-white/25 transition"
                >
                  <button
                    type="button"
                    onClick={() => onSelect(item)}
                    className="sm:w-44 h-56 sm:h-auto shrink-0 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                    />
                  </button>

                  <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      <span className="inline-block bg-amber-500/20 text-amber-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        {item.releaseNote}
                      </span>
                      <h3 className="text-xl font-bold text-white mt-2.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">
                        {item.originalLanguage} · {item.genres.join(' · ')}
                      </p>
                      <p className="text-sm text-gray-300 mt-3 line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-5">
                      <button
                        type="button"
                        onClick={() => onToggleRemind(item.id)}
                        className={`flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2 rounded transition cursor-pointer ${
                          reminded
                            ? 'bg-white text-black'
                            : 'bg-[#e50914] hover:bg-red-700 text-white'
                        }`}
                      >
                        {reminded ? <FaCheck /> : <FaBell />}
                        {reminded ? 'Reminder Set' : 'Remind Me'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelect(item)}
                        className="text-xs sm:text-sm font-semibold text-gray-300 hover:text-white px-3 py-2 border border-white/20 rounded transition cursor-pointer"
                      >
                        More Info
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};

export default NewPopularPage;
