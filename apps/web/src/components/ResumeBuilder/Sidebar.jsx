import { Check } from "lucide-react";
import { sections } from "@/lib/resumeSections";
import { getSectionCompletion } from "@/utils/resumeUtils";
import ActionButtons from "@/components/ResumeBuilder/ActionButtons";

export default function Sidebar({
  activeSection,
  setActiveSection,
  resumeData,
  saveResumeData,
  showPreview,
  setShowPreview,
}) {
  return (
    <div className="hidden md:flex flex-col w-64 bg-[#0C1016] border-r border-[#1C222B]">
      <div className="p-6 border-b border-[#1C222B]">
        <h1 className="text-xl font-semibold">Resume Builder</h1>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {sections.map((section) => {
            const IconComponent = section.icon;
            const completion = getSectionCompletion(resumeData, section.id);
            return (
              <li key={section.id}>
                <button
                  onClick={() => setActiveSection(section.id)}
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

      <ActionButtons
        saveResumeData={saveResumeData}
        resumeData={resumeData}
        showPreview={showPreview}
        setShowPreview={setShowPreview}
        isDesktop={true}
      />
    </div>
  );
}
