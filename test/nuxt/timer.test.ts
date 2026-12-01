import { expect, it, vi } from 'vitest';
import PomodoroTimer from '../../app/components/PomodoroTimer.vue';
import { render, screen } from '@testing-library/vue';

vi.mock('../../app/functions/timer', () => {
  return {
    timer: {
      getStartingValue: vi.fn(() => {
        return 10;
      }),
      seconds: 25,
      getTimer: vi.fn(() => {
        return 10;
      }),
    },
  };
});

it('Should render the timer with a different value', () => {
  render(PomodoroTimer);
  const pomodoro = screen.getByTestId('displayPomodoroMinutes');
  console.log(pomodoro.getHTML());
  expect(pomodoro.getHTML()).toBe('10');
});
