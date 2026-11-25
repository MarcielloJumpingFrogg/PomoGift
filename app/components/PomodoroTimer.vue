<script setup lang="ts">
import { settings } from "~/functions/settings";

const defaultMinutes = ref(settings.getDefaultPomodoro() / 60);

class Timer {
  seconds: globalThis.Ref<number | number>;
  flagger: globalThis.Ref<number | number>;

  paused: globalThis.Ref<boolean | boolean>;
  getPercentage: any;
  previousPercentage: globalThis.Ref<number | number>;

  constructor() {
    this.seconds = ref(settings.getDefaultPomodoro());
    this.flagger = ref(0);
    this.paused = ref(true);
    this.previousPercentage = ref(0);
    this.getPercentage = computed(() => {
		console.log("wtf: ", this.getPercentage.value)
        this.previousPercentage.value = this.getPercentage.value;
      const percentage =
        ((100 * (settings.getDefaultPomodoro() - this.seconds.value)) / settings.getDefaultPomodoro())
			console.log("Previous Percentage: ", this.previousPercentage.value)
			console.log("Current Percentage: ", this.getPercentage.value)
      return percentage;
    });
  }

  toggleTimer() {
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
      await new Promise((r) => {
        this.seconds.value -= 1;
        setTimeout(r, 1000);
      });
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

  getSecondsInMinutes(): string {
    const seconds = this.seconds.value % 60;
    if (seconds > 0) {
      return `${String(seconds).padStart(2, "0")}`;
    } else {
      return "00";
    }
  }

  getTimer() {
    const formatterTimer = `${this.getHours()}${this.getMinutes()}${this.getSecondsInMinutes()}`;
    return formatterTimer;
  }

  getPercentageDone() {
    const percentage = reactive({
      percentageDone: this.seconds.value / settings.getDefaultPomodoro(),
    });
    return percentage;
  }
}

const timer = new Timer();

watch(defaultMinutes, () => {
  settings.setDefaultPomodoro(Math.floor(defaultMinutes.value));
});

watch(timer.getPercentage, () => {
});
</script>

<template>
  <label for="PomodorMinutes">Minutes: </label>
  <input
    type="number"
    v-model.lazy="defaultMinutes"
    id="PomodorMinutes"
    @keyup.prevent.enter="timer.resetTimer()"
  />

  <div class="c100 p34 center">
    <svg width="240" height="240" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" stroke-width="10" />
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke="#2563eb"
        stroke-width="10"
        stroke-linecap="round"
        stroke-dasharray="314.16"
				:stroke-dashoffset="`0`"
        transform="rotate(-90 60 60)"
      >
        <animate
          attributeName="stroke-dashoffset"
          :from="314.15 - timer.previousPercentage.value * 3.1416"
					:to="314.15 - timer.getPercentage.value * 3.1416"
          dur="1.1s"
					repeatCount= "indefinite";
        />
      </circle>
    </svg>
    <span>{{ timer.getTimer() }}</span>
    <div class="slice">
      <div class="bar"></div>
      <div class="fill"></div>
    </div>
    <button @click.prevent="timer.toggleTimer()">Start</button>
  </div>
</template>

<style>
.hello {
  transition: all 1s ease-in-out;
}
</style>
