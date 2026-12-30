import { FaPlay, FaInfoCircle, FaPlus, FaCheck } from 'react-icons/fa';
import { BANNER_BG } from '../data/catalog';

const HeroBanner = ({
  item,
  inMyList,
  onPlay,
  onMoreInfo,
  onToggleMyList,
  badgeLabel,
}) => {
  if (!item) return null;

  return (
    <section className="relative w-full min-h-[72vh] sm:min-h-[80vh] flex items-end overflow-hidden bg-black">
      {/* Subtle collage background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 scale-105"
        style={{ backgroundImage: `url(${BANNER_BG})` }}
      />

      {/* Featured poster visual on the right */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[58%] flex justify-end overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover object-top opacity-75 md:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/65 to-transparent" />
      </div>

      {/* Global dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/60" />

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-8 lg:px-14 pt-32 pb-16 sm:pb-24 max-w-2xl">
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          {item.isOriginal && (
            <span className="inline-flex items-center gap-1 text-xs font-extrabold tracking-[0.2em] uppercase text-gray-200">
              <span className="text-[#e50914] text-base font-black">N</span>
              {item.type === 'show' ? 'SERIES' : 'FILM'}
            </span>
          )}
          <span className="bg-[#e50914] text-white text-[11px] font-bold uppercase px-2 py-0.5 rounded">
            {badgeLabel || (item.isTop10 ? `#${item.rank} in India Today` : 'Featured')}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-lg">
          {item.title}
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-200 mt-4 font-medium">
          <span className="text-green-400 font-bold">{item.match}% Match</span>
          <span>{item.year}</span>
          <span className="border border-gray-400 px-1.5 py-0.5 text-[11px] rounded">
            {item.rating}
          </span>
          <span>{item.duration}</span>
          <span className="text-gray-300">{item.originalLanguage}</span>
        </div>

        <p className="text-sm sm:text-base text-gray-200 mt-4 leading-relaxed max-w-xl line-clamp-3">
          {item.description}
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-7">
          <button
            type="button"
            onClick={() => onPlay(item)}
            className="flex items-center gap-2 bg-white text-black hover:bg-white/85 transition font-bold px-6 py-2.5 rounded text-sm sm:text-base cursor-pointer"
          >
            <FaPlay className="text-sm" />
            Play
          </button>

          <button
            type="button"
            onClick={() => onMoreInfo(item)}
            className="flex items-center gap-2 bg-gray-500/50 hover:bg-gray-500/70 backdrop-blur-sm text-white transition font-semibold px-5 py-2.5 rounded text-sm sm:text-base cursor-pointer"
          >
            <FaInfoCircle className="text-base" />
            More Info
          </button>

          <button
            type="button"
            onClick={() => onToggleMyList(item.id)}
            className="flex items-center gap-2 bg-black/50 border border-white/40 hover:border-white text-white transition font-semibold px-4 py-2.5 rounded text-sm sm:text-base cursor-pointer"
          >
            {inMyList ? <FaCheck className="text-green-400" /> : <FaPlus />}
            {inMyList ? 'In My List' : 'My List'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
