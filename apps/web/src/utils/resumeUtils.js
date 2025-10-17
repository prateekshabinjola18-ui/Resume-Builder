export const getSectionCompletion = (resumeData, sectionId) => {
  switch (sectionId) {
    case "personal":
      return resumeData.user_name && resumeData.email
        ? "completed"
        : "incomplete";
    case "experience":
      return resumeData.experience.length > 0 ? "completed" : "incomplete";
    case "education":
      return resumeData.education.length > 0 ? "completed" : "incomplete";
    case "skills":
      return resumeData.skills.length > 0 ? "completed" : "incomplete";
    case "projects":
      return resumeData.projects.length > 0 ? "completed" : "incomplete";
    case "template":
      return resumeData.template ? "completed" : "incomplete";
    default:
      return "incomplete";
  }
};
