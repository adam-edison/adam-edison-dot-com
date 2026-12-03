import { PageHead } from '@/shared/components/PageHead';
import { PageLayout } from '@/shared/components/layout/PageLayout';
import { ProfessionalSummary } from '@/features/resume/components/ProfessionalSummary';
import { WorkExperience } from '@/features/resume/components/WorkExperience';
import { PreviousExperience } from '@/features/resume/components/PreviousExperience';
import { Education } from '@/features/resume/components/Education';
import { Skills } from '@/features/resume/components/Skills';
import { DownloadButton } from '@/features/resume/components/DownloadButton';
import { PersonalProjects } from '@/features/resume/components/PersonalProjects';
import {
  experiences,
  skills,
  professionalSummary,
  personalProjects,
  previousExperience,
  education
} from '@/features/resume/resume-data';

export default function Resume() {
  return (
    <PageLayout>
      <PageHead
        title="Resume - Adam Edison"
        description="Resume of Adam Edison, Senior Backend Engineer in Harrisburg, PA."
        path="/resume/"
      />
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Resume</h1>
        <ProfessionalSummary summary={professionalSummary} />
        <PersonalProjects projects={personalProjects} />
        <WorkExperience experiences={experiences} />
        <PreviousExperience experiences={previousExperience} />
        <Education education={education} />
        <Skills skills={skills} />
        <DownloadButton />
      </div>
    </PageLayout>
  );
}
