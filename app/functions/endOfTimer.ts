import type { timerBehaviour } from '~/types/sessions';
import { session } from './sessions';
import { timer } from './timer';

export function endOfTimer(currentBehaviourForTimer: timerBehaviour) {
	if(currentBehaviourForTimer == 'stop') {
		session.increaseDoneSessions()
		timer.resetTimer()
	} else if(currentBehaviourForTimer == 'auto_next') {
		session.nextSession()
	}
	console.log('wtf')
	
}
