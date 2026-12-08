import { timerSettings } from "./timerSettings";
import { session } from "./sessions";

export function notifyEnd() {
    const endSound: string =
        timerSettings[session.get_currentTimer()].get_endOfTimerSound();
    const file = `/endOfTimerSounds/${endSound}.mp3`;
    const sound = new Audio(file);
    sound.play();
}
