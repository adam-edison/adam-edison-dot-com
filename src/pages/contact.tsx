import { ContactHeader } from '@/features/contact/components/ContactHeader';
import { ContactInfo } from '@/features/contact/components/ContactInfo';
import { FormSection } from '@/features/contact/components/FormSection';
import { ServicesInfo } from '@/features/contact/components/ServicesInfo';
import { PageLayout } from '@/shared/components/layout/PageLayout';
import { PageHead } from '@/shared/components/PageHead';

export default function Contact() {
  return (
    <PageLayout>
      <PageHead
        title="Contact - Adam Edison"
        description="Get in touch with Adam Edison for software engineering opportunities and collaborations."
        path="/contact/"
      />
      <div className="max-w-5xl">
        <ContactHeader />

        <div className="mb-12">
          <ContactInfo />
        </div>

        <div className="mb-16">
          <ServicesInfo />
        </div>

        <FormSection />
      </div>
    </PageLayout>
  );
}
