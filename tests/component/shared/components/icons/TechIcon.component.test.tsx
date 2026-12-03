import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { experiences, personalProjects, skills } from '@/features/resume/resume-data';
import { TechIcon } from '@/shared/components/icons/TechIcon';

function iconHtml(name: string): string {
  return render(<TechIcon name={name} />).container.innerHTML;
}

function iconFill(name: string): string | null | undefined {
  return render(<TechIcon name={name} />)
    .container.querySelector('svg')
    ?.getAttribute('fill');
}

describe('TechIcon', () => {
  it('shows an icon for each technology on the resume', () => {
    const jobTechnologies = [...experiences, ...personalProjects].flatMap(({ technologies }) => technologies);
    const names = [...new Set([...jobTechnologies, ...Object.values(skills).flat()])];
    const fallback = iconHtml('A technology without an icon');

    expect(names.filter((name) => iconHtml(name) === fallback)).toEqual([]);
  });

  it('shows a dark logo in white and other logos in the brand color', () => {
    expect([iconFill('Next.js'), iconFill('TypeScript')]).toEqual(['#FFFFFF', '#3178C6']);
  });

  it('hides the icon from screen readers', () => {
    const icons = [iconHtml('Docker'), iconHtml('AWS Lambda')];

    expect(icons.filter((html) => !html.includes('aria-hidden="true"'))).toEqual([]);
  });
});
