type possibleThemes = "dark" | "light";
import { ref } from "vue";
import type { Ref } from "vue";

type pomodoroBehaviour = "stop" | "auto_break" | "keep_focus";
type breakBehaviour = "stop" | "auto_focus" | "keep_break";

export class Settings {
  theme: possibleThemes;
  pomodoro: Ref<number | number>;
  pomodoroBehaviour: Ref<pomodoroBehaviour>;
  breakBehaviour: Ref<breakBehaviour>;
  Small_break: Ref<number>;
  Long_break: Ref<number>;
  num_cycles: Ref<number>;
  currentActivity: Ref<"pomodoro" | "small_break" | "long_break">;

  constructor() {
    this.theme = "dark";
    this.pomodoro = ref(25 * 60);
    this.Small_break = ref(5 * 60);
    this.Long_break = ref(10 * 60);
    this.num_cycles = ref(4);
    this.pomodoroBehaviour = ref("stop");
    this.breakBehaviour = ref("stop");
    this.currentActivity = ref("pomodoro");
  }

  changeTheme(userTheme: possibleThemes) {
    this.theme = userTheme;
  }

  getDefaultPomodoro() {
    return this.pomodoro.value;
  }

  setDefaultPomodoro(minutes: number) {
    this.pomodoro.value = minutes * 60;
  }

  getPomodoroBehaviour() {
    return this.pomodoroBehaviour.value;
  }

  setSmallBreak(minutes: number) {
    this.Small_break.value = minutes * 60;
  }

  getSmallBreak() {
    return this.Small_break.value;
  }

  setLongBreak(minutes: number) {
    this.Long_break.value = minutes * 60;
  }

  getLongBreak() {
    return this.Long_break.value;
  }

  setPomodoroBehaviour(behaviour: pomodoroBehaviour) {
    if (behaviour == "stop" || behaviour == "auto_break" || behaviour == "keep_focus") {
      this.pomodoroBehaviour.value = behaviour;
    }
  }

  getBreakBehaviour() {
    return this.pomodoroBehaviour.value;
  }

  setBreakBehaviour(behaviour: breakBehaviour) {
    if (behaviour == "stop" || behaviour == "auto_focus" || behaviour == "keep_break") {
      this.breakBehaviour.value = behaviour;
    }
  }

  getCurrentUsedTimer(): number {
    switch (this.currentActivity.value) {
      case "pomodoro":
        return this.pomodoro.value;
      case "small_break":
        return this.Small_break.value;
      case "long_break":
        return this.Long_break.value;
      default:
        const unhandledCase: never = this.currentActivity.value;
        console.error("Unhandled case: ", unhandledCase);
        return 0;
    }
  }

  getNumberCycles() {
    return this.num_cycles.value;
  }

  setNumberCycles(cycles: number) {
    if (cycles > 0) {
      this.num_cycles.value = cycles;
    }
  }

	getCurrentActivity() {
		return this.currentActivity.value
	}
}

const settings = Object.freeze(new Settings());

export { settings };
