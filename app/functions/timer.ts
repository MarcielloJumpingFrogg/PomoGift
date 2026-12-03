import { settings } from './settings';
import { endOfTimer } from './endOfTimer';
import { session } from './sessions';
import type { possible_timers, timerBehaviour } from '~/types/sessions';
import { getCurrentTimerBehaviour } from './getCurrentTimerBehaviour';

class Timer {
    #seconds: globalThis.Ref<number>;
    #flagger: globalThis.Ref<number>;
    #paused: globalThis.Ref<boolean>;
    #currentTimer: possible_timers;
    #currentBehaviourForTimer: timerBehaviour;
    #initialTimer: Ref<number>;

    constructor() {
        this.#currentTimer = session.get_currentTimer();
        this.#currentBehaviourForTimer = getCurrentTimerBehaviour()
        this.#initialTimer = ref<number>(
            settings.get_currentUsedTimer(this.#currentTimer),
        );

        this.#seconds = ref<number>(this.#initialTimer.value);
        this.#flagger = ref<number>(0);
        this.#paused = ref<boolean>(true);
    }

	updateCurrentBehaviourForTimer() {
		this.#currentBehaviourForTimer = getCurrentTimerBehaviour()
	}

    get_seconds() {
        return this.#seconds.value;
    }

    toggleTimer() {
		this.updateCurrentBehaviourForTimer()
        if (this.#paused.value) {
            this.#paused.value = false;
            this.startTimer();
        } else {
            this.#paused.value = true;
        }
    }

    resetTimer() {
        this.#seconds.value = settings.get_currentUsedTimer(this.#currentTimer);
        this.#paused.value = true;
    }

    private checkTimer() {
        if (
            this.#seconds.value > 0 ||
            this.#currentBehaviourForTimer === 'keep_current'
        ) {
            return true;
        }
        return false;
    }

    private async startTimer() {
        this.#flagger.value += 1;
        let flag = this.#flagger.value;
        while (
            this.checkTimer() &&
            !this.#paused.value &&
            this.#flagger.value == flag
        ) {
            await new Promise((r) => {
                this.#seconds.value -= 1;
                setTimeout(r, 1000);
            });
        }
		this.updateCurrentBehaviourForTimer()
        if (this.#seconds.value == 0) {
            endOfTimer(this.#currentBehaviourForTimer);
        }
    }

	get_currentBehaviourForTimer() {
		return this.#currentBehaviourForTimer
	}

    set_currentTimer(timer: possible_timers) {
        this.#currentTimer = timer;
        this.resetTimer();
    }

    get_remainingHours(): string {
        const hours: number = Math.floor(Math.abs(this.#seconds.value) / 3600);
        if (hours > 0) {
            const formattedHour = `${String(hours).padStart(2, '0')}:`;
            return formattedHour;
        }
        return '';
    }
    get_remainingMinutes(): string {
        const remainderOfHours = Math.floor(this.#seconds.value % 3600);
        const minutes: number = Math.floor(Math.abs(remainderOfHours) / 60);
        if (minutes > 0) {
            return `${String(minutes).padStart(2, '0')}:`;
        }
        return '00:';
    }

    get_remainingSeconds(): string {
        const seconds = this.#seconds.value % 60;
        return `${String(Math.abs(seconds)).padStart(2, '0')}`;
    }

    getFormattedTimer() {
        const formattedTimer = `${this.get_remainingHours()}${this.get_remainingMinutes()}${this.get_remainingSeconds()}`;
        if (this.#seconds.value < 0) {
            return `+${formattedTimer}`;
        }
        return formattedTimer;
    }

    isPaused() {
        return this.#paused.value;
    }
}

export const timer = Object.freeze(new Timer());
