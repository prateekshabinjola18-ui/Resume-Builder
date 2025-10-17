import { X, Check } from "lucide-react";
import { sections } from "@/lib/resumeSections";
import { getSectionCompletion } from "@/utils/resumeUtils";

export default function MobileNav({
  isMobileNavOpen,
  setIsMobileNavOpen,
  activeSection,
  setActiveSection,
  resumeData,
}) {
  if (!isMobileNavOpen) return null;

  return (
    <div
      className="md:hidden fixed inset-0 z-50 bg-black/50"
      onClick={() => setIsMobileNavOpen(false)}
    >
      <div
        className="w-80 h-full bg-[#0C1016] border-r border-[#1C222B]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-[#1C222B]">
          <h2 className="text-lg font-semibold">Resume Builder</h2>
          <button
            onClick={() => setIsMobileNavOpen(false)}
            className="p-2 hover:bg-white/5 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            {sections.map((section) => {
              const IconComponent = section.icon;
              const completion = getSectionCompletion(resumeData, section.id);
              return (
                <li key={section.id}>
                  <button
                    onClick={() => {
                      setActiveSection(section.id);
                      setIsMobileNavOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 py-3 px-3 rounded-md transition ${
                      activeSection === section.id
                        ? "bg-white/10 text-white"
                        : "text-white/80 hover:bg-white/5"
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span className="flex-1 text-left">{section.label}</span>
                    {completion === "completed" && (
                      <Check className="w-4 h-4 text-[#39D98A]" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
