import { describe, it, expect, vi, afterEach } from 'vitest';
import { timer } from '../../app/functions/timer';
import type { possible_timers, timerBehaviour } from '../../app/types/sessions';
import { settings } from '../../app/functions/settings';
import { session } from '../../app/functions/sessions';

const second = 1000;
const minute = second * 60;

const behaviour = vi.hoisted(() => ({
    pomodoroBehaviour: 'stop' as timerBehaviour,
    breakBehaviour: 'stop' as timerBehaviour,
    currentTimer: 'pomodoro' as possible_timers,
    test_set_currentTimer: vi.fn((newTimer: possible_timers) => {
        behaviour.currentTimer = newTimer;
    }),
    numberOfSessions: 4,
}));

vi.mock('../../app/functions/settings', () => {
    return {
        settings: {
            get_currentUsedTimer: vi.fn((currentActivity: possible_timers) => {
                if (currentActivity == 'pomodoro') {
                    return 60 * 10;
                }
                if (currentActivity == 'small_break') {
                    return 60 * 5;
                }
                if (currentActivity == 'long_break') {
                    return 60 * 8;
                }
            }), //10 minutes
            get_pomodoroBehaviour: vi.fn(() => {
                return behaviour.pomodoroBehaviour;
            }),
            get_breakBehaviour: vi.fn(() => {
                return behaviour.breakBehaviour;
            }),
            set_pomodoroBehaviour: vi.fn((newBehaviour: timerBehaviour) => {
                behaviour.pomodoroBehaviour = newBehaviour;
            }),
            set_breakBehaviour: vi.fn((newBehaviour: timerBehaviour) => {
                behaviour.breakBehaviour = newBehaviour;
            }),
            set_numberOfSessions: vi.fn((numberOfSessions: number) => {
                behaviour.numberOfSessions = numberOfSessions;
            }),
            get_numberOfSessions: vi.fn(() => {
                return behaviour.numberOfSessions;
            }),
        },
    };
});

describe('Check Cycle behaviour', () => {
    afterEach(() => {
        vi.resetAllMocks();
    });
    it('If Pomodoro behaviour is stop, reset the timer and stop', async () => {
        vi.useFakeTimers();

        expect(timer.get_seconds()).toBe(60 * 10);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 9);

        // -1 seconds from what it should be, because the moment the timer is started
        // it subtracts one, so 9 minutes are signed as 9 minutes and 1 second
        expect(timer.get_seconds()).toBe(59);

        // The last tick still takes one second even if it is at 0
        await vi.advanceTimersByTimeAsync(second * 60);

        expect(timer.get_seconds()).toBe(60 * 10);
    });
    it('If Pomodoro behaviour is continue, Keep increasing the timer', async () => {
        vi.useFakeTimers();

        settings.set_pomodoroBehaviour('keep_current');
        expect(timer.get_seconds()).toBe(60 * 10);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 9);

        // 59 because the moment it starts it removes a second
        // immediately
        expect(timer.getFormattedTimer()).toBe('00:59');

        await vi.advanceTimersByTimeAsync(minute * 2);
        expect(timer.getFormattedTimer()).toBe('+01:01');
        await vi.advanceTimersByTimeAsync(minute * 10);
        expect(timer.getFormattedTimer()).toBe('+11:01');

        timer.toggleTimer();
        //needed the resetTimer because we are going on for infinity
        timer.resetTimer();
    });
    it('If Pomodoro behaviour is auto_next, Switch to small break', async () => {
        vi.useFakeTimers();

        settings.set_pomodoroBehaviour('auto_next' as timerBehaviour);
        expect(timer.get_seconds()).toBe(60 * 10);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 10);

        expect(session.get_currentTimer()).toBe(
            'small_break' as possible_timers,
        );
        expect(settings.get_currentUsedTimer('small_break')).toBe(300);
        expect(timer.get_seconds()).toBe(300);

        timer.toggleTimer();
    });

    it('If Break behaviour is stop, reset timer and stop', async () => {
        vi.useFakeTimers();

        session.smallBreak();
        settings.set_breakBehaviour('stop' as timerBehaviour);
        expect(timer.get_seconds()).toBe(60 * 5);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 4);
        expect(timer.get_seconds()).toBe(59);
        await vi.advanceTimersByTimeAsync(minute * 1);

        expect(session.get_currentTimer()).toBe(
            'small_break' as possible_timers,
        );
        expect(timer.get_seconds()).toBe(300);
    });
    it('If Break behaviour is keep_current, continue keep increasing the timer', async () => {
        vi.useFakeTimers();

        session.smallBreak();
        settings.set_breakBehaviour('keep_current' as timerBehaviour);
        expect(timer.get_seconds()).toBe(60 * 5);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 4);
        expect(timer.get_seconds()).toBe(59);
        await vi.advanceTimersByTimeAsync(minute * 2.5);

        expect(session.get_currentTimer()).toBe(
            'small_break' as possible_timers,
        );
        expect(timer.getFormattedTimer()).toBe('+01:31');

        timer.toggleTimer();
    });
    it('If Break behaviour is auto_next, Switch to pomodoro', async () => {
        vi.useFakeTimers();

        session.smallBreak();
        settings.set_breakBehaviour('auto_next' as timerBehaviour);
        expect(timer.get_seconds()).toBe(60 * 5);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 5);

        expect(session.get_currentTimer()).toBe('pomodoro' as possible_timers);
        expect(timer.getFormattedTimer()).toBe('10:00');
    });

    it('If reached goal sessions switch to long break', async () => {
        settings.set_numberOfSessions(2);

        vi.useFakeTimers();

        settings.set_breakBehaviour('stop');
        settings.set_pomodoroBehaviour('stop');

        expect(timer.get_seconds()).toBe(60 * 10);
        await vi.advanceTimersByTimeAsync(minute * 10);

        expect(timer.get_seconds()).toBe(60 * 5);
        await vi.advanceTimersByTimeAsync(minute * 5);

        expect(timer.get_seconds()).toBe(60 * 10);
        await vi.advanceTimersByTimeAsync(minute * 10);
        expect(timer.get_seconds()).toBe(60 * 5);
        await vi.advanceTimersByTimeAsync(minute * 5);
    });

    it('Get current behaviour');
});

describe('Check the timer formatter', () => {
    it('Format with 0 hours', () => {});
});
