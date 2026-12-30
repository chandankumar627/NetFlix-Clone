import { FaPlay, FaPlus, FaCheck, FaThumbsUp, FaRegThumbsUp, FaInfoCircle, FaBell } from 'react-icons/fa';

const MediaCard = ({
  item,
  rank,
  showProgress = false,
  showRemind = false,
  inMyList = false,
  isLiked = false,
  isReminded = false,
  onToggleMyList,
  onToggleLike,
  onToggleRemind,
  onPlay,
  onSelect,
  variant = 'row',
}) => {
  const cardWidth = variant === 'grid' ? 'w-full' : 'w-[175px] sm:w-[205px] shrink-0';

  return (
    <div
      className={`group relative ${cardWidth} ${rank ? 'pl-8 sm:pl-10' : ''} transition-transform duration-300 hover:z-20`}
    >
      {/* Top 10 / Trending rank number */}
      {rank && (
        <span
          className="absolute bottom-2 left-0 text-7xl sm:text-8xl font-black leading-none text-stroke-white select-none pointer-events-none z-10"
          aria-hidden="true"
        >
          {rank}
        </span>
      )}

      <div className="relative rounded-xl overflow-hidden bg-zinc-900 shadow-lg ring-1 ring-white/5 group-hover:ring-white/30 group-hover:scale-[1.04] transition-all duration-300">
        {/* Clickable poster */}
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="block w-full text-left cursor-pointer"
        >
          <div className="relative aspect-[2/3] w-full overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Badges */}
            <div className="absolute top-2 left-2 flex items-center gap-1.5">
              {item.isOriginal && (
                <span className="bg-black/75 text-[#e50914] font-black text-xs px-1.5 py-0.5 rounded">
                  N
                </span>
              )}
              {item.isNew && !item.comingSoon && (
                <span className="bg-[#e50914] text-white text-[10px] font-bold uppercase px-1.5 py-0.5 rounded">
                  New
                </span>
              )}
              {item.comingSoon && (
                <span className="bg-amber-500 text-black text-[10px] font-bold uppercase px-1.5 py-0.5 rounded">
                  Soon
                </span>
              )}
            </div>

            {/* Bottom hover gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />

            {/* Title overlay */}
            <div className="absolute bottom-0 inset-x-0 p-3">
              <p className="text-sm font-bold text-white leading-tight line-clamp-1">
                {item.title}
              </p>
              <div className="flex items-center gap-2 text-[11px] text-gray-300 mt-1">
                <span className="text-green-400 font-semibold">{item.match}%</span>
                <span>{item.originalLanguage}</span>
                <span className="capitalize">{item.type}</span>
              </div>
            </div>
          </div>
        </button>

        {/* Optional continue watching progress */}
        {showProgress && item.progress > 0 && (
          <div className="h-1 w-full bg-zinc-700">
            <div
              className="h-full bg-[#e50914]"
              style={{ width: `${item.progress}%` }}
            />
          </div>
        )}

        {/* Quick actions bar */}
        <div className="flex items-center justify-between px-2.5 py-2 bg-zinc-950/95 border-t border-white/10">
          <div className="flex items-center gap-1.5">
            {showRemind && item.comingSoon ? (
              <button
                type="button"
                onClick={() => onToggleRemind(item.id)}
                title={isReminded ? 'Remove reminder' : 'Remind me'}
                className={`flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded transition cursor-pointer ${
                  isReminded
                    ? 'bg-white text-black'
                    : 'bg-zinc-800 text-white hover:bg-zinc-700'
                }`}
              >
                <FaBell className="text-[10px]" />
                {isReminded ? 'Reminded' : 'Remind'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onPlay(item)}
                title="Play"
                aria-label={`Play ${item.title}`}
                className="w-7 h-7 rounded-full bg-white text-black hover:bg-gray-200 flex items-center justify-center transition cursor-pointer"
              >
                <FaPlay className="text-[10px] ml-0.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleMyList(item.id)}
              title={inMyList ? 'Remove from My List' : 'Add to My List'}
              aria-label={inMyList ? 'Remove from My List' : 'Add to My List'}
              className="w-7 h-7 rounded-full border border-gray-500 hover:border-white text-white flex items-center justify-center transition cursor-pointer"
            >
              {inMyList ? (
                <FaCheck className="text-[10px] text-green-400" />
              ) : (
                <FaPlus className="text-[10px]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleLike(item.id)}
              title={isLiked ? 'Unlike' : 'Like'}
              aria-label={isLiked ? 'Unlike' : 'Like'}
              className="w-7 h-7 rounded-full border border-gray-500 hover:border-white text-white flex items-center justify-center transition cursor-pointer"
            >
              {isLiked ? (
                <FaThumbsUp className="text-[10px] text-white" />
              ) : (
                <FaRegThumbsUp className="text-[10px]" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSelect(item)}
            title="More Info"
            aria-label={`More info about ${item.title}`}
            className="w-7 h-7 rounded-full border border-gray-500 hover:border-white text-white flex items-center justify-center transition cursor-pointer"
          >
            <FaInfoCircle className="text-xs" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MediaCard;
