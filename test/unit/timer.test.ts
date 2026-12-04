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
    pomodoroDuration: 60 * 10,
    smallBreakDuration: 60 * 5,
    longBreakDuration: 60 * 8,
}));

vi.mock('../../app/functions/settings', () => {
    return {
        settings: {
            get_currentUsedTimer: vi.fn((currentActivity: possible_timers) => {
                if (currentActivity == 'pomodoro') {
                    return behaviour.pomodoroDuration;
                }
                if (currentActivity == 'small_break') {
                    return behaviour.smallBreakDuration;
                }
                if (currentActivity == 'long_break') {
                    return behaviour.longBreakDuration;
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
        session.pomodoro();
        timer.resetTimer();
    });
    it('If Pomodoro behaviour is stop, go to the next timer and then stop', async () => {
        vi.useFakeTimers();

        expect(timer.get_seconds()).toBe(behaviour.pomodoroDuration);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 9);

        // -1 seconds from what it should be, because the moment the timer is started
        // it subtracts one, so 9 minutes are signed as 9 minutes and 1 second
        expect(timer.get_seconds()).toBe(59);

        // The last tick still takes one second even if it is at 0
        await vi.advanceTimersByTimeAsync(second * 60);

        expect(session.get_currentTimer()).toBe('small_break');

        expect(timer.get_seconds()).toBe(behaviour.smallBreakDuration);
    });
    it('If Pomodoro behaviour is continue, Keep increasing the timer', async () => {
        vi.useFakeTimers();

        expect(session.get_currentTimer()).toBe('pomodoro');
        settings.set_pomodoroBehaviour('keep_current');
        expect(timer.get_seconds()).toBe(behaviour.pomodoroDuration);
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
        expect(timer.get_seconds()).toBe(behaviour.pomodoroDuration);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 10);

        expect(session.get_currentTimer()).toBe(
            'small_break' as possible_timers,
        );
        expect(settings.get_currentUsedTimer('small_break')).toBe(
            behaviour.smallBreakDuration,
        );
        // 59 because it starts immediately
        expect(timer.getFormattedTimer()).toBe('04:59');
    });

    it('If Break behaviour is stop, reset timer and stop', async () => {
        vi.useFakeTimers();

        session.smallBreak();
        settings.set_breakBehaviour('stop' as timerBehaviour);
        expect(timer.get_seconds()).toBe(behaviour.smallBreakDuration);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 4);
        expect(timer.get_seconds()).toBe(59);
        await vi.advanceTimersByTimeAsync(minute * 1);

        expect(session.get_currentTimer()).toBe('pomodoro' as possible_timers);
        expect(timer.get_seconds()).toBe(behaviour.pomodoroDuration);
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
        // 59 because it is starting immediately, and removing a second
        expect(timer.getFormattedTimer()).toBe('09:59');
    });

    it('If reached goal sessions switch to long break', async () => {
        settings.set_numberOfSessions(2);

		session.reset_currentDoneSessions()

        vi.useFakeTimers();


		console.log('sessions get_sessionsDone: ', session.get_currentDoneSessions())
        settings.set_breakBehaviour('stop');
        settings.set_pomodoroBehaviour('stop');

        expect(session.get_currentTimer()).toBe('pomodoro');
        expect(timer.get_seconds()).toBe(behaviour.pomodoroDuration);
        timer.toggleTimer();
        await vi.advanceTimersByTimeAsync(minute * 10);

		console.log('sessions get_sessionsDone: ', session.get_currentDoneSessions())
        expect(session.get_currentTimer()).toBe('small_break');
        expect(timer.get_seconds()).toBe(behaviour.smallBreakDuration);
        timer.toggleTimer();
        await vi.advanceTimersByTimeAsync(minute * 5);

        expect(session.get_currentTimer()).toBe('pomodoro');
        expect(timer.get_seconds()).toBe(behaviour.pomodoroDuration);
        timer.toggleTimer();
        await vi.advanceTimersByTimeAsync(minute * 10);

        expect(session.get_currentTimer()).toBe('long_break');
        expect(timer.get_seconds()).toBe(behaviour.longBreakDuration);

    });

    it('Get current behaviour');
});

describe('Check the timer formatter', () => {
    it('Format with 0 hours' );
});
