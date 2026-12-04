import { MainHeader } from '@/features/navigation/components/MainHeader';
import { SiteFooter } from '@/shared/components/layout/SiteFooter';
import { cn } from '@/shared/utils';

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function PageLayout({ children, className }: PageLayoutProps) {
  const containerClasses = cn('max-w-7xl mx-auto px-6 py-4 lg:py-8', className);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className={containerClasses}>
        <MainHeader />
        <main>{children}</main>
        <SiteFooter />
      </div>
    </div>
  );
}
