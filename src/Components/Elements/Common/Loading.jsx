import React, { memo, useState, useEffect } from "react";

const LoadingProgressBar = memo(() => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 5));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-md">
      <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="absolute h-full bg-primary rounded-full transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
        </div>
      </div>
    </div>
  );
});

LoadingProgressBar.displayName = "LoadingProgressBar";

const Loading = memo(
  ({ size = "md", message = "Loading", centered = true, className = "" }) => {
    const sizeClasses = {
      sm: "text-lg",
      md: "text-2xl",
      lg: "text-3xl",
      xl: "text-4xl",
    };

    const content = (
      <div className="flex flex-col items-center justify-center gap-6">
        <div className="text-center space-y-4 w-full px-4">
          <h2
            className={`${sizeClasses[size]} text-primary font-bold tracking-tight`}
          >
            {message}
          </h2>
          <LoadingProgressBar />
        </div>
      </div>
    );

    if (centered) {
      return (
        <div
          className={`min-h-[60vh] flex items-center justify-center bg-white ${className}`}
        >
          {content}
        </div>
      );
    }

    return <div className={className}>{content}</div>;
  }
);

Loading.displayName = "Loading";

export const PageLoader = memo(({ message = "Loading" }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 3));
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      <div className="text-center space-y-8 animate-fadeIn px-4 max-w-lg w-full">
        <div className="space-y-6">
          <div className="flex justify-center mb-6">
            <img
              src="/images/LOGO.svg"
              alt="Sudut Bandung Logo"
              className="h-24 w-auto"
            />
          </div>

          <h1 className="text-5xl font-black text-primary tracking-tight">
            Sudut Bandung
          </h1>

          <div className="space-y-4">
            <h2 className="text-2xl text-primary font-semibold tracking-tight">
              {message}
            </h2>

            <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="absolute h-full bg-primary rounded-full transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

PageLoader.displayName = "PageLoader";

export default Loading;
