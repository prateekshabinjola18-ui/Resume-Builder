import {
  FileText,
  User,
  Briefcase,
  GraduationCap,
  Code,
  FolderOpen,
} from "lucide-react";

export const sections = [
  { id: "personal", label: "Personal Info", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Code },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "template", label: "Template", icon: FileText },
];
