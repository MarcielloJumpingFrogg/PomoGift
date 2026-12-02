import type { timerBehaviour, possible_timers } from '~/types/sessions';
import { settings } from './settings';
import { timer } from './timer';

class Sessions {
    #goalNumberSessions: number;
    #sessionsDone: Ref<number>;
    #pomodoroBehaviour: timerBehaviour;
    #breakBehaviour: timerBehaviour;
    #currentTimer: Ref<possible_timers>;

    constructor() {
        this.#goalNumberSessions = settings.get_numberOfSessions();
        this.#sessionsDone = ref<number>(0);

        this.#currentTimer = ref<possible_timers>('pomodoro');

        this.#pomodoroBehaviour = settings.get_pomodoroBehaviour();
        this.#breakBehaviour = settings.get_breakBehaviour();
    }

    set_pomodoroBehaviour(value: timerBehaviour) {
        this.#pomodoroBehaviour = value;
    }
    get_pomodoroBehaviour(): timerBehaviour {
        return this.#pomodoroBehaviour;
    }

    set_breakBehaviour(value: timerBehaviour) {
        this.#breakBehaviour = value;
    }
    get_breakBehaviour(): timerBehaviour {
        return this.#breakBehaviour;
    }

    longBreak() {
        this.#currentTimer.value = 'long_break';
		this.setTimer()
        return this.#currentTimer.value;
    }
    smallBreak() {
        this.#currentTimer.value = 'small_break';
		this.setTimer()
        return this.#currentTimer.value;
    }
    pomodoro() {
        this.#currentTimer.value = 'pomodoro';
		this.setTimer()
        return this.#currentTimer.value;
    }

	setTimer() {
		timer.set_currentTimer(this.#currentTimer.value)
	}

    get_currentTimer(): possible_timers {
        return this.#currentTimer.value;
    }

    get_currentTimerBehaviour() {
        let target: timerBehaviour = 'stop';
        if (this.#currentTimer.value == 'pomodoro') {
            target = this.#pomodoroBehaviour;
        } else {
            target = this.#breakBehaviour;
        }
        return target;
    }

    increaseDoneSessions() {
        this.#sessionsDone.value++;
    }

    nextBreak() {
        if (this.#goalNumberSessions <= this.#sessionsDone.value) {
            this.longBreak();
        }
        this.smallBreak();
    }

    nextSession() {
        switch (this.#currentTimer.value) {
            case 'pomodoro':
                this.increaseDoneSessions();
				this.nextBreak();
				break;
            case 'small_break':
            case 'long_break':
                return this.pomodoro();
            default:
                const _unhandled: never = this.#currentTimer.value;
                throw new Error('_Unhandled case in nextSession', _unhandled);
        }
    }
}

export const session = Object.freeze(new Sessions());
