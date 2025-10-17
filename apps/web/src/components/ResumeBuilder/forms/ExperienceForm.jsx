import { Briefcase } from "lucide-react";

export default function ExperienceForm({
  resumeData,
  addArrayItem,
  updateArrayItem,
  removeArrayItem,
}) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Work Experience</h2>
        <button
          onClick={() =>
            addArrayItem("experience", {
              title: "",
              company: "",
              location: "",
              startDate: "",
              endDate: "",
              description: "",
            })
          }
          className="bg-[#3F82FF] hover:bg-[#3F82FF]/90 text-white px-4 py-2 rounded-md text-sm"
        >
          Add Experience
        </button>
      </div>

      {resumeData.experience.map((exp, index) => (
        <div
          key={index}
          className="bg-[#1B1F27] border border-[#242A34] rounded-lg p-4 space-y-4"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-white font-medium">Experience #{index + 1}</h3>
            <button
              onClick={() => removeArrayItem("experience", index)}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              Remove
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={exp.title}
              onChange={(e) =>
                updateArrayItem("experience", index, {
                  ...exp,
                  title: e.target.value,
                })
              }
              className="w-full rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              placeholder="Job Title"
            />
            <input
              type="text"
              value={exp.company}
              onChange={(e) =>
                updateArrayItem("experience", index, {
                  ...exp,
                  company: e.target.value,
                })
              }
              className="w-full rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              placeholder="Company Name"
            />
            <input
              type="text"
              value={exp.location}
              onChange={(e) =>
                updateArrayItem("experience", index, {
                  ...exp,
                  location: e.target.value,
                })
              }
              className="w-full rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              placeholder="Location"
            />
            <div className="flex gap-2">
              <input
                type="month"
                value={exp.startDate}
                onChange={(e) =>
                  updateArrayItem("experience", index, {
                    ...exp,
                    startDate: e.target.value,
                  })
                }
                className="flex-1 rounded-md bg-[#0F1117] border border-[#242A34] text-white px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              />
              <input
                type="month"
                value={exp.endDate}
                onChange={(e) =>
                  updateArrayItem("experience", index, {
                    ...exp,
                    endDate: e.target.value,
                  })
                }
                className="flex-1 rounded-md bg-[#0F1117] border border-[#242A34] text-white px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
                placeholder="Present"
              />
            </div>
          </div>

          <textarea
            value={exp.description}
            onChange={(e) =>
              updateArrayItem("experience", index, {
                ...exp,
                description: e.target.value,
              })
            }
            className="w-full h-24 rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none resize-none"
            placeholder="Describe your responsibilities and achievements..."
          />
        </div>
      ))}

      {resumeData.experience.length === 0 && (
        <div className="text-center py-8 text-white/60">
          <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>
            No work experience added yet. Click "Add Experience" to get started.
          </p>
        </div>
      )}
    </div>
  );
}
