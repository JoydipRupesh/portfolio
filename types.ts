
export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  description?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  image: string;
}

export interface AchievementItem {
  title: string;
  issuer: string;
  year: string;
}

export interface GoalItem {
  title: string;
  description: string;
}
