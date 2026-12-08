import type { timerBehaviour } from '~/types/sessions';
import { session } from './sessions';
import { timer } from './timer';
import { timerSettings } from './timerSettings';
import { notifyEnd } from './notifyEnd';

export function endOfTimer() {
	notifyEnd()

    const currentBehaviourForTimer: timerBehaviour =
        timerSettings[session.get_currentTimer()].get_behaviour();

    if (session.get_currentTimer() == 'pomodoro') {
        session.increaseDoneSessions();
    }
    if (
        currentBehaviourForTimer == 'stop' ||
        currentBehaviourForTimer == 'keep_current'
    ) {
        session.nextSession();
        timer.updateInitialTimer();
    } else if (currentBehaviourForTimer == 'auto_next') {
        session.nextSession();
        timer.toggleTimer();
    }
}
