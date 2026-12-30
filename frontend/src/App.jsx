import { useEffect, useMemo, useState } from 'react';
import Nav from './components/Nav';
import Trends from './components/Trends';
import Reasons from './components/Reasons';
import Subscription from './components/Subscriptions';
import Questions from './components/Questions';
import Footer from './components/Footer';
import AppNavbar from './components/AppNavbar';
import MediaCard from './components/MediaCard';
import TitleModal from './components/TitleModal';
import HomePage from './pages/HomePage';
import ShowsPage from './pages/ShowsPage';
import MoviesPage from './pages/MoviesPage';
import NewPopularPage from './pages/NewPopularPage';
import MyNetflixPage from './pages/MyNetflixPage';
import BrowseByLanguagePage from './pages/BrowseByLanguagePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import {
  clearAuthSession,
  fetchCurrentUser,
  getStoredToken,
  getStoredUser,
  saveAuthSession,
} from './services/authApi';
import { CATALOG, NAV_ITEMS } from './data/catalog';

const VALID_PAGES = NAV_ITEMS.map((item) => item.id);
const AUTH_VIEWS = ['login', 'signup'];

const readRawHash = () => window.location.hash.replace(/^#\/?/, '').trim();

const readHashPage = () => {
  const hash = readRawHash();
  return VALID_PAGES.includes(hash) ? hash : 'home';
};

const readAuthView = () => {
  const hash = readRawHash();
  return AUTH_VIEWS.includes(hash) ? hash : 'landing';
};

const readStoredArray = (key, fallback = []) => {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

const App = () => {
  const [authToken, setAuthToken] = useState(() => getStoredToken());
  const [currentUser, setCurrentUser] = useState(() => getStoredUser());
  const [authView, setAuthView] = useState(() => readAuthView());
  const [prefilledEmail, setPrefilledEmail] = useState('');
  const [authChecking, setAuthChecking] = useState(() => Boolean(getStoredToken()));
  const [activePage, setActivePage] = useState(() => readHashPage());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTitle, setSelectedTitle] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const userEmail = currentUser?.email || '';
  const userName = currentUser?.fullName || '';

  const [myList, setMyList] = useState(() =>
    readStoredArray('netflix_my_list', ['chor-nikal-ke-bhaga-2', 'chiranjeevis-mega-verse'])
  );
  const [likedIds, setLikedIds] = useState(() =>
    readStoredArray('netflix_liked_ids', ['spider-man-brand-new-day'])
  );
  const [remindedIds, setRemindedIds] = useState(() =>
    readStoredArray('netflix_reminded_ids', ['om-operation-mole'])
  );
  const [watchHistory, setWatchHistory] = useState(() =>
    readStoredArray('netflix_watch_history', ['ranabaali', 'scene'])
  );

  // Persist user preferences locally
  useEffect(() => {
    localStorage.setItem('netflix_my_list', JSON.stringify(myList));
  }, [myList]);

  useEffect(() => {
    localStorage.setItem('netflix_liked_ids', JSON.stringify(likedIds));
  }, [likedIds]);

  useEffect(() => {
    localStorage.setItem('netflix_reminded_ids', JSON.stringify(remindedIds));
  }, [remindedIds]);

  useEffect(() => {
    localStorage.setItem('netflix_watch_history', JSON.stringify(watchHistory));
  }, [watchHistory]);

  // Verify stored JWT token on initial load
  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      return;
    }

    let cancelled = false;
    fetchCurrentUser(token)
      .then((user) => {
        if (cancelled) return;
        setAuthToken(token);
        setCurrentUser(user);
        saveAuthSession({ token, user });
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 401 || err.status === 403) {
          clearAuthSession();
          setAuthToken('');
          setCurrentUser(null);
          setAuthView('login');
          window.location.hash = '#/login';
        }
      })
      .finally(() => {
        if (!cancelled) setAuthChecking(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Sync browser back/forward with hash URL
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(readHashPage());
      setAuthView(readAuthView());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (pageId) => {
    const target = VALID_PAGES.includes(pageId) ? pageId : 'home';
    setActivePage(target);
    window.location.hash = `#/${target}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateAuthView = (view, email = '') => {
    if (email) {
      setPrefilledEmail(email.trim());
    }
    setAuthView(view);
    window.location.hash = view === 'landing' ? '#/' : `#/${view}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = (authResponse) => {
    saveAuthSession(authResponse);
    setAuthToken(authResponse.token);
    setCurrentUser(authResponse.user);
    setPrefilledEmail('');
    navigate('home');
  };

  const exitApp = () => {
    clearAuthSession();
    setAuthToken('');
    setCurrentUser(null);
    setSearchQuery('');
    setSelectedTitle(null);
    setIsPlaying(false);
    setAuthView('landing');
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMyList = (id) => {
    setMyList((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleLike = (id) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleRemind = (id) => {
    setRemindedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenTitle = (item) => {
    setSelectedTitle(item);
    setIsPlaying(false);
  };

  const handlePlay = (item) => {
    setSelectedTitle(item);
    setIsPlaying(true);
    setWatchHistory((prev) => [item.id, ...prev.filter((id) => id !== item.id)].slice(0, 10));
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return CATALOG.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.originalLanguage.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.genres.some((g) => g.toLowerCase().includes(q)) ||
        item.audioLanguages.some((l) => l.toLowerCase().includes(q)) ||
        item.cast.some((c) => c.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const notifications = useMemo(
    () => CATALOG.filter((item) => item.isNew || item.comingSoon).slice(0, 5),
    []
  );

  const relatedItems = useMemo(() => {
    if (!selectedTitle) return [];
    return CATALOG.filter((item) => item.id !== selectedTitle.id);
  }, [selectedTitle]);

  if (authChecking) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <span className="text-3xl font-extrabold text-[#e50914] tracking-wide">
            NETFLIX
          </span>
          <p className="text-sm text-gray-400">Verifying session...</p>
        </div>
      </div>
    );
  }

  // Unauthenticated views: Login, Signup, or Landing Page
  if (!authToken || !currentUser) {
    if (authView === 'login') {
      return (
        <LoginPage
          initialEmail={prefilledEmail}
          onAuthSuccess={handleAuthSuccess}
          onNavigateSignup={() => navigateAuthView('signup')}
          onNavigateLanding={() => navigateAuthView('landing')}
        />
      );
    }

    if (authView === 'signup') {
      return (
        <SignupPage
          initialEmail={prefilledEmail}
          onAuthSuccess={handleAuthSuccess}
          onNavigateLogin={() => navigateAuthView('login')}
          onNavigateLanding={() => navigateAuthView('landing')}
        />
      );
    }

    return (
      <div className="bg-black text-white min-h-screen">
        <Nav
          onGetStarted={(email) => navigateAuthView('signup', email)}
          onSignInClick={(email) => navigateAuthView('login', email)}
        />
        <div className="px-6 md:px-16 lg:px-24">
          <Trends onCardClick={() => navigateAuthView('login')} />
          <Reasons />
          <Subscription onGetStarted={(email) => navigateAuthView('signup', email)} />
          <Questions />
        </div>
        <Footer />
      </div>
    );
  }

  const sharedPageProps = {
    userEmail,
    userName,
    myList,
    likedIds,
    remindedIds,
    watchHistory,
    onToggleMyList: toggleMyList,
    onToggleLike: toggleLike,
    onToggleRemind: toggleRemind,
    onPlay: handlePlay,
    onSelect: handleOpenTitle,
    onNavigate: navigate,
    onSignOut: exitApp,
  };

  const renderPage = () => {
    switch (activePage) {
      case 'shows':
        return <ShowsPage {...sharedPageProps} />;
      case 'movies':
        return <MoviesPage {...sharedPageProps} />;
      case 'new-popular':
        return <NewPopularPage {...sharedPageProps} />;
      case 'my-netflix':
        return <MyNetflixPage {...sharedPageProps} />;
      case 'browse-by-language':
        return <BrowseByLanguagePage {...sharedPageProps} />;
      case 'home':
      default:
        return <HomePage {...sharedPageProps} />;
    }
  };

  return (
    <div className="bg-[#141414] text-white min-h-screen">
      <AppNavbar
        activePage={activePage}
        onNavigate={navigate}
        userEmail={userEmail}
        userName={userName}
        onSignOut={exitApp}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        notifications={notifications}
        onSelectTitle={handleOpenTitle}
      />

      {searchQuery.trim() ? (
        <main className="pt-28 lg:pt-24 pb-16 px-4 sm:px-8 lg:px-14 min-h-screen">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h1 className="text-xl sm:text-2xl font-bold">
              Search results for &ldquo;{searchQuery.trim()}&rdquo;
            </h1>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-sm text-gray-300 hover:text-white underline cursor-pointer"
            >
              Clear Search
            </button>
          </div>

          {searchResults.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
              {searchResults.map((item) => (
                <MediaCard
                  key={item.id}
                  item={item}
                  variant="grid"
                  showRemind={item.comingSoon}
                  inMyList={myList.includes(item.id)}
                  isLiked={likedIds.includes(item.id)}
                  isReminded={remindedIds.includes(item.id)}
                  onToggleMyList={toggleMyList}
                  onToggleLike={toggleLike}
                  onToggleRemind={toggleRemind}
                  onPlay={handlePlay}
                  onSelect={handleOpenTitle}
                />
              ))}
            </div>
          ) : (
            <div className="bg-zinc-900/70 border border-white/10 rounded-xl p-10 text-center">
              <p className="text-gray-300">
                No titles found matching &ldquo;{searchQuery.trim()}&rdquo;.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Try searching by title, genre (Action, Thriller), or language (Hindi, Telugu, Tamil, English).
              </p>
            </div>
          )}
        </main>
      ) : (
        <main>{renderPage()}</main>
      )}

      <Footer />

      <TitleModal
        item={selectedTitle}
        isPlaying={isPlaying}
        onStartPlay={handlePlay}
        onClose={() => {
          setSelectedTitle(null);
          setIsPlaying(false);
        }}
        inMyList={selectedTitle ? myList.includes(selectedTitle.id) : false}
        isLiked={selectedTitle ? likedIds.includes(selectedTitle.id) : false}
        isReminded={selectedTitle ? remindedIds.includes(selectedTitle.id) : false}
        onToggleMyList={toggleMyList}
        onToggleLike={toggleLike}
        onToggleRemind={toggleRemind}
        relatedItems={relatedItems}
        onSelectTitle={handleOpenTitle}
      />
    </div>
  );
};

export default App;
