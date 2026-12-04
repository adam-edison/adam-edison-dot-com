import type { ComponentType } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CommandPaletteProvider } from '@/features/navigation/CommandPaletteContext';
import { tools } from '@/features/home/tool-data';
import { experiences } from '@/features/resume/resume-data';
import About from '@/pages/about';
import Contact from '@/pages/contact';
import HomePage from '@/pages/index';
import Projects from '@/pages/projects';
import GazeMouseGrid from '@/pages/projects/gaze-mouse-grid';
import Resume from '@/pages/resume';
import FixVibeCodedApps from '@/pages/services/fix-vibe-coded-apps';

vi.mock('next/router', () => ({ useRouter: () => ({ push: vi.fn() }) }));

function Home() {
  return <HomePage tools={tools} />;
}

const pages: [string, ComponentType][] = [
  ['Home', Home],
  ['Projects', Projects],
  ['Gaze Mouse Grid', GazeMouseGrid],
  ['About', About],
  ['Resume', Resume],
  ['Contact', Contact],
  ['Fix vibe-coded apps', FixVibeCodedApps]
];

function renderPage(Page: ComponentType) {
  return render(
    <CommandPaletteProvider>
      <Page />
    </CommandPaletteProvider>
  );
}

describe('site pages', () => {
  it.each([
    ['Home', Home, 'Adam Edison'],
    ['Projects', Projects, 'Projects'],
    ['Gaze Mouse Grid', GazeMouseGrid, 'Gaze Mouse Grid: click anywhere on screen without your hands'],
    ['About', About, 'About'],
    ['Resume', Resume, 'Resume'],
    ['Contact', Contact, 'Get In Touch'],
    ['Fix vibe-coded apps', FixVibeCodedApps, 'Fix your vibe-coded app']
  ])('shows one main heading on the %s page', (_name, Page, heading) => {
    renderPage(Page);

    expect(screen.getAllByRole('heading', { level: 1 }).map((element) => element.textContent)).toEqual([heading]);
  });

  it('links the home page to the projects', () => {
    renderPage(Home);

    expect(screen.getByRole('link', { name: 'See my projects' })).toHaveAttribute('href', '/projects');
  });

  it('links the home page to the project, the resume, the story, and the contact form', () => {
    renderPage(Home);

    const linkNames = ['Read how I built it', 'Read my resume', 'Read my story', 'Send me a message'];
    const links = linkNames.map((name) => screen.getByRole('link', { name }).getAttribute('href'));
    expect(links).toEqual(['/projects/gaze-mouse-grid', '/resume', '/about', '/contact']);
  });

  it('loads the demo video on the home page after a click', () => {
    renderPage(Home);
    expect(screen.queryByTitle('Gaze Mouse Grid demo video')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Play Gaze Mouse Grid demo video' }));

    expect(screen.getByTitle('Gaze Mouse Grid demo video')).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/0RdPpYgEkDo?autoplay=1'
    );
  });

  it('plays the demo video on the gaze grid page', () => {
    renderPage(GazeMouseGrid);

    expect(screen.getByTitle('Gaze Mouse Grid demo video')).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/0RdPpYgEkDo'
    );
  });

  it('links the resume page to the new PDF', () => {
    renderPage(Resume);

    expect(screen.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('href', '/adam-edison-resume.pdf');
  });

  it('groups the resume bullets under project headings', () => {
    renderPage(Resume);

    const projectNames = screen.getAllByRole('heading', { level: 4 }).map((heading) => heading.textContent);
    expect(projectNames).toEqual(experiences.flatMap(({ projects }) => projects.map(({ name }) => name)));
  });

  it.each(pages)('links the footer of the %s page to each service page', (_name, Page) => {
    renderPage(Page);

    const footerLinks = within(screen.getByRole('navigation', { name: 'Services' }))
      .getAllByRole('link')
      .map((link) => [link.textContent, link.getAttribute('href')]);
    expect(footerLinks).toEqual([['Fix vibe-coded apps', '/services/fix-vibe-coded-apps']]);
  });

  it.each(pages)('shows the same header links on the %s page', (_name, Page) => {
    renderPage(Page);

    const headerLinks = within(screen.getByRole('navigation', { name: 'Main' }))
      .getAllByRole('link')
      .map((link) => link.textContent);
    expect(headerLinks).toEqual(['Home', 'Projects', 'About', 'Resume', 'Contact']);
  });

  it('shows the pricing and the side-work limits on the service page', () => {
    renderPage(FixVibeCodedApps);

    const notices = [
      'You pay one price for the whole project, not by the hour.',
      'Send me a message about your app. I look through the code and send you a fixed price before any work starts.',
      'I have limited time for side work. I take one client at a time, so there may be a short waitlist.'
    ];
    expect(notices.map((notice) => screen.getByText(notice).textContent)).toEqual(notices);
  });

  it('links the service page to the contact form', () => {
    renderPage(FixVibeCodedApps);

    expect(screen.getByRole('link', { name: 'Get a price for your app' })).toHaveAttribute('href', '/contact');
  });

  it('shows one made-up example project on the service page', () => {
    renderPage(FixVibeCodedApps);

    const exampleHeadings = screen
      .getAllByRole('heading', { level: 2, name: /^Example project:/ })
      .map((heading) => heading.textContent);
    expect(exampleHeadings).toEqual(['Example project: Online store checkout']);
    expect(screen.getByText(/^This store is made up\./)).toBeInTheDocument();
  });

  it('does not show code on the service page', () => {
    const { container } = renderPage(FixVibeCodedApps);

    expect(container.querySelectorAll('pre, code')).toHaveLength(0);
  });

  it('shows the job search details on the contact page', () => {
    renderPage(Contact);

    expect(screen.getByText('Remote (within the United States)')).toBeInTheDocument();
    expect(
      screen.getByText('Looking for a full-time role. Open to contract-to-hire and part-time.')
    ).toBeInTheDocument();
  });
});
