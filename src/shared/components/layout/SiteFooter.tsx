import { NavLink } from '@/features/navigation/components/NavLink';
import { servicePages } from '@/features/services/service-data';

export function SiteFooter() {
  return (
    <footer className="mt-20 md:mt-32 pt-8 border-t border-gray-800">
      <nav aria-label="Services">
        <h2 className="text-lg font-bold mb-3">Services</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {servicePages.map((servicePage) => (
            <li key={servicePage.path}>
              <NavLink href={servicePage.path}>{servicePage.title}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
