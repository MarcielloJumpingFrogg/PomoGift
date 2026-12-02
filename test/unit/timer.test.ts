import { describe, it, expect, vi } from 'vitest';
import { timer } from '../../app/functions/timer';
import { settings } from '../../app/functions/settings';

const second = 1000;
const minute = second * 60;

vi.mock('../../app/functions/settings', () => {
  return {
    settings: {
      get_currentUsedTimer: vi.fn(() => {
        return 60 * 10;
      }), //10 minutes
      get_numberOfSessions: vi.fn(() => {
        return 4;
      }),
      get_pomodoroBehaviour: vi.fn(() => {
        return 'stop';
      }),
      get_breakBehaviour: vi.fn(() => {
        return 'stop';
      }),
    },
  };
});

// TODO: Might need integration tests
describe('Check Cycle behaviour', () => {
  it('If Pomodoro behaviour is stop, reset the timer and stop', async () => {
    vi.useFakeTimers();

    expect(timer.get_seconds()).toBe(60 * 10);
    timer.toggleTimer();

    await vi.advanceTimersByTimeAsync(minute * 9);

    // -1 seconds from what it should be, because the moment the timer is started
    // it subtracts one, so 9 minutes are signed as 9 minutes and 1 second
    expect(timer.get_seconds()).toBe(59);
    await vi.advanceTimersByTimeAsync(second * 59);

	console.log('\u001B[33m\u001B[40mNEED TO CHECK IT RESETS PROPERLY \u001B[0m')
    // expect(timer.get_seconds()).toBe(600);
  });
  it('If Pomodoro behaviour is continue, Keep increasing the timer');
  it('If Pomodoro behaviour is auto_next, Switch to small break');

  it('If Break behaviour is stop, reset timer and stop');
  it('If Break behaviour is continue, continue keep increasing the timer');
  it('If Break behaviour is auto_next, Switch to small break');

  it('If 4 sessions done > switch to long break');

  it('Get current behaviour');
});


describe("Check the timer formatter", () => {
	it("Format with 0 hours", () => {
		console.log(timer.getFormattedTimer())
	})
})
