import assert from 'node:assert';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CheckoutExample } from '@/features/services/components/CheckoutExample';
import { millisecondsPerSlide } from '@/features/services/components/Slideshow';

function describeVisibleSlides() {
  return screen.getAllByRole('group').map((slide) => ({
    label: slide.getAttribute('aria-label'),
    title: within(slide).getByRole('heading', { level: 3 }).textContent
  }));
}

function waitOneSlide() {
  act(() => {
    vi.advanceTimersByTime(millisecondsPerSlide);
  });
}

function stubReducedMotion() {
  const matchMedia = (query: string) => ({ matches: query === '(prefers-reduced-motion: reduce)' });
  vi.stubGlobal('matchMedia', matchMedia);
}

describe('CheckoutExample slideshow', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('shows only the bug slide at first', () => {
    render(<CheckoutExample />);

    expect(describeVisibleSlides()).toEqual([{ label: '1 of 4', title: 'The bug' }]);
  });

  it('shows the next slide after each 8 seconds', () => {
    render(<CheckoutExample />);

    waitOneSlide();
    waitOneSlide();

    expect(describeVisibleSlides()).toEqual([{ label: '3 of 4', title: 'The fix' }]);
  });

  it('shows the results slide after the Previous button on the first slide', () => {
    render(<CheckoutExample />);

    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));

    expect(describeVisibleSlides()).toEqual([{ label: '4 of 4', title: 'The results' }]);
  });

  it('shows the why slide after the Next button', () => {
    render(<CheckoutExample />);

    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));

    expect(describeVisibleSlides()).toEqual([{ label: '2 of 4', title: 'Why it happened' }]);
  });

  it('does not change the slide after the stop button', () => {
    render(<CheckoutExample />);

    fireEvent.click(screen.getByRole('button', { name: 'Stop slide rotation' }));
    waitOneSlide();

    expect(describeVisibleSlides()).toEqual([{ label: '1 of 4', title: 'The bug' }]);
  });

  it('starts the rotation again after the start button', () => {
    render(<CheckoutExample />);

    fireEvent.click(screen.getByRole('button', { name: 'Stop slide rotation' }));
    fireEvent.click(screen.getByRole('button', { name: 'Start slide rotation' }));
    waitOneSlide();

    expect(describeVisibleSlides()).toEqual([{ label: '2 of 4', title: 'Why it happened' }]);
  });

  it('does not change the slide while the mouse is over the slideshow', () => {
    render(<CheckoutExample />);

    fireEvent.mouseEnter(screen.getByRole('region', { name: 'Online store checkout example' }));
    waitOneSlide();

    expect(describeVisibleSlides()).toEqual([{ label: '1 of 4', title: 'The bug' }]);
  });

  it('does not change the slide while a slideshow button has keyboard focus', () => {
    render(<CheckoutExample />);

    act(() => {
      screen.getByRole('button', { name: 'Next slide' }).focus();
    });
    waitOneSlide();

    expect(describeVisibleSlides()).toEqual([{ label: '1 of 4', title: 'The bug' }]);
  });

  it('starts with the rotation stopped for a visitor who prefers reduced motion', () => {
    stubReducedMotion();
    render(<CheckoutExample />);

    waitOneSlide();

    expect({
      slides: describeVisibleSlides(),
      rotationButton: screen.getByRole('button', { name: /slide rotation$/ }).getAttribute('aria-label')
    }).toEqual({ slides: [{ label: '1 of 4', title: 'The bug' }], rotationButton: 'Start slide rotation' });
  });

  it('announces slide changes to screen readers only while the rotation is stopped', () => {
    render(<CheckoutExample />);
    const slideArea = screen.getByRole('group', { name: '1 of 4' }).parentElement;
    assert(slideArea);
    const liveSettingWhileRotating = slideArea.getAttribute('aria-live');

    fireEvent.click(screen.getByRole('button', { name: 'Stop slide rotation' }));

    expect([liveSettingWhileRotating, slideArea.getAttribute('aria-live')]).toEqual(['off', 'polite']);
  });
});
