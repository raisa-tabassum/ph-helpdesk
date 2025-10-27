import React from "react";

const Loading = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white">
      {/* Spinner */}
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute text-xl font-semibold animate-pulse">
          ⚡
        </div>
      </div>

      {/* Loading text */}
      <p className="mt-6 text-2xl font-bold tracking-wider animate-pulse drop-shadow-lg">
        Loading...
      </p>
    </div>
  );
};

export default Loading;
