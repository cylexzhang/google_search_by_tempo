interface SearchButtonsProps {
  onGoogleSearch: () => void;
  onFeelingLucky: () => void;
}

export default function SearchButtons({ onGoogleSearch, onFeelingLucky }: SearchButtonsProps) {
  return (
    <div className="mt-[18px] flex gap-2 justify-center">
      <button
        onClick={onGoogleSearch}
        className="bg-[#f8f9fa] text-[#202124] text-[14px] px-4 py-2 rounded border border-transparent hover:shadow-[0_1px_1px_rgba(0,0,0,0.1)] hover:border-[#dadce0] transition-all duration-150"
      >
        Google Search
      </button>
      <button
        onClick={onFeelingLucky}
        className="bg-[#f8f9fa] text-[#202124] text-[14px] px-4 py-2 rounded border border-transparent hover:shadow-[0_1px_1px_rgba(0,0,0,0.1)] hover:border-[#dadce0] transition-all duration-150"
      >
        I'm Feeling Lucky
      </button>
    </div>
  );
}
