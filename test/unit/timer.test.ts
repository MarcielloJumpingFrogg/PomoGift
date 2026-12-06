import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { timer } from '../../app/functions/timer';
import type { possible_timers } from '../../app/types/sessions';
import { settings } from '../../app/functions/settings';
import { session } from '../../app/functions/sessions';
import { timerSettings } from '../../app/functions/timerSettings';
import {
    updateBehaviour,
    updateDuration,
} from '../../app/functions/updateTimerSettings';

const second = 1000;
const minute = second * 60;

const mockedVariables = vi.hoisted(() => ({
    numberOfSessions: 4,
    pomodoroDuration: 60 * 10,
    smallBreakDuration: 60 * 5,
    longBreakDuration: 60 * 8,
    fakeTimerPomodoro: 1000 * 60 * 10,
    fakeTimerSmallBreak: 1000 * 60 * 5,
    fakeTimerLongBreak: 1000 * 60 * 8,
}));

vi.mock('../../app/functions/settings', () => {
    return {
        settings: {
            set_numberOfSessions: vi.fn((numberOfSessions: number) => {
                mockedVariables.numberOfSessions = numberOfSessions;
            }),
            get_numberOfSessions: vi.fn(() => {
                return mockedVariables.numberOfSessions;
            }),
        },
    };
});

