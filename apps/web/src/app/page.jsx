"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useResume } from "@/hooks/useResume";
import Sidebar from "@/components/ResumeBuilder/Sidebar";
import MobileHeader from "@/components/ResumeBuilder/MobileHeader";
import MobileNav from "@/components/ResumeBuilder/MobileNav";
import ResumeForm from "@/components/ResumeBuilder/ResumeForm";
import ResumePreview from "@/components/ResumeBuilder/ResumePreview";
import ActionButtons from "@/components/ResumeBuilder/ActionButtons";

export default function ResumeBuilderPage() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("personal");
  const [showPreview, setShowPreview] = useState(false);

  const {
    resumeData,
    saveResumeData,
    updateResumeData,
    addArrayItem,
    updateArrayItem,
    removeArrayItem,
  } = useResume();

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0F1117] text-white font-inter">
      <MobileHeader
        setIsMobileNavOpen={setIsMobileNavOpen}
        showPreview={showPreview}
        setShowPreview={setShowPreview}
      />
      
      <MobileNav
        isMobileNavOpen={isMobileNavOpen}
        setIsMobileNavOpen={setIsMobileNavOpen}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        resumeData={resumeData}
      />

      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        resumeData={resumeData}
        saveResumeData={saveResumeData}
        showPreview={showPreview}
        setShowPreview={setShowPreview}
      />

      {/* Main Content */}
      <main className="flex-1 flex pb-20 md:pb-0">
        {/* Form Section */}
        <div
          className={`${
            showPreview ? "hidden lg:block lg:w-1/2" : "w-full"
          } p-6 overflow-y-auto`}
        >
          <ResumeForm
            activeSection={activeSection}
            resumeData={resumeData}
            updateResumeData={updateResumeData}
            addArrayItem={addArrayItem}
            updateArrayItem={updateArrayItem}
            removeArrayItem={removeArrayItem}
          />
        </div>

        {/* Preview Section */}
        {showPreview && (
          <div className="w-full lg:w-1/2 p-6 bg-[#151922] border-l border-[#1C222B] overflow-y-auto">
            <div className="mb-4 flex justify-between items-center">
              <h2 className="text-lg font-semibold">Preview</h2>
              <button
                onClick={() => setShowPreview(false)}
                className="lg:hidden p-2 hover:bg-white/5 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ResumePreview resumeData={resumeData} />
          </div>
        )}
      </main>

      <ActionButtons
        saveResumeData={saveResumeData}
        resumeData={resumeData}
      />
    </div>
  );
}
