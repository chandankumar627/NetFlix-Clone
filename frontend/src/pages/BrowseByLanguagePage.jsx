import { useMemo, useState } from 'react';
import MediaCard from '../components/MediaCard';
import { CATALOG, LANGUAGES } from '../data/catalog';

const BrowseByLanguagePage = ({
  myList,
  likedIds,
  remindedIds,
  onToggleMyList,
  onToggleLike,
  onToggleRemind,
  onPlay,
  onSelect,
}) => {
  const [mode, setMode] = useState('original'); // original | audio | subtitles
  const [language, setLanguage] = useState('All Languages');
  const [sortBy, setSortBy] = useState('suggestions'); // suggestions | year | az | za

  const filteredItems = useMemo(() => {
    const base = CATALOG.filter((item) => {
      if (language === 'All Languages') return true;
      if (mode === 'original') return item.originalLanguage === language;
      if (mode === 'audio') return item.audioLanguages.includes(language);
      return item.subtitleLanguages.includes(language);
    });

    const sorted = [...base];
    if (sortBy === 'suggestions') {
      sorted.sort((a, b) => b.match - a.match);
    } else if (sortBy === 'year') {
      sorted.sort((a, b) => b.year - a.year || a.rank - b.rank);
    } else if (sortBy === 'az') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'za') {
      sorted.sort((a, b) => b.title.localeCompare(a.title));
    }
    return sorted;
  }, [mode, language, sortBy]);

  return (
    <div className="pt-28 lg:pt-24 pb-16 min-h-screen px-4 sm:px-8 lg:px-14">
      {/* Header & Preferences Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Browse by Languages
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Explore movies and shows by original language, audio dubbing, or subtitles.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 hidden sm:inline">Select Your Preferences</span>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              aria-label="Language filter mode"
              className="bg-black border border-gray-500 text-white text-sm rounded px-3 py-2 outline-none focus:border-white cursor-pointer"
            >
              <option value="original" className="bg-zinc-900">Original Language</option>
              <option value="audio" className="bg-zinc-900">Audio</option>
              <option value="subtitles" className="bg-zinc-900">Subtitles</option>
            </select>
          </div>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select language"
            className="bg-black border border-gray-500 text-white text-sm rounded px-3 py-2 outline-none focus:border-white cursor-pointer"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang} className="bg-zinc-900">
                {lang}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort results"
            className="bg-black border border-gray-500 text-white text-sm rounded px-3 py-2 outline-none focus:border-white cursor-pointer"
          >
            <option value="suggestions" className="bg-zinc-900">Suggestions for you</option>
            <option value="year" className="bg-zinc-900">Year Released</option>
            <option value="az" className="bg-zinc-900">A - Z</option>
            <option value="za" className="bg-zinc-900">Z - A</option>
          </select>
        </div>
      </div>

      {/* Quick Language Chips */}
      <div className="flex flex-wrap gap-2 mb-8">
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
              language === lang
                ? 'bg-[#e50914] text-white'
                : 'bg-zinc-900 border border-white/15 text-gray-300 hover:bg-zinc-800 hover:text-white'
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <p className="text-sm text-gray-400 mb-5">
        Showing <span className="text-white font-semibold">{filteredItems.length}</span>{' '}
        {filteredItems.length === 1 ? 'title' : 'titles'}
        {language !== 'All Languages' ? ` in ${language} (${mode})` : ''}
      </p>

      {/* Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {filteredItems.map((item) => (
            <MediaCard
              key={item.id}
              item={item}
              variant="grid"
              showRemind={item.comingSoon}
              inMyList={myList.includes(item.id)}
              isLiked={likedIds.includes(item.id)}
              isReminded={remindedIds.includes(item.id)}
              onToggleMyList={onToggleMyList}
              onToggleLike={onToggleLike}
              onToggleRemind={onToggleRemind}
              onPlay={onPlay}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : (
        <div className="bg-zinc-900/70 border border-white/10 rounded-xl p-10 text-center">
          <p className="text-gray-300">
            No titles found for {language} ({mode}).
          </p>
          <button
            type="button"
            onClick={() => {
              setMode('original');
              setLanguage('All Languages');
              setSortBy('suggestions');
            }}
            className="mt-4 bg-[#e50914] hover:bg-red-700 text-white text-sm font-semibold px-5 py-2 rounded transition cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default BrowseByLanguagePage;
