import { session } from './sessions';
import type { possible_timers, timerBehaviour } from '~/types/sessions.d.ts';
import { settings } from './settings';
import { timer } from './timer';

export function changeTimerBehaviour(
    target: possible_timers,
    newBehaviour: timerBehaviour,
) {
    switch (target) {
        case 'pomodoro':
			settings.set_pomodoroBehaviour(newBehaviour)
            break;
        case 'small_break':
        case 'long_break':
			settings.set_breakBehaviour(newBehaviour)
            break;
        default:
            const _unhandled: never = target;
            throw new Error('Unhandled  case inside the changeTimerBehaviour', _unhandled);
    }

	timer.updateCurrentBehaviourForTimer()


}

export function changeCurrentTimerBehaviour(newBehaviour: timerBehaviour) {
    const currentTimer = session.get_currentTimer();
    changeTimerBehaviour(currentTimer, newBehaviour);
}
