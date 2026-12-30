import { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import MediaCard from './MediaCard';

const MediaRow = ({
  title,
  items,
  showRank = false,
  showProgress = false,
  showRemind = false,
  myList,
  likedIds,
  remindedIds,
  onToggleMyList,
  onToggleLike,
  onToggleRemind,
  onPlay,
  onSelect,
}) => {
  const scrollRef = useRef(null);

  if (!items || items.length === 0) return null;

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 460,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-5 sm:py-6 relative group/row">
      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-4 px-4 sm:px-8 lg:px-14">
        {title}
      </h2>

      <div className="relative">
        {/* Scroll Left */}
        <button
          type="button"
          aria-label="Scroll left"
          onClick={() => scroll(-1)}
          className="hidden md:flex items-center justify-center absolute left-2 top-0 bottom-0 w-10 bg-black/60 hover:bg-black/85 text-white opacity-0 group-hover/row:opacity-100 transition z-30 rounded-r cursor-pointer"
        >
          <FaChevronLeft />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto hide-scrollbar px-4 sm:px-8 lg:px-14 pb-2"
        >
          {items.map((item, idx) => (
            <MediaCard
              key={`${title}-${item.id}`}
              item={item}
              rank={showRank ? idx + 1 : undefined}
              showProgress={showProgress}
              showRemind={showRemind}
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

        {/* Scroll Right */}
        <button
          type="button"
          aria-label="Scroll right"
          onClick={() => scroll(1)}
          className="hidden md:flex items-center justify-center absolute right-2 top-0 bottom-0 w-10 bg-black/60 hover:bg-black/85 text-white opacity-0 group-hover/row:opacity-100 transition z-30 rounded-l cursor-pointer"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};

export default MediaRow;
