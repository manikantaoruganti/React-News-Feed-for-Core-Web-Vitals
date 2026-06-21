export interface Article {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  authorAvatar: string;
  thumbnail: string;
  date: string;
}

export interface WebVitalsMetric {
  name: 'CLS' | 'FCP' | 'LCP' | 'INP' | 'TTFB';
  value: number;
  id: string;
  delta: number;
  entries: PerformanceEntry[];
  navigationType: 'navigate' | 'reload' | 'back_forward' | 'prerender';
}
