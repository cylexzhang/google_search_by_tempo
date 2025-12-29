import { useEffect, useState } from "react";
import { Mic, X } from "lucide-react";

interface VoiceSearchModalProps {
  onClose: () => void;
  onResult: (transcript: string) => void;
}

export default function VoiceSearchModal({ onClose, onResult }: VoiceSearchModalProps) {
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    // Start listening animation
    setIsListening(true);
    
    // Simulate voice recognition (in a real app, use Web Speech API)
    const timer = setTimeout(() => {
      // Mock result after 2 seconds
      onResult("example search query");
    }, 2000);

    return () => clearTimeout(timer);
  }, [onResult]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors duration-150"
          aria-label="Close"
        >
          <X className="w-5 h-5 text-[#5f6368]" />
        </button>

        <div className="flex flex-col items-center">
          <div className="mb-6">
            <div
              className={`w-24 h-24 rounded-full bg-[#4285f4] flex items-center justify-center ${
                isListening ? "animate-pulse" : ""
              }`}
            >
              <Mic className="w-12 h-12 text-white" />
            </div>
          </div>

          <h2 className="text-2xl text-[#202124] mb-2">Listening...</h2>
          <p className="text-[14px] text-[#5f6368] text-center">
            Try saying something like "weather" or "news"
          </p>

          <div className="mt-6 w-full">
            <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full bg-[#4285f4] transition-all duration-300 ${
                  isListening ? "w-3/4" : "w-0"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
