import { useState } from "react";
import { User } from "lucide-react";
import AppsGrid from "./AppsGrid";

export default function SearchHeader() {
  const [showAppsGrid, setShowAppsGrid] = useState(false);

  return (
    <header className="absolute top-0 right-0 p-4 flex items-center gap-4">
      <a
        href="#"
        className="text-[13px] text-[#202124] hover:underline transition-all duration-150"
      >
        Gmail
      </a>
      <a
        href="#"
        className="text-[13px] text-[#202124] hover:underline transition-all duration-150"
      >
        Images
      </a>
      
      {/* Apps Grid Button */}
      <div className="relative">
        <button
          onClick={() => setShowAppsGrid(!showAppsGrid)}
          className="w-10 h-10 rounded-full hover:bg-[#f8f9fa] flex items-center justify-center transition-all duration-150"
          aria-label="Google apps"
        >
          <svg className="w-5 h-5 fill-[#5f6368]" viewBox="0 0 24 24">
            <path d="M6 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6-8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6-8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
          </svg>
        </button>
        {showAppsGrid && <AppsGrid onClose={() => setShowAppsGrid(false)} />}
      </div>

      {/* Sign In Button */}
      <button className="bg-[#4285f4] text-white px-6 py-2 rounded text-[14px] font-medium hover:bg-[#1a73e8] hover:shadow-md transition-all duration-150 flex items-center gap-2">
        <User size={16} />
        Sign in
      </button>
    </header>
  );
}
