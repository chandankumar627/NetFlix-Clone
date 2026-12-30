import { CATALOG } from "../data/catalog";

const Trends = ({ onCardClick }) => {
  return (
    <section className="py-10">
      <h2 className="font-bold text-2xl mb-2">Trending Now</h2>

      <div className="flex gap-8 sm:gap-10 overflow-x-auto hide-scrollbar pb-3">
        {CATALOG.map((movie, idx) => (
          <button
            key={movie.id}
            type="button"
            onClick={() => onCardClick?.(movie)}
            className="pt-5 pl-6 relative shrink-0 group cursor-pointer text-left"
          >
            <img
              className="rounded-2xl w-[155px] sm:w-[175px] h-[230px] sm:h-[255px] object-cover group-hover:scale-105 transition-transform duration-300"
              src={movie.image}
              alt={movie.title}
            />

            <div className="text-8xl sm:text-9xl font-bold absolute bottom-1 left-0 text-stroke-white leading-none select-none">
              {idx + 1}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Trends;
