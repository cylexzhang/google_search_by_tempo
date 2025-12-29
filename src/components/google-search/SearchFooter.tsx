export default function SearchFooter() {
  return (
    <footer className="absolute bottom-0 left-0 right-0 bg-[#f2f2f2]">
      <div className="px-[15px] py-[15px] border-b border-[#dadce0]">
        <span className="text-[15px] text-[#70757a]">United States</span>
      </div>
      <div className="px-[15px] py-[15px] flex flex-wrap justify-between gap-4">
        <div className="flex gap-6">
          <a
            href="#"
            className="text-[14px] text-[#70757a] hover:underline transition-all duration-150"
          >
            About
          </a>
          <a
            href="#"
            className="text-[14px] text-[#70757a] hover:underline transition-all duration-150"
          >
            Advertising
          </a>
          <a
            href="#"
            className="text-[14px] text-[#70757a] hover:underline transition-all duration-150"
          >
            Business
          </a>
          <a
            href="#"
            className="text-[14px] text-[#70757a] hover:underline transition-all duration-150"
          >
            How Search works
          </a>
        </div>
        <div className="flex gap-6">
          <a
            href="#"
            className="text-[14px] text-[#70757a] hover:underline transition-all duration-150"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-[14px] text-[#70757a] hover:underline transition-all duration-150"
          >
            Terms
          </a>
          <a
            href="#"
            className="text-[14px] text-[#70757a] hover:underline transition-all duration-150"
          >
            Settings
          </a>
        </div>
      </div>
    </footer>
  );
}
