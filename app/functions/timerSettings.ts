import type { timerBehaviour, possible_timers } from '../types/sessions';

class TimerSettings {
    #duration: number;
    #behaviour: timerBehaviour;
	#endOfTimerSound: string;
	#backgroundMusic: string;
    constructor(duration: number) {
        this.#duration = duration;
        this.#behaviour = 'stop' as timerBehaviour;
		this.#endOfTimerSound = 'bell'
		this.#backgroundMusic = ''
    }

    _set_duration(newDuration: number) {
        this.#duration = newDuration;
    }

    get_duration() {
        return this.#duration;
    }

    _set_behaviour(newBehaviour: timerBehaviour) {
        this.#behaviour = newBehaviour;
    }

    get_behaviour() {
        return this.#behaviour;
    }

	// each timer can have it's own sound when it finishes
	_set_endOfTimerSound(newSound: string) {
		this.#endOfTimerSound = newSound
	}
	get_endOfTimerSound() {
		return this.#endOfTimerSound
	}

	// each timer can have it's own music, and it CAN change whenever we 
	// switch timer
	_set_backgroundMusic(newMusic: string) {
		this.#backgroundMusic = newMusic
	}
	get_backgroundMusic() {
		return this.#backgroundMusic
	}
}

const arrayOfAllTimers = <
    T extends { name: possible_timers; duration: number }[],
>(
    array: T &
        ([{ name: possible_timers; duration: number }] extends [T[number]]
            ? unknown
            : 'Invalid'),
) => array;

const minute = 60

const timers = arrayOfAllTimers([
    { name: 'pomodoro', duration: minute * 25 },
    { name: 'small_break', duration: minute * 10 },
    { name: 'long_break', duration: minute * 15 },
]);

const timerSettings = {} as { [k in possible_timers]: TimerSettings };
for (let i = 0; i < timers.length; i++) {
    const timer = timers[i];
    timerSettings[timer!.name] = new TimerSettings(timer!.duration);
}


export { timerSettings };
