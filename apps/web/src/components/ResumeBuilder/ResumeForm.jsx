import PersonalInfoForm from "@/components/ResumeBuilder/forms/PersonalInfoForm";
import ExperienceForm from "@/components/ResumeBuilder/forms/ExperienceForm";
import EducationForm from "@/components/ResumeBuilder/forms/EducationForm";
import SkillsForm from "@/components/ResumeBuilder/forms/SkillsForm";
import ProjectsForm from "@/components/ResumeBuilder/forms/ProjectsForm";
import TemplateForm from "@/components/ResumeBuilder/forms/TemplateForm";

export default function ResumeForm({
  activeSection,
  resumeData,
  updateResumeData,
  addArrayItem,
  updateArrayItem,
  removeArrayItem,
}) {
  switch (activeSection) {
    case "personal":
      return (
        <PersonalInfoForm
          resumeData={resumeData}
          updateResumeData={updateResumeData}
        />
      );
    case "experience":
      return (
        <ExperienceForm
          resumeData={resumeData}
          addArrayItem={addArrayItem}
          updateArrayItem={updateArrayItem}
          removeArrayItem={removeArrayItem}
        />
      );
    case "education":
      return (
        <EducationForm
          resumeData={resumeData}
          addArrayItem={addArrayItem}
          updateArrayItem={updateArrayItem}
          removeArrayItem={removeArrayItem}
        />
      );
    case "skills":
      return (
        <SkillsForm
          resumeData={resumeData}
          updateResumeData={updateResumeData}
        />
      );
    case "projects":
      return (
        <ProjectsForm
          resumeData={resumeData}
          addArrayItem={addArrayItem}
          updateArrayItem={updateArrayItem}
          removeArrayItem={removeArrayItem}
        />
      );
    case "template":
      return (
        <TemplateForm
          resumeData={resumeData}
          updateResumeData={updateResumeData}
        />
      );
    default:
      return (
        <PersonalInfoForm
          resumeData={resumeData}
          updateResumeData={updateResumeData}
        />
      );
  }
}
