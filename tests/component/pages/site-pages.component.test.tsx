import type { ComponentType } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CommandPaletteProvider } from '@/features/navigation/CommandPaletteContext';
import { tools } from '@/features/home/tool-data';
import { experiences } from '@/features/resume/resume-data';
import About from '@/pages/about';
import Contact from '@/pages/contact';
import HomePage from '@/pages/index';
import Projects from '@/pages/projects';
import GazeMouseGrid from '@/pages/projects/gaze-mouse-grid';
import { Education } from '@/features/resume/components/Education';
import Resume from '@/pages/resume';

vi.mock('next/router', () => ({ useRouter: () => ({ push: vi.fn() }) }));

function Home() {
  return <HomePage tools={tools} />;
}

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
    ['Contact', Contact, 'Get In Touch']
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

  it('shows each education entry in a separate paragraph', () => {
    render(<Education education={'Degree, First School\nBootcamp, Second School'} />);

    expect(screen.getByText('Degree, First School')).toBeInTheDocument();
    expect(screen.getByText('Bootcamp, Second School')).toBeInTheDocument();
  });

  it('links the resume page to the PDF, Word, and text downloads', () => {
    renderPage(Resume);

    const links = screen.getAllByRole('link', { name: /^Download/ });
    expect(links.map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Download PDF', '/adam-edison-resume.pdf'],
      ['Download Word', '/adam-edison-resume.docx'],
      ['Download text', '/adam-edison-resume.txt']
    ]);
  });

  it('groups the resume bullets under project headings', () => {
    renderPage(Resume);

    const projectNames = screen.getAllByRole('heading', { level: 4 }).map((heading) => heading.textContent);
    expect(projectNames).toEqual(experiences.flatMap(({ projects }) => projects.map(({ name }) => name)));
  });

  it('shows Run My Day once, under Personal Projects, with its dates', () => {
    renderPage(Resume);

    const section = screen.getByRole('heading', { level: 2, name: 'Personal Projects' }).closest('section');
    const names = screen.getAllByText('Run My Day');
    expect(names).toHaveLength(1);
    expect(section).toContainElement(names[0]);
    expect(section).toHaveTextContent('03/2024 to present');
  });

  it('shows the job search details on the contact page', () => {
    renderPage(Contact);

    expect(screen.getByText('Remote (within the United States)')).toBeInTheDocument();
    expect(
      screen.getByText('Looking for a full-time role. Open to contract-to-hire and part-time.')
    ).toBeInTheDocument();
  });
});
