import React, { useState, useEffect, useCallback } from 'react';
import Hero from './components/Hero';
import ArticleGrid from './components/ArticleGrid';
import Sidebar from './components/Sidebar';
import InfiniteScrollTrigger from './components/InfiniteScrollTrigger';
import { initialArticles, fetchMoreArticles } from './data/articles';
import { Article } from './types';
import _ from 'lodash'; // V1-Broken: Bundle bloat

interface AppProps {
  version: 'v1-broken' | 'v2-fixed';
}

// V2-Fixed: Defer analytics initialization
const initAnalytics = () => {
  console.log('Analytics initialized after TBT optimization.');
  // Simulate some analytics script loading or heavy task
  const start = performance.now();
  while (performance.now() - start < 50) { /* simulate work */ }
};

const App: React.FC<AppProps> = ({ version }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [showLateBanner, setShowLateBanner] = useState(false);

  const headlines = [
    "AI Ethics: The New Frontier",
    "Space Tourism Takes Off",
    "Green Tech Innovations",
    "Future of Remote Work",
    "Cybersecurity Trends 2025",
    "Blockchain Beyond Crypto",
    "Personalized Medicine Advances",
    "Quantum Computing Race",
    "Smart Home Evolution",
    "Electric Vehicle Revolution"
  ];

  useEffect(() => {
    // V1-Broken: TBT killer - long blocking task on mount
    if (version === 'v1-broken') {
      const start = performance.now();
      while (performance.now() - start < 600) {
        // Simulate a long blocking task
      }
      console.log('V1-Broken: Blocking task completed.');
    } else {
      // V2-Fixed: Defer blocking tasks using scheduler.postTask or setTimeout
      if ('scheduler' in window && 'postTask' in (window as any).scheduler) {
        (window as any).scheduler.postTask(initAnalytics, { priority: 'background' });
      } else {
        setTimeout(initAnalytics, 0);
      }
    }

    // V1-Broken: Bundle bloat - using lodash for sorting
    if (version === 'v1-broken') {
      const sortedArticles = _.orderBy(initialArticles, ['date'], ['desc']);
      setArticles(sortedArticles);
    } else {
      // V2-Fixed: Native JavaScript sort
      const sortedArticles = [...initialArticles].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setArticles(sortedArticles);
    }

    // V1-Broken: CLS killer - late banner injection
    if (version === 'v1-broken') {
      setTimeout(() => {
        setShowLateBanner(true);
      }, 1200);
    }
  }, [version]);

  const loadMoreArticles = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    const newArticles = await fetchMoreArticles(articles.length, 6); // Fetch 6 more articles
    if (newArticles.length === 0) {
      setHasMore(false);
    } else {
      // V1-Broken: Bundle bloat - using lodash for sorting
      if (version === 'v1-broken') {
        setArticles((prev) => _.orderBy([...prev, ...newArticles], ['date'], ['desc']));
      } else {
        // V2-Fixed: Native JavaScript sort
        setArticles((prev) => [...prev, ...newArticles].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      }
    }
    setLoading(false);
  }, [loading, hasMore, articles.length, version]);

  return (
    <div className="min-h-screen bg-[#171717] text-white font-sans">
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <a href="/" className="flex items-center space-x-3 text-white text-3xl font-extrabold tracking-tight">
          <span className="text-[#9E7FFF]">Bolt</span>News
        </a>
        <nav>
          <ul className="flex space-x-6">
            <li><a href="#" className="text-[#A3A3A3] hover:text-[#38bdf8] transition-colors duration-200">Home</a></li>
            <li><a href="#" className="text-[#A3A3A3] hover:text-[#38bdf8] transition-colors duration-200">Categories</a></li>
            <li><a href="#" className="text-[#A3A3A3] hover:text-[#38bdf8] transition-colors duration-200">About</a></li>
          </ul>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Hero version={version} />

        {version === 'v1-broken' && showLateBanner && (
          <div className="late-banner">
            Breaking News: Major Tech Acquisition Announced!
          </div>
        )}
        {version === 'v2-fixed' && (
          <div className="banner-placeholder">
            {showLateBanner ? (
              <div className="late-banner">
                Breaking News: Major Tech Acquisition Announced!
              </div>
            ) : (
              <span>Advertisement space reserved...</span>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-3">
            <h2 className="text-4xl font-bold text-white mb-8">Latest Articles</h2>
            <ArticleGrid articles={articles} loading={loading} version={version} />
            <InfiniteScrollTrigger onTrigger={loadMoreArticles} hasMore={hasMore} loading={loading} />
          </div>
          <div className="lg:col-span-1">
            <Sidebar headlines={headlines} />
          </div>
        </div>
      </main>

      <footer className="container mx-auto px-4 py-8 text-center text-[#A3A3A3] border-t border-[#2F2F2F] mt-12">
        <p>&copy; {new Date().getFullYear()} BoltNews. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
