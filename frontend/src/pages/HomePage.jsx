import HeroBanner from '../components/HeroBanner';
import MediaRow from '../components/MediaRow';
import { CATALOG } from '../data/catalog';

const HomePage = ({
  myList,
  likedIds,
  remindedIds,
  onToggleMyList,
  onToggleLike,
  onToggleRemind,
  onPlay,
  onSelect,
}) => {
  const featured = CATALOG[0];
  const continueWatching = CATALOG.filter((item) => item.progress > 0);
  const top10 = [...CATALOG].sort((a, b) => a.rank - b.rank);
  const movies = CATALOG.filter((item) => item.type === 'movie');
  const shows = CATALOG.filter((item) => item.type === 'show');
  const thrillers = CATALOG.filter((item) =>
    item.genres.some((g) => ['Thriller', 'Action', 'Crime', 'Heist'].includes(g))
  );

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
    <div>
      <HeroBanner
        item={featured}
        inMyList={myList.includes(featured.id)}
        onPlay={onPlay}
        onMoreInfo={onSelect}
        onToggleMyList={onToggleMyList}
      />

      <div className="-mt-10 sm:-mt-16 relative z-20 pb-12">
        <MediaRow title="Continue Watching" items={continueWatching} showProgress {...rowProps} />
        <MediaRow title="Top 10 in India Today" items={top10} showRank {...rowProps} />
        <MediaRow title="Blockbuster Movies" items={movies} {...rowProps} />
        <MediaRow title="Shows & Specials" items={shows} {...rowProps} />
        <MediaRow title="High-Octane Action & Thrillers" items={thrillers} {...rowProps} />
      </div>
    </div>
  );
};

export default HomePage;
