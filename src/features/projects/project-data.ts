export interface ProjectSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  codeUrl: string;
  videoId: string;
  previewImage: string;
  technologies: string[];
  sections: ProjectSection[];
}

export const gazeMouseGrid: Project = {
  slug: 'gaze-mouse-grid',
  title: 'Gaze Mouse Grid: click anywhere on screen without your hands',
  summary:
    'A Talon plugin that uses an eye tracker and mouth sounds to click anywhere on screen. I built it during my time at Ember & Tide.',
  codeUrl: 'https://github.com/adam-edison/talon-gaze-mouse-grid',
  videoId: '0RdPpYgEkDo',
  previewImage: '/videos/gaze-mouse-grid.jpg',
  technologies: ['Python', 'Talon'],
  sections: [
    {
      heading: 'Why I built it',
      bullets: [
        'Number grids are slow. Each step waits for speech recognition and a redraw.',
        'Eye trackers drift on screens over 27 inches, especially in the corners.',
        'A cursor that follows your eyes is distracting, and it hides the tooltips you are trying to read.',
        'Voice commands tire your voice.'
      ]
    },
    {
      heading: 'Key decisions',
      bullets: [
        'The grid starts where you are looking, so large targets take only two sounds.',
        'The grid zooms in on that area, so your eyes only need to be close to the target.',
        'The cursor moves only after you pick a target.',
        'Every step uses mouth sounds, so you do not need your voice.',
        'Each zoom shows the cells around your pick. By default, the target stays in view if you are off by one cell.'
      ]
    },
    {
      heading: 'What went wrong',
      paragraphs: [
        'A click outside the drawn grid landed far from the target. In November 2026, I changed the grid to ignore that click and show a notice.'
      ]
    },
    {
      heading: 'Result',
      paragraphs: [
        'I use Gaze Mouse Grid every day. It is much faster than my old mouse grid, and it significantly reduces vocal fatigue. More importantly, it reduces hand fatigue, even compared to using a touchpad. Clicking in a far corner of the screen takes under two seconds.'
      ]
    },
    { heading: 'Testing', paragraphs: ['I tested the grid manually.'] }
  ]
};

export const projects: Project[] = [gazeMouseGrid];
