import { useMemo, useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import MediaCard from '../components/MediaCard';
import MediaRow from '../components/MediaRow';
import { CATALOG } from '../data/catalog';

const MOVIE_GENRES = [
  'All Genres',
  'Action',
  'Thriller',
  'Crime',
  'Heist',
  'Sci-Fi',
  'Period Drama',
  'Adventure',
  'Comedy',
];

const MoviesPage = ({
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

  const movies = useMemo(() => CATALOG.filter((item) => item.type === 'movie'), []);
  const featuredMovie = movies.find((m) => m.id === 'spider-man-brand-new-day') || movies[0];

  const filteredMovies = useMemo(() => {
    if (selectedGenre === 'All Genres') return movies;
    return movies.filter((item) => item.genres.includes(selectedGenre));
  }, [movies, selectedGenre]);

  const regionalHits = useMemo(
    () => movies.filter((m) => m.originalLanguage !== 'English'),
    [movies]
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
      <div className="relative">
        <div className="absolute top-24 lg:top-20 left-4 sm:left-8 lg:left-14 z-20 flex flex-wrap items-center gap-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow">
            Movies
          </h1>
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            aria-label="Filter movies by genre"
            className="bg-black/80 border border-gray-400 text-white text-sm rounded px-3 py-1.5 outline-none focus:border-white cursor-pointer"
          >
            {MOVIE_GENRES.map((genre) => (
              <option key={genre} value={genre} className="bg-zinc-900 text-white">
                {genre}
              </option>
            ))}
          </select>
        </div>

        <HeroBanner
          item={featuredMovie}
          badgeLabel="Top Movie"
          inMyList={myList.includes(featuredMovie.id)}
          onPlay={onPlay}
          onMoreInfo={onSelect}
          onToggleMyList={onToggleMyList}
        />
      </div>

      <div className="px-4 sm:px-8 lg:px-14 pt-6 pb-8">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-5">
          {selectedGenre === 'All Genres' ? 'All Movies' : `${selectedGenre} Movies`}
        </h2>

        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {filteredMovies.map((item) => (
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
            <p className="text-gray-300">No movies match "{selectedGenre}".</p>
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
        <MediaRow title="Indian & Regional Hits" items={regionalHits} {...sharedProps} />
      </div>
    </div>
  );
};

export default MoviesPage;
