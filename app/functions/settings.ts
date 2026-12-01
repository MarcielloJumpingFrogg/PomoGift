type possibleThemes = 'dark' | 'light';
import { ref } from 'vue';
import type { Ref } from 'vue';
import type { timerBehaviour, possible_timers } from '~/types/sessions';

export class Settings {
  #theme: possibleThemes;
  #pomodoro: Ref<number | number>;
  #pomodoroBehaviour: Ref<timerBehaviour>;
  #breakBehaviour: Ref<timerBehaviour>;
  #Small_break: Ref<number>;
  #Long_break: Ref<number>;
  #numberOfSessions: Ref<number>;
  #currentActivity: Ref<possible_timers>;

  constructor() {
    this.#theme = 'dark';
    this.#pomodoro = ref(25 * 60);
    this.#Small_break = ref(5 * 60);
    this.#Long_break = ref(10 * 60);
    this.#numberOfSessions = ref(4);
    this.#pomodoroBehaviour = ref<timerBehaviour>('stop');
    this.#breakBehaviour = ref<timerBehaviour>('stop');
    this.#currentActivity = ref<possible_timers>('pomodoro');
  }

   set_theme(userTheme: possibleThemes) {
    this.#theme = userTheme;
  }

   get_theme() {
    return this.#theme;
  }

  set_defaultPomodoro(minutes: number) {
    this.#pomodoro.value = minutes * 60;
  }
  get_defaultPomodoro() {
    return this.#pomodoro.value;
  }

  set_smallBreak(minutes: number) {
    this.#Small_break.value = minutes * 60;
  }
  get_smallBreak() {
    return this.#Small_break.value;
  }

  set_longBreak(minutes: number) {
    this.#Long_break.value = minutes * 60;
  }
  get_longBreak() {
    return this.#Long_break.value;
  }

  set_pomodoroBehaviour(behaviour: timerBehaviour) {
    if (
      behaviour == 'stop' ||
      behaviour == 'auto_next' ||
      behaviour == 'keep_current'
    ) {
      this.#pomodoroBehaviour.value = behaviour;
    }
  }
  get_pomodoroBehaviour(): timerBehaviour {
    return this.#pomodoroBehaviour.value;
  }

  set_breakBehaviour(behaviour: timerBehaviour) {
    if (
      behaviour == 'stop' ||
      behaviour == 'auto_next' ||
      behaviour == 'keep_current'
    ) {
      this.#breakBehaviour.value = behaviour;
    }
  }
  get_breakBehaviour(): timerBehaviour {
    return this.#breakBehaviour.value;
  }

  get_currentUsedTimer(): number {
    switch (this.#currentActivity.value) {
      case 'pomodoro':
        return this.#pomodoro.value;
      case 'small_break':
        return this.#Small_break.value;
      case 'long_break':
        return this.#Long_break.value;
      default:
        const unhandledCase: never = this.#currentActivity.value;
        console.error('Unhandled case: ', unhandledCase);
        return 0;
    }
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

  get_currentActivity() {
    return this.#currentActivity.value;
  }
}

const settings = Object.freeze(new Settings());

export { settings };
