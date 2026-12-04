import type { timerBehaviour } from '~/types/sessions';
import { session } from './sessions';
import { timer } from './timer';

export function endOfTimer(currentBehaviourForTimer: timerBehaviour) {
	if(currentBehaviourForTimer == 'stop' || currentBehaviourForTimer == 'keep_current') {
		session.increaseDoneSessions()
		session.nextSession()
		timer.resetTimer()
	} else if(currentBehaviourForTimer == 'auto_next') {
		session.increaseDoneSessions()
		session.nextSession()
		timer.toggleTimer()
	}
	
}
