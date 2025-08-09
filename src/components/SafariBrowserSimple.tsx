import { ReactNode } from "react";

export interface SafariBrowserSimpleProps {
  url?: string;
  children?: ReactNode;
  className?: string;
}

export function SafariBrowserSimple({
  url = "app.selectfolio.ai",
  children,
  className = "",
}: SafariBrowserSimpleProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Browser Frame */}
      <div className="bg-gray-200 dark:bg-gray-700 rounded-t-lg">
        {/* Top Bar */}
        <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-t-lg">
          {/* Traffic Lights */}
          <div className="flex gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full" />
            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
            <div className="w-3 h-3 bg-green-500 rounded-full" />
          </div>
          
          {/* URL Bar */}
          <div className="flex-1 flex justify-center">
            <div className="bg-white dark:bg-gray-700 rounded-md px-4 py-1 flex items-center gap-2 min-w-[300px]">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-sm text-gray-600 dark:text-gray-400">{url}</span>
            </div>
          </div>
          
          {/* Controls */}
          <div className="flex gap-2">
            <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded">
              <svg className="w-4 h-4 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Content Area */}
      <div className="bg-white rounded-b-lg shadow-2xl overflow-hidden">
        {children}
      </div>
    </div>
  );
}