type possibleThemes = 'dark' | 'light';
import { ref } from 'vue';
import { timerSettings } from './timerSettings';
import type { Ref } from 'vue';
import type { timerBehaviour, possible_timers } from '~/types/sessions';
import { updateBehaviour, updateDuration } from './updateTimerSettings';

export class Settings {
    #theme: possibleThemes;
    #numberOfSessions: Ref<number>;
    #timers: typeof timerSettings;

    constructor() {
        this.#theme = 'dark';
        this.#numberOfSessions = ref(4);
        this.#timers = timerSettings;
    }

    set_theme(userTheme: possibleThemes) {
        this.#theme = userTheme;
    }

    get_theme() {
        return this.#theme;
    }

    get_fromTimers(timer: possible_timers): number {
        return this.#timers[timer].get_duration();
    }

    set_durationFromTimers(
        timer: possible_timers,
        durationInMinutes: number,
    ): void {
        updateDuration(timer, durationInMinutes);
    }

    set_defaultPomodoro(minutes: number) {
        this.set_durationFromTimers('pomodoro', minutes);
    }
    get_defaultPomodoro() {
        return this.get_fromTimers('pomodoro');
    }

    set_smallBreak(minutes: number) {
        this.set_durationFromTimers('small_break', minutes);
    }
    get_smallBreak() {
        return this.get_fromTimers('small_break');
    }

    set_longBreak(minutes: number) {
        this.set_durationFromTimers('long_break', minutes);
    }
    get_longBreak() {
        return this.get_fromTimers('long_break');
    }

    set_behaviourFromTimers(timer: possible_timers, behaviour: timerBehaviour) {
        if (
            behaviour == 'stop' ||
            behaviour == 'auto_next' ||
            behaviour == 'keep_current'
        ) {
            updateBehaviour(timer, behaviour);
        }
    }

    get_behaviourFromTimers(timer: possible_timers): timerBehaviour {
        return this.#timers[timer].get_behaviour();
    }

    set_pomodoroBehaviour(behaviour: timerBehaviour) {
        this.set_behaviourFromTimers('pomodoro', behaviour);
    }
    get_pomodoroBehaviour(): timerBehaviour {
        return this.get_behaviourFromTimers('pomodoro');
    }

    set_breakBehaviour(behaviour: timerBehaviour) {
        this.set_behaviourFromTimers('small_break', behaviour);
        this.set_behaviourFromTimers('long_break', behaviour);
    }
    get_breakBehaviour(): timerBehaviour {
        return this.get_behaviourFromTimers('small_break');
    }

    get_currentUsedTimer(timer: possible_timers): number {
        return this.#timers[timer].get_duration();
    }

    get_numberOfSessions() {
        return this.#numberOfSessions.value;
    }

    set_numberOfSessions(sessions: number) {
        if (sessions > 0) {
            this.#numberOfSessions.value = sessions;
        } else {
            throw new Error('number of sessions < 0');
        }
    }
}

const settings = Object.freeze(new Settings());

export { settings };
