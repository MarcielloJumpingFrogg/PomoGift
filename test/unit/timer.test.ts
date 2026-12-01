import { describe, it, expect, vi } from 'vitest';
import { timer } from '../../app/functions/timer';

const second = 1000;
const minute = second * 60;

vi.mock('../../app/functions/settings', () => {
  return {
    settings: {
      getCurrentUsedTimer: vi.fn(() => {
        return 60 * 10;
      }), //10 minutes
    },
  };
});

// TODO: Might need integration tests
describe('Check Cycle behaviour', () => {
  it('If Pomodoro behaviour is stop, reset the timer and stop', async () => {
    vi.useFakeTimers();

    expect(timer.seconds.value).toBe(60 * 10);
    timer.toggleTimer();

    await vi.advanceTimersByTimeAsync(minute * 9);

		// -1 seconds from what it should be, because the moment the timer is started
		// it subtracts one, so 9 minutes are signed as 9 minutes and 1 second
    expect(timer.seconds.value).toBe(59);
    await vi.advanceTimersByTimeAsync(second * 59);

		expect(timer.seconds.value).toBe(600)

  });
  it('If Pomodoro behaviour is continue, Keep increasing the timer');
  it('If Pomodoro behaviour is auto_next, Switch to small break');

  it('If Break behaviour is stop, reset timer and stop');
  it('If Break behaviour is continue, continue keep increasing the timer');
  it('If Break behaviour is auto_next, Switch to small break');

  it('If 4 sessions done > switch to long break');

  it('Get current behaviour');
});
