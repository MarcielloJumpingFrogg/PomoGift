import type { possible_timers } from '~/types/sessions';
import { settings } from './settings';
import { timer } from './timer';

class Sessions {
    #goalNumberSessions: number;
    #sessionsDone: Ref<number>;
    #currentTimer: Ref<possible_timers>;

    constructor() {
        this.#goalNumberSessions = settings.get_numberOfSessions();
        this.#sessionsDone = ref<number>(0);

        this.#currentTimer = ref<possible_timers>('pomodoro');
    }

    longBreak() {
        this.#currentTimer.value = 'long_break';
        this.setTimer();
        return this.#currentTimer.value;
    }
    smallBreak() {
        this.#currentTimer.value = 'small_break';
        this.setTimer();
        return this.#currentTimer.value;
    }
    pomodoro() {
        this.#currentTimer.value = 'pomodoro';
        this.setTimer();
        return this.#currentTimer.value;
    }

    setTimer() {
        timer.set_currentTimer(this.#currentTimer.value);
    }

    get_currentTimer(): possible_timers {
        return this.#currentTimer.value;
    }

    increaseDoneSessions() {
        this.#sessionsDone.value++;
    }

    nextBreak() {
		//TODO: need to make it repeat for bigger numbers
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
