import { expect, it, vi } from 'vitest';
import PomodoroTimer from '../../app/components/PomodoroTimer.vue';
import { render, screen } from '@testing-library/vue';

vi.mock('../../app/functions/timer', () => {
  return {
    timer: {
      getTimer: vi.fn(() => {
        return 10;
      }),
	  get_seconds:  vi.fn(() => {
		  return 10
	  }),
	  getFormattedTimer: vi.fn (() => {
		  return "10:00"
	  })
    },
  };
});

it('Should render the timer with a different value', () => {
  render(PomodoroTimer);
  const pomodoro = screen.getByTestId('displayPomodoroMinutes');
  expect(pomodoro.getHTML()).toBe('10:00');
});
