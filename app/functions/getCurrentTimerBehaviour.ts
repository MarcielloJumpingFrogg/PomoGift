import { settings } from './settings';
import { session } from './sessions';
import type { possible_timers, timerBehaviour } from '../types/sessions';

export function getCurrentTimerBehaviour(): timerBehaviour {
    const currentTimer: possible_timers = session.get_currentTimer();
    switch (currentTimer) {
        case 'pomodoro':
            return settings.get_pomodoroBehaviour();
        case 'small_break':
        case 'long_break':
            return settings.get_breakBehaviour();
        default:
            const _unhandled: never = currentTimer;
            throw new Error(
                'Unhandled Case; in getCurrentTimerBehaviour() ',
                _unhandled,
            );
    }
}
