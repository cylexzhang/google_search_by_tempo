import { useState } from "react";
import SearchHeader from "./google-search/SearchHeader";
import GoogleLogo from "./google-search/GoogleLogo";
import SearchBar from "./google-search/SearchBar";
import SearchButtons from "./google-search/SearchButtons";
import SearchFooter from "./google-search/SearchFooter";

function Home() {
  const [, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // In a real app, navigate to search results
    console.log("Searching for:", query);
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  };

  const handleFeelingLucky = () => {
    // In a real app, navigate to first result
    console.log("I'm Feeling Lucky");
  };

  return (
    <div className="w-screen h-screen bg-[#fafafa] relative font-['Roboto',sans-serif]">
      <SearchHeader />
      
      <main className="h-full flex flex-col items-center justify-center pb-32">
        <GoogleLogo />
        <SearchBar onSearch={handleSearch} />
        <SearchButtons 
          onGoogleSearch={handleSearch.bind(null, "")}
          onFeelingLucky={handleFeelingLucky}
        />
      </main>

      <SearchFooter />
    </div>
  );
}

export default Home;
