"use client";
import { useEffect, useState } from "react";

// Helper to get today's and yesterday's date strings
function getDateStrings() {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const pad = (n: number) => n.toString().padStart(2, "0");
  const todayStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  const yestStr = `${yesterday.getFullYear()}-${pad(yesterday.getMonth() + 1)}-${pad(yesterday.getDate())}`;
  return { todayStr, yestStr };
}

export const VisitorCounterAndScrollTop = () => {
  const [showButton, setShowButton] = useState(false);
  const [todayCount, setTodayCount] = useState(0);
  const [yesterdayCount, setYesterdayCount] = useState(0);

  // Function to update counts from localStorage
  function updateCounts() {
    const { todayStr, yestStr } = getDateStrings();
    const visits = JSON.parse(localStorage.getItem("visitorCounts") || "{}") as Record<string, number>;
    setTodayCount(visits[todayStr] || 0);
    setYesterdayCount(visits[yestStr] || 0);
  }

  // Visitor counter logic
  useEffect(() => {
    const { todayStr } = getDateStrings();
    const visits = JSON.parse(localStorage.getItem("visitorCounts") || "{}") as Record<string, number>;
    // Increment today's count only once per session
    if (!sessionStorage.getItem("visitedToday")) {
      visits[todayStr] = (visits[todayStr] || 0) + 1;
      localStorage.setItem("visitorCounts", JSON.stringify(visits));
      sessionStorage.setItem("visitedToday", "1");
    }
    updateCounts();
    // Update counts when window regains focus (e.g., after another tab increments)
    const onVisibility = () => {
      if (document.visibilityState === "visible") updateCounts();
    };
    window.addEventListener("visibilitychange", onVisibility);
    // Update counts when localStorage changes in another tab
    const onStorage = (e: StorageEvent) => {
      if (e.key === "visitorCounts") updateCounts();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  // Scroll to top button logic
  useEffect(() => {
    const onScroll = () => {
      setShowButton(window.scrollY > 200);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Visitor Counter */}
      <div
        style={{ zIndex: 50 }}
        className="fixed bottom-24 right-6 bg-black/90 rounded-xl shadow-lg border border-[#2A0E61] p-4 w-64 text-white flex flex-col items-start"
      >
        <div className="flex items-center gap-2 mb-2 text-sm text-gray-300">
          <span className="text-lg">📊</span>
          <span className="font-semibold tracking-wide">来客カウンター</span>
        </div>
        <div className="flex justify-between w-full mb-1">
          <span className="text-gray-400">今日</span>
          <span className="font-bold text-lg text-white">{todayCount}</span>
        </div>
        <div className="flex justify-between w-full mb-1">
          <span className="text-gray-400">昨日</span>
          <span className="font-bold text-white">{yesterdayCount}</span>
        </div>
        <div className="mt-2 w-full flex items-center justify-center">
          <span className="text-xs text-gray-400 opacity-70">現地訪問者カウンター</span>
        </div>
      </div>
      {/* Scroll to Top Button */}
      {showButton && (
        <button
          aria-label="Scroll to top"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 bg-[#7c3aed] hover:bg-[#5b21b6] text-white rounded-full p-4 shadow-lg transition-all duration-300 flex items-center justify-center"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <path d="M18 15l-6-6-6 6" />
          </svg>
        </button>
      )}
    </>
  );
}; 