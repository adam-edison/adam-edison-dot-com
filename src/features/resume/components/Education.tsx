import { ResumeSection } from './ResumeSection';

interface EducationProps {
  education: string;
}

export function Education({ education }: EducationProps) {
  return (
    <ResumeSection title="Education">
      <p className="border-l-2 border-gray-800 pl-6 text-gray-300">{education}</p>
    </ResumeSection>
  );
}
