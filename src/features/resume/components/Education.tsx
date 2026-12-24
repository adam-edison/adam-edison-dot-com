import { ResumeSection } from './ResumeSection';

interface EducationProps {
  education: string;
}

export function Education({ education }: EducationProps) {
  return (
    <ResumeSection title="Education">
      <div className="border-l-2 border-gray-800 pl-6 space-y-3 text-gray-300">
        {education.split('\n').map((entry) => (
          <p key={entry}>{entry}</p>
        ))}
      </div>
    </ResumeSection>
  );
}
