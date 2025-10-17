export default function TemplateForm({ resumeData, updateResumeData }) {
  const templates = [
    {
      id: "modern",
      name: "Modern",
      description: "Clean and contemporary design",
    },
    {
      id: "classic",
      name: "Classic",
      description: "Traditional professional layout",
    },
    {
      id: "creative",
      name: "Creative",
      description: "Bold and eye-catching design",
    },
    {
      id: "minimal",
      name: "Minimal",
      description: "Simple and elegant layout",
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-white">Choose Template</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
              resumeData.template === template.id
                ? "border-[#3F82FF] bg-[#3F82FF]/10"
                : "border-[#242A34] hover:border-[#3F82FF]/50"
            }`}
            onClick={() => updateResumeData("template", template.id)}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full border-2 ${
                  resumeData.template === template.id
                    ? "border-[#3F82FF] bg-[#3F82FF]"
                    : "border-white/40"
                }`}
              >
                {resumeData.template === template.id && (
                  <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                )}
              </div>
              <div>
                <h3 className="text-white font-medium">{template.name}</h3>
                <p className="text-white/60 text-sm">{template.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
