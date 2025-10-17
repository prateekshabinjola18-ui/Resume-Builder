import { Download, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function ActionButtons({
  saveResumeData,
  resumeData,
  showPreview,
  setShowPreview,
  isDesktop = false,
}) {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const generatePDF = async () => {
    setIsGeneratingPDF(true);
    try {
      const response = await fetch("/api/resume/generate-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(resumeData),
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        a.download = `${resumeData.user_name || "resume"}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  if (isDesktop) {
    return (
      <div className="p-4 border-t border-[#1C222B] space-y-2">
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="w-full flex items-center gap-2 py-2 px-3 rounded-md transition hover:bg-white/5 text-white/80"
        >
          {showPreview ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
          {showPreview ? "Hide Preview" : "Show Preview"}
        </button>
        <button
          onClick={saveResumeData}
          className="w-full bg-[#39D98A] hover:bg-[#39D98A]/90 text-black font-medium py-2 px-3 rounded-md transition"
        >
          Save Resume
        </button>
        <button
          onClick={generatePDF}
          disabled={isGeneratingPDF}
          className="w-full bg-[#3F82FF] hover:bg-[#3F82FF]/90 text-white font-medium py-2 px-3 rounded-md transition flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          {isGeneratingPDF ? "Generating..." : "Download PDF"}
        </button>
      </div>
    );
  }

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0C1016] border-t border-[#1C222B] p-4 flex gap-2">
      <button
        onClick={saveResumeData}
        className="flex-1 bg-[#39D98A] hover:bg-[#39D98A]/90 text-black font-medium py-3 px-4 rounded-md transition"
      >
        Save Resume
      </button>
      <button
        onClick={generatePDF}
        disabled={isGeneratingPDF}
        className="flex-1 bg-[#3F82FF] hover:bg-[#3F82FF]/90 text-white font-medium py-3 px-4 rounded-md transition flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Download className="w-4 h-4" />
        {isGeneratingPDF ? "Generating..." : "Download PDF"}
      </button>
    </div>
  );
}
