import resumeRecord from './resume-record.json';

export interface Experience {
  company: string;
  position: string;
  detail?: string;
  location: string;
  period: string;
  achievements: string[];
  technologies: string[];
}

export const experiences: Experience[] = resumeRecord.experiences;
export const previousExperience: Experience[] = resumeRecord.previousExperience;
export const professionalSummary = resumeRecord.summary;
export const education = resumeRecord.education;
export const skills: Record<string, string[]> = resumeRecord.skills;
