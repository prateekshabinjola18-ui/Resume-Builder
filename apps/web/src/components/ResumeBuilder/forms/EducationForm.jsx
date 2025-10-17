import { GraduationCap } from "lucide-react";

export default function EducationForm({
  resumeData,
  addArrayItem,
  updateArrayItem,
  removeArrayItem,
}) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Education</h2>
        <button
          onClick={() =>
            addArrayItem("education", {
              degree: "",
              school: "",
              location: "",
              startDate: "",
              endDate: "",
              gpa: "",
            })
          }
          className="bg-[#3F82FF] hover:bg-[#3F82FF]/90 text-white px-4 py-2 rounded-md text-sm"
        >
          Add Education
        </button>
      </div>

      {resumeData.education.map((edu, index) => (
        <div
          key={index}
          className="bg-[#1B1F27] border border-[#242A34] rounded-lg p-4 space-y-4"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-white font-medium">Education #{index + 1}</h3>
            <button
              onClick={() => removeArrayItem("education", index)}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              Remove
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={edu.degree}
              onChange={(e) =>
                updateArrayItem("education", index, {
                  ...edu,
                  degree: e.target.value,
                })
              }
              className="w-full rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              placeholder="Degree"
            />
            <input
              type="text"
              value={edu.school}
              onChange={(e) =>
                updateArrayItem("education", index, {
                  ...edu,
                  school: e.target.value,
                })
              }
              className="w-full rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              placeholder="School Name"
            />
            <input
              type="text"
              value={edu.location}
              onChange={(e) =>
                updateArrayItem("education", index, {
                  ...edu,
                  location: e.target.value,
                })
              }
              className="w-full rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              placeholder="Location"
            />
            <input
              type="text"
              value={edu.gpa}
              onChange={(e) =>
                updateArrayItem("education", index, {
                  ...edu,
                  gpa: e.target.value,
                })
              }
              className="w-full rounded-md bg-[#0F1117] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              placeholder="GPA (optional)"
            />
            <div className="flex gap-2">
              <input
                type="month"
                value={edu.startDate}
                onChange={(e) =>
                  updateArrayItem("education", index, {
                    ...edu,
                    startDate: e.target.value,
                  })
                }
                className="flex-1 rounded-md bg-[#0F1117] border border-[#242A34] text-white px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              />
              <input
                type="month"
                value={edu.endDate}
                onChange={(e) =>
                  updateArrayItem("education", index, {
                    ...edu,
                    endDate: e.target.value,
                  })
                }
                className="flex-1 rounded-md bg-[#0F1117] border border-[#242A34] text-white px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
              />
            </div>
          </div>
        </div>
      ))}

      {resumeData.education.length === 0 && (
        <div className="text-center py-8 text-white/60">
          <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No education added yet. Click "Add Education" to get started.</p>
        </div>
      )}
    </div>
  );
}
