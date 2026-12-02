import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { timer } from '../../app/functions/timer';
import type { timerBehaviour } from '../../app/types/sessions';
import { settings } from '../../app/functions/settings';
import { session } from '../../app/functions/sessions';

const second = 1000;
const minute = second * 60;

// let behaviour = vi.hoisted(() => {
//     const behaviour = new (class {
//         behaviour: timerBehaviour;
//         constructor() {
//             this.behaviour = 'stop';
//         }
//
//         changeBehaviour(newBehaviour: timerBehaviour) {
// 			console.log('changed behaviour: ', newBehaviour)
//             this.behaviour = newBehaviour;
//         }
//     })();
//     return behaviour;
// });

const behaviour = vi.hoisted(() => ({
    current: 'stop' as timerBehaviour,
}));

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
                return behaviour.current;
            }),
            get_breakBehaviour: vi.fn(() => {
                return 'stop';
            }),
            set_pomodoroBehaviour: vi.fn((newBehaviour: timerBehaviour) => {
                behaviour.current = newBehaviour;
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
        // settings.set_pomodoroBehaviour('keep_current');

        settings.set_pomodoroBehaviour('keep_current');
        expect(timer.get_seconds()).toBe(60 * 10);
		timer.toggleTimer()

        await vi.advanceTimersByTimeAsync(minute * 9);

        expect(timer.getFormattedTimer()).toBe('00:59');

        await vi.advanceTimersByTimeAsync(100000);
		// BUG: some weird shit, settings does change, however, the timer doesnt
		// i suppose it's because i never told it to actually update when 
		// the settings change
		// nvm, even worse, the timer does not change based on the 
		// settings, but on the session
		console.log('stop:?',timer.get_currentBehaviourForTimer())
		console.log('sess: ', session.get_currentTimerBehaviour())
		console.log('sesstimer: ', session.get_currentTimer())


        timer.toggleTimer();

        // -1 seconds from what it should be, because the moment the timer is started
        // it subtracts one, so 9 minutes are signed as 9 minutes and 1 second

        // The last tick still takes one second even if it is at 0

        expect(timer.getFormattedTimer()).toBe(10);
    });
    it('If Pomodoro behaviour is auto_next, Switch to small break');

    it('If Break behaviour is stop, reset timer and stop');
    it('If Break behaviour is continue, continue keep increasing the timer');
    it('If Break behaviour is auto_next, Switch to small break');

    it('If 4 sessions done > switch to long break');

    it('Get current behaviour');
});

describe('Check the timer formatter', () => {
    it('Format with 0 hours', () => {});
});
