import type { possible_timers } from '~/types/sessions';
import { settings } from './settings';
import { timer } from './timer';

class Sessions {
    #sessionsDone: Ref<number>;
    #currentTimer: Ref<possible_timers>;

    constructor() {
        this.#sessionsDone = ref<number>(0);

        this.#currentTimer = ref<possible_timers>('pomodoro');
    }

    longBreak(): possible_timers {
        this.#currentTimer.value = 'long_break';
        this.setTimer();
        return this.#currentTimer.value;
    }
    smallBreak(): possible_timers {
        this.#currentTimer.value = 'small_break';
        this.setTimer();
        return this.#currentTimer.value;
    }
    pomodoro(): possible_timers {
        this.#currentTimer.value = 'pomodoro';
        this.setTimer();
        return this.#currentTimer.value;
    }

    setTimer(): void {
        timer.set_currentTimer(this.#currentTimer.value);
    }

    get_currentTimer(): possible_timers {
        return this.#currentTimer.value;
    }

    increaseDoneSessions(): void {
        this.#sessionsDone.value++;
    }

    nextBreak(): void {
        //TODO: need to make it repeat for bigger numbers
		const _setNumSess = settings.get_numberOfSessions()
		const _sessDone = this.#sessionsDone.value
        if (settings.get_numberOfSessions() <= this.#sessionsDone.value) {
            this.longBreak();
			return
        }
        this.smallBreak();
		return

    }

    get_currentDoneSessions(): number {
        return this.#sessionsDone.value;
    }

	reset_currentDoneSessions(): void {
		this.#sessionsDone.value = 0
	}


    nextSession(): void {
        switch (this.#currentTimer.value) {
            case 'pomodoro':
                this.nextBreak();
                break;
            case 'small_break':
            case 'long_break':
                this.pomodoro();
                break;
            default:
                const _unhandled: never = this.#currentTimer.value;
                throw new Error('_Unhandled case in nextSession', _unhandled);
        }
    }
}

export const session = Object.freeze(new Sessions());
