export default function PersonalInfoForm({ resumeData, updateResumeData }) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-white">Personal Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-white/70 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            value={resumeData.user_name}
            onChange={(e) => updateResumeData("user_name", e.target.value)}
            className="w-full rounded-md bg-[#1B1F27] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label className="block text-sm text-white/70 mb-1">Email *</label>
          <input
            type="email"
            value={resumeData.email}
            onChange={(e) => updateResumeData("email", e.target.value)}
            className="w-full rounded-md bg-[#1B1F27] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
            placeholder="your.email@example.com"
          />
        </div>

        <div>
          <label className="block text-sm text-white/70 mb-1">Phone</label>
          <input
            type="tel"
            value={resumeData.phone}
            onChange={(e) => updateResumeData("phone", e.target.value)}
            className="w-full rounded-md bg-[#1B1F27] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div>
          <label className="block text-sm text-white/70 mb-1">Location</label>
          <input
            type="text"
            value={resumeData.location}
            onChange={(e) => updateResumeData("location", e.target.value)}
            className="w-full rounded-md bg-[#1B1F27] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none"
            placeholder="City, State"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm text-white/70 mb-1">
          Professional Summary
        </label>
        <textarea
          value={resumeData.summary}
          onChange={(e) => updateResumeData("summary", e.target.value)}
          className="w-full h-32 rounded-md bg-[#1B1F27] border border-[#242A34] text-white placeholder-white/40 px-3 py-2 focus:ring-2 focus:ring-[#3F82FF] focus:border-[#3F82FF] outline-none resize-none"
          placeholder="Brief summary of your professional background and goals..."
        />
      </div>
    </div>
  );
}
