type possibleThemes = "dark" | "light";
import { ref } from "vue";
import type { Ref } from "vue";

class Settings {
  theme: possibleThemes;
  defaultPomodoroMinutes: Ref<number | number>;
  constructor() {
    this.theme = "dark";
    this.defaultPomodoroMinutes = ref(25);
  }

  changeTheme(userTheme: possibleThemes) {
    this.theme = userTheme;
  }

  getDefaultPomodoroMinutes() {
    return this.defaultPomodoroMinutes.value;
  }

  setDefaultPomodoroMinutes(minutes: number) {
    this.defaultPomodoroMinutes.value = minutes;
  }
}

const settings = Object.freeze(new Settings());

export { settings };
