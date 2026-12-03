import type { ComponentType } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CommandPaletteProvider } from '@/features/navigation/CommandPaletteContext';
import About from '@/pages/about';
import Contact from '@/pages/contact';
import Home from '@/pages/index';
import Projects from '@/pages/projects';
import GazeMouseGrid from '@/pages/projects/gaze-mouse-grid';
import Resume from '@/pages/resume';

vi.mock('next/router', () => ({ useRouter: () => ({ push: vi.fn() }) }));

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

  it('shows the job search details on the contact page', () => {
    renderPage(Contact);

    expect(screen.getByText('Remote (within the United States)')).toBeInTheDocument();
    expect(
      screen.getByText('Looking for a full-time role. Open to contract-to-hire and part-time.')
    ).toBeInTheDocument();
  });
});