describe('Check Cycle behaviour', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        updateDuration('pomodoro', 10);
        updateDuration('small_break', 5);
        updateDuration('long_break', 8);
    });
    afterEach(() => {
        vi.resetAllMocks();
        session.pomodoro();
        timer.resetTimer();
        session.reset_currentDoneSessions();
    });
    it('If Pomodoro behaviour is stop, go to the next timer and then stop', async () => {
        vi.useFakeTimers();

        updateBehaviour('pomodoro', 'stop');
        timer.updateInitialTimer();
        expect(timer.get_seconds()).toBe(mockedVariables.pomodoroDuration);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 9);

        // -1 seconds from what it should be, because the moment the timer is started
        // it subtracts one, so 9 minutes are signed as 9 minutes and 1 second
        expect(timer.get_seconds()).toBe(59);

        // The last tick still takes one second even if it is at 0
        await vi.advanceTimersByTimeAsync(second * 60);

        expect(session.get_currentTimer()).toBe('small_break');

        expect(timer.get_seconds()).toBe(mockedVariables.smallBreakDuration);
    });
    it('If Pomodoro behaviour is keep_current, Keep increasing the timer', async () => {
        vi.useFakeTimers();

        expect(session.get_currentTimer()).toBe('pomodoro');
        updateBehaviour('pomodoro', 'keep_current');
        expect(timer.get_seconds()).toBe(mockedVariables.pomodoroDuration);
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

        updateBehaviour('pomodoro', 'auto_next');
        expect(timer.get_seconds()).toBe(mockedVariables.pomodoroDuration);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 10);

        expect(session.get_currentTimer()).toBe(
            'small_break' as possible_timers,
        );

        expect(
            timerSettings[
                session.get_currentTimer() as possible_timers
            ].get_duration(),
        ).toBe(mockedVariables.smallBreakDuration);
        // 59 because it starts immediately
        expect(timer.getFormattedTimer()).toBe('04:59');
    });

    it('If Break behaviour is stop, reset timer and stop', async () => {
        vi.useFakeTimers();

        session.smallBreak();
        updateBehaviour('small_break', 'stop');
        expect(timer.get_seconds()).toBe(mockedVariables.smallBreakDuration);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 4);
        expect(timer.get_seconds()).toBe(59);
        await vi.advanceTimersByTimeAsync(minute * 1);

        expect(session.get_currentTimer()).toBe('pomodoro' as possible_timers);
        expect(timer.get_seconds()).toBe(mockedVariables.pomodoroDuration);
    });
    it('If Break behaviour is keep_current, continue keep increasing the timer', async () => {
        vi.useFakeTimers();

        session.smallBreak();
        updateBehaviour('small_break', 'keep_current');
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
        updateBehaviour('small_break', 'auto_next');
        expect(timer.get_seconds()).toBe(60 * 5);
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(minute * 5);

        expect(session.get_currentTimer()).toBe('pomodoro' as possible_timers);
        // 59 because it is starting immediately, and removing a second
        expect(timer.getFormattedTimer()).toBe('09:59');
    });

    it('If reached goal sessions switch to long break', async () => {
        settings.set_numberOfSessions(4);

        vi.useFakeTimers();

        updateBehaviour('pomodoro', 'stop');
        updateBehaviour('small_break', 'stop');

        async function doPomodoro() {
            expect(session.get_currentTimer()).toBe('pomodoro');
            expect(timer.get_seconds()).toBe(mockedVariables.pomodoroDuration);
            timer.toggleTimer();
            await vi.advanceTimersByTimeAsync(
                mockedVariables.fakeTimerPomodoro,
            );
        }

        for (let i = 0; i < 3; i++) {
            await doPomodoro();

            expect(session.get_currentTimer()).toBe('small_break');
            expect(timer.get_seconds()).toBe(
                mockedVariables.smallBreakDuration,
            );
            timer.toggleTimer();
            await vi.advanceTimersByTimeAsync(
                mockedVariables.fakeTimerSmallBreak,
            );
        }

        await doPomodoro();

        expect(session.get_currentTimer()).toBe('long_break');
        expect(timer.get_seconds()).toBe(mockedVariables.longBreakDuration);
    });

    it('reach the long break with auto_next', async () => {
        vi.useFakeTimers();
        settings.set_numberOfSessions(4);

        updateBehaviour('pomodoro', 'auto_next');
        updateBehaviour('small_break', 'auto_next');

        expect(session.get_currentTimer()).toBe('pomodoro');
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(
            mockedVariables.fakeTimerPomodoro * 4 +
                mockedVariables.fakeTimerSmallBreak * 3,
        );

        expect(session.get_currentTimer()).toBe('long_break');
        expect(timer.getFormattedTimer()).toBe('07:59');
    });

    it('reach the pomodoro tiemr with auto_next after long_break: ', async () => {
        vi.useFakeTimers();
        settings.set_numberOfSessions(4);

        updateBehaviour('pomodoro', 'auto_next');
        updateBehaviour('small_break', 'auto_next');
        updateBehaviour('long_break', 'auto_next');

        expect(session.get_currentTimer()).toBe('pomodoro');
        timer.toggleTimer();

        await vi.advanceTimersByTimeAsync(mockedVariables.fakeTimerPomodoro);

        expect(session.get_currentTimer()).toBe('small_break');
        expect(timer.getFormattedTimer()).toBe('04:59');

        await vi.advanceTimersByTimeAsync(
            mockedVariables.fakeTimerPomodoro * 3 +
                mockedVariables.fakeTimerSmallBreak * 3,
        );

        expect(session.get_currentTimer()).toBe('long_break');
        expect(timer.getFormattedTimer()).toBe('07:59');

        await vi.advanceTimersByTimeAsync(mockedVariables.fakeTimerLongBreak);

        expect(session.get_currentTimer()).toBe('pomodoro');
        expect(timer.getFormattedTimer()).toBe('09:59');
    });

    it('Really long timer', async () => {
        updateDuration('pomodoro', 200);
        expect(session.get_currentTimer()).toBe('pomodoro');
        timer.updateInitialTimer();
        expect(
            timerSettings[
                session.get_currentTimer() as possible_timers
            ].get_duration(),
        ).toBe(200 * 60);

        expect(timer.get_seconds()).toBe(200 * 60);

        expect(timer.getFormattedTimer()).toBe('03:20:00');
    });
});

//     it('Format with 0 hours');
// });
