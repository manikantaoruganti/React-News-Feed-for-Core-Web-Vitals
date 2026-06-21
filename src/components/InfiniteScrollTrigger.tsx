import React, { useEffect, useRef } from 'react';

interface InfiniteScrollTriggerProps {
  onTrigger: () => void;
  hasMore: boolean;
  loading: boolean;
}

const InfiniteScrollTrigger: React.FC<InfiniteScrollTriggerProps> = ({ onTrigger, hasMore, loading }) => {
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onTrigger();
        }
      },
      { threshold: 0.1 }
    );

    if (triggerRef.current) {
      observer.observe(triggerRef.current);
    }

    return () => {
      if (triggerRef.current) {
        observer.unobserve(triggerRef.current);
      }
    };
  }, [onTrigger, hasMore, loading]);

  return (
    <div ref={triggerRef} className="py-8 text-center text-[#A3A3A3]">
      {loading && <p>Loading more articles...</p>}
      {!hasMore && <p>You've reached the end of the news feed.</p>}
    </div>
  );
};

export default InfiniteScrollTrigger;
