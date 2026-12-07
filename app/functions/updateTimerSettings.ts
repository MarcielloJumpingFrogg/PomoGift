import type { possible_timers, timerBehaviour } from '../types/sessions';
import { timerSettings } from './timerSettings';
import { timer } from './timer';

export function updateDuration(
    targetTimer: possible_timers,
    newDurationInMinutes: number,
) {
    const newDuration = newDurationInMinutes * 60;
    timerSettings[targetTimer]._set_duration(newDuration);
    timer.updateInitialTimer();
}

export function updateBehaviour(
    targetTimer: possible_timers,
    newBehaviour: timerBehaviour,
) {
    timerSettings[targetTimer]._set_behaviour(newBehaviour);
    timer.updateBehaviour();
}

export function all_updateBehaviour(newBehaviour: timerBehaviour) {
    for (const [key, _] of Object.entries(timerSettings)) {
        timerSettings[<possible_timers>key]._set_behaviour(newBehaviour);
    }

    timer.updateInitialTimer();
}
