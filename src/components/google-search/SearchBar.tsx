import { useState, useRef, useEffect } from "react";
import { Search, Mic, Image as ImageIcon } from "lucide-react";
import SearchSuggestions from "./SearchSuggestions";
import VoiceSearchModal from "./VoiceSearchModal";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (query.trim()) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    onSearch(suggestion);
  };

  const handleVoiceResult = (transcript: string) => {
    setQuery(transcript);
    setShowVoiceModal(false);
    onSearch(transcript);
  };

  return (
    <div className="w-full max-w-[584px] relative">
      <form onSubmit={handleSubmit}>
        <div
          className={`relative flex items-center bg-white rounded-full px-4 h-[46px] transition-shadow duration-200 ${
            isFocused
              ? "shadow-[0_2px_8px_rgba(32,33,36,0.35)]"
              : "shadow-[0_1px_6px_rgba(32,33,36,0.28)]"
          }`}
        >
          <Search className="w-5 h-5 text-[#9aa0a6] mr-3" />
          
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => {
              setTimeout(() => {
                setIsFocused(false);
                setShowSuggestions(false);
              }, 200);
            }}
            className="flex-1 outline-none text-[16px] text-[#202124] bg-transparent"
            autoComplete="off"
            aria-label="Search"
          />

          <button
            type="button"
            onClick={() => setShowVoiceModal(true)}
            className="p-2 hover:bg-gray-100 rounded-full transition-all duration-150"
            aria-label="Search by voice"
          >
            <Mic className="w-6 h-6 text-[#4285f4]" />
          </button>

          <button
            type="button"
            className="p-2 hover:bg-gray-100 rounded-full transition-all duration-150 ml-1"
            aria-label="Search by image"
          >
            <ImageIcon className="w-6 h-6 text-[#4285f4]" />
          </button>
        </div>
      </form>

      {showSuggestions && query.trim() && (
        <SearchSuggestions query={query} onSelect={handleSuggestionClick} />
      )}

      {showVoiceModal && (
        <VoiceSearchModal
          onClose={() => setShowVoiceModal(false)}
          onResult={handleVoiceResult}
        />
      )}
    </div>
  );
}
