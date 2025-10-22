import React from "react";

const Header: React.FC = () => {
  return (
    <header className="w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-5 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <svg
              className="h-8 w-8 text-primary"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125V14.25m-17.25 4.5v-1.875a3.375 3.375 0 0 1 3.375-3.375h9.75a3.375 3.375 0 0 1 3.375 3.375v1.875m-17.25 4.5a3.375 3.375 0 0 0 3.375 3.375h9.75a3.375 3.375 0 0 0 3.375-3.375m-17.25 4.5L5.625 18.75m12.75 0L18.375 18.75m-12.75-9a1.125 1.125 0 0 1 1.125-1.125h10.5a1.125 1.125 0 0 1 1.125 1.125v-1.5a1.125 1.125 0 0 0-1.125-1.125H6.75a1.125 1.125 0 0 0-1.125 1.125v1.5m0 0H3.375m0 0h1.125m12.75 0h1.125"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xl font-bold text-slate-900">
              Customer Service Portal
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
