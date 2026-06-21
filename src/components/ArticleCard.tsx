import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  version: 'v1-broken' | 'v2-fixed';
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, version }) => {
  return (
    <div className="bg-[#262626] rounded-2xl shadow-lg overflow-hidden border border-[#2F2F2F] transition-all duration-300 ease-in-out hover:shadow-xl hover:border-[#38bdf8]">
      <div className="relative w-full">
        <img
          src={article.thumbnail}
          alt={article.title}
          className="w-full object-cover object-center transition-transform duration-300 ease-in-out hover:scale-105"
          {...(version === 'v1-broken'
            ? {} // Anti-pattern: no width/height for thumbnails
            : { width: 400, height: 225 })} // Fix: explicit width/height
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3 leading-tight">
          {article.title}
        </h3>
        <p className="text-[#A3A3A3] text-sm mb-4 line-clamp-3">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
          <div className="flex items-center">
            <img
              src={article.authorAvatar}
              alt={article.author}
              className="rounded-full mr-2 object-cover"
              {...(version === 'v1-broken'
                ? { width: 32, height: 32 } // Anti-pattern: no width/height for avatars (simulated with small fixed size for v1 to avoid broken layout, but still missing explicit attributes)
                : { width: 32, height: 32 })} // Fix: explicit width/height
            />
            <span>{article.author}</span>
          </div>
          <span>{article.date}</span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
