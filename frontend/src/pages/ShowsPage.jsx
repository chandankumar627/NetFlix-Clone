import { useMemo, useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import MediaCard from '../components/MediaCard';
import MediaRow from '../components/MediaRow';
import { CATALOG } from '../data/catalog';

const SHOW_GENRES = ['All Genres', 'Reality', 'Talk Show', 'Family', 'Drama', 'Thriller', 'Comedy', 'Mystery'];

const ShowsPage = ({
  myList,
  likedIds,
  remindedIds,
  onToggleMyList,
  onToggleLike,
  onToggleRemind,
  onPlay,
  onSelect,
}) => {
  const [selectedGenre, setSelectedGenre] = useState('All Genres');

  const shows = useMemo(() => CATALOG.filter((item) => item.type === 'show'), []);
  const featuredShow = shows[0] || CATALOG[0];

  const filteredShows = useMemo(() => {
    if (selectedGenre === 'All Genres') return shows;
    return shows.filter((item) => item.genres.includes(selectedGenre));
  }, [shows, selectedGenre]);

  const alsoEnjoy = useMemo(
    () => CATALOG.filter((item) => item.type === 'movie').slice(0, 5),
    []
  );

  const sharedProps = {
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
    <div>
      {/* Page Header & Genre Filter Overlay */}
      <div className="relative">
        <div className="absolute top-24 lg:top-20 left-4 sm:left-8 lg:left-14 z-20 flex flex-wrap items-center gap-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow">
            Shows
          </h1>
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            aria-label="Filter shows by genre"
            className="bg-black/80 border border-gray-400 text-white text-sm rounded px-3 py-1.5 outline-none focus:border-white cursor-pointer"
          >
            {SHOW_GENRES.map((genre) => (
              <option key={genre} value={genre} className="bg-zinc-900 text-white">
                {genre}
              </option>
            ))}
          </select>
        </div>

        <HeroBanner
          item={featuredShow}
          badgeLabel="Featured Show"
          inMyList={myList.includes(featuredShow.id)}
          onPlay={onPlay}
          onMoreInfo={onSelect}
          onToggleMyList={onToggleMyList}
        />
      </div>

      <div className="px-4 sm:px-8 lg:px-14 pt-6 pb-8">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-5">
          {selectedGenre === 'All Genres'
            ? 'All Shows & Specials'
            : `${selectedGenre} Shows`}
        </h2>

        {filteredShows.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {filteredShows.map((item) => (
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
          <div className="bg-zinc-900/70 border border-white/10 rounded-xl p-8 text-center">
            <p className="text-gray-300">No shows match the "{selectedGenre}" genre yet.</p>
            <button
              type="button"
              onClick={() => setSelectedGenre('All Genres')}
              className="mt-4 bg-[#e50914] hover:bg-red-700 text-white text-sm font-semibold px-5 py-2 rounded transition cursor-pointer"
            >
              Show All Genres
            </button>
          </div>
        )}
      </div>

      <div className="pb-12">
        <MediaRow title="Binge-Worthy Movies You Might Like" items={alsoEnjoy} {...sharedProps} />
      </div>
    </div>
  );
};

export default ShowsPage;
