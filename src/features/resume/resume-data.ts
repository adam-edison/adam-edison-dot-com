import resumeRecord from './resume-record.json';

export interface ResumeProject {
  name: string;
  description?: string;
  bullets: string[];
}

export interface PersonalProject extends ResumeProject {
  period: string;
  technologies: string[];
}

export interface Experience {
  company: string;
  position: string;
  detail?: string;
  about?: string;
  location: string;
  period: string;
  projects: ResumeProject[];
  technologies: string[];
}

export const personalProjects: PersonalProject[] = resumeRecord.personalProjects;
export const experiences: Experience[] = resumeRecord.experiences;
export const previousExperience: Experience[] = resumeRecord.previousExperience;
export const professionalSummary = resumeRecord.summary;
export const education = resumeRecord.education;
export const skills: Record<string, string[]> = resumeRecord.skills;
