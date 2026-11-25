type possibleThemes = "dark" | "light";
import { ref } from "vue";
import type { Ref } from "vue";

class Settings {
  theme: possibleThemes;
  defaultPomodoro: Ref<number | number>;
  constructor() {
    this.theme = "dark";
    this.defaultPomodoro= ref(25 * 60);
  }

  changeTheme(userTheme: possibleThemes) {
    this.theme = userTheme;
  }

  getDefaultPomodoro() {
    return this.defaultPomodoro.value;
  }

  setDefaultPomodoro(minutes: number) {
    this.defaultPomodoro.value = minutes * 60;
  }
}

const settings = Object.freeze(new Settings());

export { settings };
