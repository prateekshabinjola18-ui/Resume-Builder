import { FolderOpen } from "lucide-react";

export default function ProjectsForm({
  resumeData,
  addArrayItem,
  updateArrayItem,
  removeArrayItem,
}) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Projects</h2>
        <button
          onClick={() =>
            addArrayItem("projects", {
              name: "",
              description: "",
              technologies: [],
              url: "",
            })
          }
          className="bg-[#3F82FF] hover:bg-[#3F82FF]/90 text-white px-4 py-2 rounded-md text-sm"
        >
          Add Project
        </button>
      </div>

      {resumeData.projects.map((project, index) => (
        <div
          key={index}
          className="bg-[#1B1F27] border border-[#242A34] rounded-lg p-4 space-y-4"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-white font-medium">Project #{index + 1}</h3>
            <button
              onClick={() => removeArrayItem("projects", index)}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              Remove
            </button>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={project.name}
              onChange={(e) =>
                updateArrayItem("projects", index, {
                  ...project,
                  name: e.target.value,
                })
              }
              className="w-full rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              placeholder="Project Name"
            />

            <textarea
              value={project.description}
              onChange={(e) =>
                updateArrayItem("projects", index, {
                  ...project,
                  description: e.target.value,
                })
              }
              className="w-full h-20 rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none resize-none"
              placeholder="Project description..."
            />

            <input
              type="text"
              value={
                Array.isArray(project.technologies)
                  ? project.technologies.join(", ")
                  : ""
              }
              onChange={(e) =>
                updateArrayItem("projects", index, {
                  ...project,
                  technologies: e.target.value
                    .split(",")
                    .map((t) => t.trim())
                    .filter((t) => t),
                })
              }
              className="w-full rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              placeholder="Technologies used (comma separated)"
            />

            <input
              type="url"
              value={project.url}
              onChange={(e) =>
                updateArrayItem("projects", index, {
                  ...project,
                  url: e.target.value,
                })
              }
              className="w-full rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              placeholder="Project URL (optional)"
            />
          </div>
        </div>
      ))}

      {resumeData.projects.length === 0 && (
        <div className="text-center py-8 text-white/60">
          <FolderOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No projects added yet. Showcase your best work and projects.</p>
        </div>
      )}
    </div>
  );
}
