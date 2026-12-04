import type { timerBehaviour } from '~/types/sessions';
import { session } from './sessions';
import { timer } from './timer';

export function endOfTimer(currentBehaviourForTimer: timerBehaviour) {
	if(session.get_currentTimer() == 'pomodoro') {
		session.increaseDoneSessions()
	}
    if (
        currentBehaviourForTimer == 'stop' ||
        currentBehaviourForTimer == 'keep_current'
    ) {
        session.nextSession();
        timer.resetTimer();
    } else if (currentBehaviourForTimer == 'auto_next') {
        session.nextSession();
        timer.toggleTimer();
    }
}
