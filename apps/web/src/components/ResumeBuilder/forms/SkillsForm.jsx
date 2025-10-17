import { useState } from "react";
import { Code } from "lucide-react";

export default function SkillsForm({ resumeData, updateResumeData }) {
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim() && !resumeData.skills.includes(newSkill.trim())) {
      updateResumeData("skills", [...resumeData.skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill) => {
    updateResumeData(
      "skills",
      resumeData.skills.filter((s) => s !== skill)
    );
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-white">Skills</h2>

      <div className="flex gap-2">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && addSkill()}
          className="flex-1 rounded-md bg-[#1B1F27] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
          placeholder="Add a skill (e.g., JavaScript, Project Management)"
        />
        <button
          onClick={addSkill}
          className="bg-[#3F82FF] hover:bg-[#3F82FF]/90 text-white px-4 py-2 rounded-md"
        >
          Add
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {resumeData.skills.map((skill, index) => (
          <span
            key={index}
            className="bg-[#1B1F27] border border-[#242A34] text-white px-3 py-1 rounded-full text-sm flex items-center gap-2"
          >
            {skill}
            <button
              onClick={() => removeSkill(skill)}
              className="text-red-400 hover:text-red-300"
            >
              ×
            </button>
          </span>
        ))}
      </div>

      {resumeData.skills.length === 0 && (
        <div className="text-center py-8 text-white/60">
          <Code className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>
            No skills added yet. Add your technical and professional skills.
          </p>
        </div>
      )}
    </div>
  );
}
