import { settings } from "~/functions/settings";

class Timer {
  seconds: globalThis.Ref<number | number>;
  flagger: globalThis.Ref<number | number>;

  paused: globalThis.Ref<boolean | boolean>;
  startingValue: globalThis.Ref<number | number>;

  constructor() {
    this.seconds = ref<number | number>(settings.getDefaultPomodoro());
    this.flagger = ref<number | number>(0);
    this.paused = ref<boolean | boolean>(true);
    this.startingValue = ref<number | number>(settings.getDefaultPomodoro());
  }

  toggleTimer() {
    if (this.seconds.value == 0) {
      this.paused.value = true;
      this.resetTimer();
    }
    if (this.paused.value) {
      this.paused.value = false;
      this.timer();
    } else {
      this.paused.value = true;
    }
  }

  resetTimer() {
    this.paused.value = true;
    this.seconds.value = settings.getDefaultPomodoro();
    this.toggleTimer();
  }

  checkTimer() {
    if (this.seconds.value > 0) {
      return true;
    }
    return false;
  }

  async timer() {
    this.flagger.value += 1;
    let flag = this.flagger.value;
    while (this.checkTimer() && !this.paused.value && this.flagger.value == flag) {
      await new Promise(async (r) => {
        this.seconds.value -= 1;
        setTimeout(r, 1000);
      });
    }
    if (this.seconds.value == 0) {
      this.paused.value = true;
    }
  }

  getHours(): string {
    const hours: number = Math.floor(this.seconds.value / 3600);
    if (hours > 0) {
      const formattedHour = `${String(hours).padStart(2, "0")}:`;
      return formattedHour;
    } else {
      return "";
    }
  }
  getMinutes(): string {
    const remainderOfHours = Math.floor(this.seconds.value % 3600);
    const minutes: number = Math.floor(remainderOfHours / 60);
    if (minutes > 0) {
      return `${String(minutes).padStart(2, "0")}:`;
    } else {
      return "00:";
    }
  }

  getRemainingSeconds(): string {
    const seconds = this.seconds.value % 60;
    if (seconds > 0) {
      return `${String(seconds).padStart(2, "0")}`;
    } else {
      return "00";
    }
  }

  getTimer() {
    const formattedTimer = `${this.getHours()}${this.getMinutes()}${this.getRemainingSeconds()}`;
    return formattedTimer;
  }

  getStartingValue() {
    return this.startingValue.value;
  }

  setStartingValue(minutes: number) {
    settings.setDefaultPomodoro(Math.floor(minutes));
  }
}

export const timer = Object.freeze(new Timer());
