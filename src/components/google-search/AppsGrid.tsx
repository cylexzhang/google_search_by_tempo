import { useEffect, useRef } from "react";
import { Mail, Image, Youtube, MapPin, Play, Calendar, FileText, Users } from "lucide-react";

interface AppsGridProps {
  onClose: () => void;
}

const apps = [
  { name: "Gmail", icon: Mail, color: "#EA4335" },
  { name: "Images", icon: Image, color: "#FBBC05" },
  { name: "YouTube", icon: Youtube, color: "#EA4335" },
  { name: "Maps", icon: MapPin, color: "#34A853" },
  { name: "Play", icon: Play, color: "#4285F4" },
  { name: "Calendar", icon: Calendar, color: "#4285F4" },
  { name: "Drive", icon: FileText, color: "#FBBC05" },
  { name: "Contacts", icon: Users, color: "#34A853" },
];

export default function AppsGrid({ onClose }: AppsGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (gridRef.current && !gridRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={gridRef}
      className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-[0_4px_16px_rgba(0,0,0,0.2)] p-4 w-[320px]"
    >
      <div className="grid grid-cols-3 gap-4">
        {apps.map((app) => (
          <button
            key={app.name}
            className="flex flex-col items-center gap-2 p-3 rounded hover:bg-[#f8f9fa] transition-colors duration-150"
            aria-label={app.name}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${app.color}20` }}
            >
              <app.icon className="w-6 h-6" style={{ color: app.color }} />
            </div>
            <span className="text-[13px] text-[#202124]">{app.name}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <button className="w-full text-center text-[13px] text-[#4285f4] hover:underline">
          More from Google
        </button>
      </div>
    </div>
  );
}
