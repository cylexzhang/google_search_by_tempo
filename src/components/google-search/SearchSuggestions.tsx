import { Search } from "lucide-react";

interface SearchSuggestionsProps {
  query: string;
  onSelect: (suggestion: string) => void;
}

export default function SearchSuggestions({ query, onSelect }: SearchSuggestionsProps) {
  // Generate mock suggestions based on query
  const suggestions = [
    query,
    `${query} tutorial`,
    `${query} meaning`,
    `${query} examples`,
    `how to ${query}`,
    `${query} near me`,
  ].slice(0, 5);

  return (
    <div className="absolute top-[calc(100%+4px)] left-0 right-0 bg-white rounded-lg shadow-[0_4px_6px_rgba(32,33,36,0.28)] overflow-hidden z-50">
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSelect(suggestion)}
          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[#f8f9fa] transition-colors duration-150 text-left"
        >
          <Search className="w-5 h-5 text-[#9aa0a6]" />
          <span className="text-[14px] text-[#202124]">{suggestion}</span>
        </button>
      ))}
    </div>
  );
}
