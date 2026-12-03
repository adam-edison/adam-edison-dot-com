import { CommandPaletteButton } from './CommandPaletteButton';
import { NavLink } from './NavLink';
import { SocialIconLink } from './SocialIconLink';
import { useCommandPalette } from '@/features/navigation/CommandPaletteContext';
import { SOCIAL_LINKS } from '@/features/navigation/social-links';
import { GitHubIcon } from '@/shared/components/icons/GitHubIcon';
import { LinkedInIcon } from '@/shared/components/icons/LinkedInIcon';

export function MainHeader() {
  const { openCommand } = useCommandPalette();

  return (
    <header className="mb-8 lg:mb-16 flex flex-col lg:flex-row items-center justify-between gap-6">
      <NavLink href="/" className="text-3xl lg:text-4xl font-bold">
        Adam Edison
      </NavLink>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
        <nav aria-label="Main" className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/projects">Projects</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/resume">Resume</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </nav>
        <div className="flex gap-4">
          <SocialIconLink href={SOCIAL_LINKS.github} label="GitHub">
            <GitHubIcon />
          </SocialIconLink>
          <SocialIconLink href={SOCIAL_LINKS.linkedin} label="LinkedIn">
            <LinkedInIcon />
          </SocialIconLink>
        </div>
        <CommandPaletteButton onClick={openCommand} />
      </div>
    </header>
  );
}
