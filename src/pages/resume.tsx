import { PageHead } from '@/shared/components/PageHead';
import { PageLayout } from '@/shared/components/layout/PageLayout';
import { ProfessionalSummary } from '@/features/resume/components/ProfessionalSummary';
import { WorkExperience } from '@/features/resume/components/WorkExperience';
import { PreviousExperience } from '@/features/resume/components/PreviousExperience';
import { PersonalProjects } from '@/features/resume/components/PersonalProjects';
import { Education } from '@/features/resume/components/Education';
import { Skills } from '@/features/resume/components/Skills';
import { DownloadLinks } from '@/features/resume/components/DownloadLinks';
import {
  experiences,
  skills,
  professionalSummary,
  previousExperience,
  personalProjects,
  education
} from '@/features/resume/resume-data';

export default function Resume() {
  return (
    <PageLayout>
      <PageHead
        title="Resume - Adam Edison"
        description="Resume of Adam Edison, Senior Full-Stack Engineer with a backend focus in Harrisburg, PA."
        path="/resume/"
      />
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Resume</h1>
        <ProfessionalSummary summary={professionalSummary} />
        <WorkExperience experiences={experiences} />
        <PreviousExperience experiences={previousExperience} />
        <PersonalProjects projects={personalProjects} />
        <Education education={education} />
        <Skills skills={skills} />
        <DownloadLinks />
      </div>
    </PageLayout>
  );
}
