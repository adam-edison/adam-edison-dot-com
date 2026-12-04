import { CheckoutExample } from '@/features/services/components/CheckoutExample';
import { ServiceOffer } from '@/features/services/components/ServiceOffer';
import { PageLayout } from '@/shared/components/layout/PageLayout';
import { PageHead } from '@/shared/components/PageHead';

export default function FixVibeCodedApps() {
  return (
    <PageLayout>
      <PageHead
        title="Fix Your Vibe-Coded App - Adam Edison"
        description="Built your app with AI and something is broken? I find and fix the bugs for one fixed price per project, and add automatic checks so they stay fixed."
        path="/services/fix-vibe-coded-apps/"
      />
      <div className="max-w-5xl mx-auto space-y-16 md:space-y-24">
        <ServiceOffer />
        <CheckoutExample />
      </div>
    </PageLayout>
  );
}
