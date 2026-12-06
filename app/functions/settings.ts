type possibleThemes = 'dark' | 'light';
import { ref } from 'vue';
import { timerSettings } from './timerSettings';
import type { Ref } from 'vue';
import type { possible_timers } from '~/types/sessions';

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

export const settings = Object.freeze(new Settings());
