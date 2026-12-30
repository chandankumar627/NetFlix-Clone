import { FaBell, FaBookmark, FaHistory, FaSignOutAlt, FaThumbsUp } from 'react-icons/fa';
import MediaCard from '../components/MediaCard';
import { CATALOG } from '../data/catalog';

const MyNetflixPage = ({
  userEmail,
  userName,
  myList,
  likedIds,
  remindedIds,
  watchHistory,
  onToggleMyList,
  onToggleLike,
  onToggleRemind,
  onPlay,
  onSelect,
  onNavigate,
  onSignOut,
}) => {
  const initial = ((userName || userEmail)?.trim()?.[0] || 'N').toUpperCase();
  const displayName =
    userName?.trim() ||
    (userEmail?.includes('@') ? userEmail.split('@')[0] : userEmail || 'Guest');

  const myListItems = CATALOG.filter((item) => myList.includes(item.id));
  const likedItems = CATALOG.filter((item) => likedIds.includes(item.id));
  const remindedItems = CATALOG.filter((item) => remindedIds.includes(item.id));
  const historyItems = watchHistory
    .map((id) => CATALOG.find((item) => item.id === id))
    .filter(Boolean);

  const cardProps = {
    variant: 'grid',
    onToggleMyList,
    onToggleLike,
    onToggleRemind,
    onPlay,
    onSelect,
  };

  return (
    <div className="pt-28 lg:pt-24 pb-16 min-h-screen px-4 sm:px-8 lg:px-14">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-red-950/40 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-br from-[#e50914] to-red-800 flex items-center justify-center text-3xl sm:text-4xl font-extrabold text-white shadow-lg shrink-0">
            {initial}
          </div>
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-widest text-red-400 font-bold">
              My Netflix
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white capitalize truncate">
              {displayName}
            </h1>
            <p className="text-sm text-gray-400 truncate mt-0.5">{userEmail}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSignOut}
          className="flex items-center justify-center gap-2 self-start sm:self-center bg-white/10 hover:bg-white/20 border border-white/15 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition cursor-pointer"
        >
          <FaSignOutAlt />
          Sign Out
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-zinc-900/80 border border-white/10 rounded-xl p-4 flex items-center gap-3">
          <FaBookmark className="text-[#e50914] text-xl shrink-0" />
          <div>
            <p className="text-2xl font-bold text-white">{myListItems.length}</p>
            <p className="text-xs text-gray-400">My List</p>
          </div>
        </div>
        <div className="bg-zinc-900/80 border border-white/10 rounded-xl p-4 flex items-center gap-3">
          <FaThumbsUp className="text-green-400 text-xl shrink-0" />
          <div>
            <p className="text-2xl font-bold text-white">{likedItems.length}</p>
            <p className="text-xs text-gray-400">Liked Titles</p>
          </div>
        </div>
        <div className="bg-zinc-900/80 border border-white/10 rounded-xl p-4 flex items-center gap-3">
          <FaBell className="text-amber-400 text-xl shrink-0" />
          <div>
            <p className="text-2xl font-bold text-white">{remindedItems.length}</p>
            <p className="text-xs text-gray-400">Reminders</p>
          </div>
        </div>
        <div className="bg-zinc-900/80 border border-white/10 rounded-xl p-4 flex items-center gap-3">
          <FaHistory className="text-sky-400 text-xl shrink-0" />
          <div>
            <p className="text-2xl font-bold text-white">{historyItems.length}</p>
            <p className="text-xs text-gray-400">Watched</p>
          </div>
        </div>
      </div>

      {/* My List */}
      <section className="mt-10">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">My List</h2>
        {myListItems.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {myListItems.map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                inMyList={myList.includes(item.id)}
                isLiked={likedIds.includes(item.id)}
                isReminded={remindedIds.includes(item.id)}
                {...cardProps}
              />
            ))}
          </div>
        ) : (
          <div className="bg-zinc-900/60 border border-dashed border-white/15 rounded-xl p-8 text-center">
            <p className="text-gray-300">Your list is empty. Add titles with the + button.</p>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="mt-4 bg-[#e50914] hover:bg-red-700 text-white text-sm font-semibold px-5 py-2 rounded transition cursor-pointer"
            >
              Browse Home
            </button>
          </div>
        )}
      </section>

      {/* Liked Titles */}
      {likedItems.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            Titles You&apos;ve Liked
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {likedItems.map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                inMyList={myList.includes(item.id)}
                isLiked={likedIds.includes(item.id)}
                isReminded={remindedIds.includes(item.id)}
                {...cardProps}
              />
            ))}
          </div>
        </section>
      )}

      {/* Reminders */}
      {remindedItems.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            Reminders You&apos;ve Set
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {remindedItems.map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                showRemind
                inMyList={myList.includes(item.id)}
                isLiked={likedIds.includes(item.id)}
                isReminded={remindedIds.includes(item.id)}
                {...cardProps}
              />
            ))}
          </div>
        </section>
      )}

      {/* Watch History */}
      {historyItems.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            Recently Watched
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {historyItems.map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                showProgress
                inMyList={myList.includes(item.id)}
                isLiked={likedIds.includes(item.id)}
                isReminded={remindedIds.includes(item.id)}
                {...cardProps}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MyNetflixPage;
