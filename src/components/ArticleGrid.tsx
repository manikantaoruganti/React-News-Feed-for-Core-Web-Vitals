import React from 'react';
import { Article } from '../types';
import ArticleCard from './ArticleCard';
import SkeletonCard from './SkeletonCard';

interface ArticleGridProps {
  articles: Article[];
  loading: boolean;
  version: 'v1-broken' | 'v2-fixed';
}

const ArticleGrid: React.FC<ArticleGridProps> = ({ articles, loading, version }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} version={version} />
      ))}
      {loading && (
        <>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </>
      )}
    </div>
  );
};

export default ArticleGrid;
