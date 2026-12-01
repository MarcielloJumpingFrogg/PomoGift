import { settings } from "./settings";
import { endOfTimer } from "./endOfTimer";

class Timer {
  seconds: globalThis.Ref<number>;
  flagger: globalThis.Ref<number>;

  paused: globalThis.Ref<boolean>;
  startingValue: globalThis.Ref<number>;

  constructor() {
    this.seconds = ref<number>(settings.getCurrentUsedTimer());
    this.flagger = ref<number>(0);
    this.paused = ref<boolean>(true);
    this.startingValue = ref<number>(settings.getCurrentUsedTimer());
  }

  toggleTimer() {
    if (this.paused.value) {
      this.paused.value = false;
      this.startTimer();
    } else {
      this.paused.value = true;
    }
  }

  resetTimer() {
    this.seconds.value = settings.getCurrentUsedTimer();
  }

  private checkTimer() {
    if (this.seconds.value > 0) {
      return true;
    }
    return false;
  }

	private async startTimer() {
    this.flagger.value += 1;
    let flag = this.flagger.value;
    while (
      this.checkTimer() &&
      !this.paused.value &&
      this.flagger.value == flag
    ) {
      await new Promise((r) => {
        this.seconds.value -= 1;
        setTimeout(r, 1000);
      });
    }
    if (this.seconds.value == 0) {
      endOfTimer();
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

  getFormattedTimer() {
    const formattedTimer = `${this.getHours()}${this.getMinutes()}${this.getRemainingSeconds()}`;
    return formattedTimer;
  }

  getStartingValue() {
    return this.startingValue.value;
  }
}

export const timer = Object.freeze(new Timer());
console.log(timer.getFormattedTimer())
