import { useEffect } from 'react';
import {
  FaTimes,
  FaPlay,
  FaPlus,
  FaCheck,
  FaThumbsUp,
  FaRegThumbsUp,
  FaBell,
} from 'react-icons/fa';

const TitleModal = ({
  item,
  isPlaying,
  onStartPlay,
  onClose,
  inMyList,
  isLiked,
  isReminded,
  onToggleMyList,
  onToggleLike,
  onToggleRemind,
  relatedItems = [],
  onSelectTitle,
}) => {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center overflow-y-auto p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#181818] text-white rounded-xl overflow-hidden shadow-2xl my-6 border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-black/80 hover:bg-black text-white flex items-center justify-center transition cursor-pointer"
        >
          <FaTimes />
        </button>

        {/* Top banner / simulated player */}
        <div className="relative h-72 sm:h-96 bg-black overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className={`w-full h-full object-cover object-top transition-all duration-500 ${
              isPlaying ? 'scale-105 brightness-50' : 'brightness-90'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-black/30 to-transparent" />

          {isPlaying ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-20">
              <div className="w-16 h-16 rounded-full bg-[#e50914]/90 flex items-center justify-center mb-4 animate-pulse">
                <FaPlay className="text-xl ml-1" />
              </div>
              <p className="text-xl sm:text-2xl font-bold">Now Playing: {item.title}</p>
              <p className="text-sm text-gray-300 mt-1">
                {item.originalLanguage} · {item.duration} (Demo Preview)
              </p>
              <div className="w-64 sm:w-96 h-1.5 bg-white/25 rounded-full mt-5 overflow-hidden">
                <div className="h-full bg-[#e50914] w-1/3 rounded-full" />
              </div>
            </div>
          ) : (
            <div className="absolute bottom-6 left-6 right-6 z-20">
              <div className="flex items-center gap-2 mb-2">
                {item.isOriginal && (
                  <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-gray-200">
                    <span className="text-[#e50914] font-black mr-1">N</span>
                    {item.type === 'show' ? 'SERIES' : 'FILM'}
                  </span>
                )}
                <span className="text-xs bg-white/15 px-2 py-0.5 rounded capitalize">
                  {item.type}
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold">{item.title}</h2>

              <div className="flex flex-wrap items-center gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => onStartPlay(item)}
                  className="flex items-center gap-2 bg-white text-black hover:bg-gray-200 font-bold px-6 py-2 rounded text-sm transition cursor-pointer"
                >
                  <FaPlay className="text-xs" />
                  Play
                </button>

                <button
                  type="button"
                  onClick={() => onToggleMyList(item.id)}
                  title={inMyList ? 'Remove from My List' : 'Add to My List'}
                  className="w-9 h-9 rounded-full border border-gray-400 hover:border-white flex items-center justify-center transition cursor-pointer bg-black/40"
                >
                  {inMyList ? <FaCheck className="text-green-400 text-sm" /> : <FaPlus className="text-sm" />}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleLike(item.id)}
                  title={isLiked ? 'Unlike' : 'Like'}
                  className="w-9 h-9 rounded-full border border-gray-400 hover:border-white flex items-center justify-center transition cursor-pointer bg-black/40"
                >
                  {isLiked ? <FaThumbsUp className="text-sm" /> : <FaRegThumbsUp className="text-sm" />}
                </button>

                {item.comingSoon && (
                  <button
                    type="button"
                    onClick={() => onToggleRemind(item.id)}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full border transition cursor-pointer ${
                      isReminded
                        ? 'bg-white text-black border-white'
                        : 'bg-black/40 text-white border-gray-400 hover:border-white'
                    }`}
                  >
                    <FaBell className="text-xs" />
                    {isReminded ? 'Reminder Set' : 'Remind Me'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Details body */}
        <div className="p-6 sm:p-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="flex flex-wrap items-center gap-3 text-sm mb-3">
                <span className="text-green-400 font-bold">{item.match}% Match</span>
                <span className="text-gray-300">{item.year}</span>
                <span className="border border-gray-500 px-1.5 py-0.5 text-xs rounded">
                  {item.rating}
                </span>
                <span className="text-gray-300">{item.duration}</span>
              </div>
              <p className="text-gray-200 leading-relaxed text-sm sm:text-base">
                {item.description}
              </p>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div>
                <span className="text-gray-500">Cast: </span>
                <span className="text-gray-200">{item.cast.join(', ')}</span>
              </div>
              <div>
                <span className="text-gray-500">Genres: </span>
                <span className="text-gray-200">{item.genres.join(', ')}</span>
              </div>
              <div>
                <span className="text-gray-500">Original Language: </span>
                <span className="text-gray-200">{item.originalLanguage}</span>
              </div>
              <div>
                <span className="text-gray-500">Audio: </span>
                <span className="text-gray-200">{item.audioLanguages.join(', ')}</span>
              </div>
              <div>
                <span className="text-gray-500">Subtitles: </span>
                <span className="text-gray-200">{item.subtitleLanguages.join(', ')}</span>
              </div>
            </div>
          </div>

          {/* More Like This */}
          {relatedItems.length > 0 && (
            <div className="mt-8 pt-6 border-t border-white/10">
              <h3 className="text-lg font-bold mb-4">More Like This</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {relatedItems.slice(0, 3).map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectTitle(rel)}
                    className="bg-zinc-900 rounded-lg overflow-hidden text-left hover:bg-zinc-800 transition cursor-pointer group"
                  >
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-semibold truncate">{rel.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {rel.originalLanguage} · {rel.year}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TitleModal;
