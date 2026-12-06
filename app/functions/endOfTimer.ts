import type { timerBehaviour } from '~/types/sessions';
import { session } from './sessions';
import { timer } from './timer';
import { timerSettings } from './timerSettings';

export function endOfTimer() {
	const bell = new Audio("/endOfTimerSounds/bell.ogg")
    const currentBehaviourForTimer: timerBehaviour =
        timerSettings[session.get_currentTimer()].get_behaviour();

	bell.play()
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
