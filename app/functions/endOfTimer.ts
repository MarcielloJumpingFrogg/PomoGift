import type { timerBehaviour } from '~/types/sessions';
import { session } from './sessions';

export function endOfTimer() {
  const currentBehaviour: timerBehaviour = session.get_currentTimerBehaviour();

  if (currentBehaviour == 'stop') {
    session.nextSession();
  } else if (currentBehaviour == 'keep_current') {
		console.log('keep_current')
  } else if( currentBehaviour == 'auto_next') {
		console.log('auto_next')
	}
}
