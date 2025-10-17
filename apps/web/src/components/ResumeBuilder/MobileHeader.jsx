import { Menu, Eye, EyeOff } from "lucide-react";

export default function MobileHeader({
  setIsMobileNavOpen,
  showPreview,
  setShowPreview,
}) {
  return (
    <div className="md:hidden flex items-center justify-between p-4 bg-[#0C1016] border-b border-[#1C222B]">
      <button
        onClick={() => setIsMobileNavOpen(true)}
        className="p-2 hover:bg-white/5 rounded-md"
      >
        <Menu className="w-5 h-5" />
      </button>
      <h1 className="text-lg font-semibold">Resume Builder</h1>
      <button
        onClick={() => setShowPreview(!showPreview)}
        className="p-2 hover:bg-white/5 rounded-md"
      >
        {showPreview ? (
          <EyeOff className="w-5 h-5" />
        ) : (
          <Eye className="w-5 h-5" />
        )}
      </button>
    </div>
  );
}
