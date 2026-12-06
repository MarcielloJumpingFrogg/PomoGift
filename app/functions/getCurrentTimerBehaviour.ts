import { session } from './sessions';
import type { timerBehaviour } from '../types/sessions';
import { timerSettings } from './timerSettings';

export function getCurrentTimerBehaviour(): timerBehaviour {
    return timerSettings[session.get_currentTimer()].get_behaviour();
}
