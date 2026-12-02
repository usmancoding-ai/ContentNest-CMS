import { useState } from "react";

export default function useLoadMore(initial = 5) {
  const [visibleCount, setVisibleCount] = useState(initial);
  const [loadingMore, setLoadingMore] = useState(false);

  const handleLoadMore = () => {
    setLoadingMore(true);

    setTimeout(() => {
      setVisibleCount((prev) => prev + initial);
      setLoadingMore(false);
    }, 800);
  };

  return {
    visibleCount,
    loadingMore,
    handleLoadMore,
  };
}