<script setup lang="ts">
import { settings } from "~/functions/settings";

const defaultMinutes = ref(settings.getDefaultPomodoro() / 60);

const prevdegrees = ref(0);

class Timer {
  seconds: globalThis.Ref<number | number>;
  flagger: globalThis.Ref<number | number>;

  paused: globalThis.Ref<boolean | boolean>;

  constructor() {
    this.seconds = ref(settings.getDefaultPomodoro());
    this.flagger = ref(0);
    this.paused = ref(true);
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
      await new Promise(async (r) => {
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

const what = ref(0);
watch(timer.seconds, () => {
  what.value = (defaultMinutes.value * 60 - timer.seconds.value) / (defaultMinutes.value * 60);
});

watch(timer.seconds, async () => {
  const currentAmountDone =
    ((defaultMinutes.value * 60 - timer.seconds.value) / (defaultMinutes.value * 60)) * 360;
  const difference = currentAmountDone - prevdegrees.value;
  const dTime = 1 / difference;
  console.log(dTime);
  for (let i = 0; i < difference; i++) {
    document.documentElement.style.setProperty("--angle", `${prevdegrees.value + i}deg`);
    console.log("is it done: ", i);
    await new Promise((r) => setTimeout(r, dTime));
    await nextTick();
  }

  prevdegrees.value = currentAmountDone;

  console.log(currentAmountDone);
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
    <div class="circle">
      <div class="line"></div>
      <div class="angle"></div>
    </div>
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
          :to="what"
          :from="what"
          :dur="defaultMinutes"
          repeatCount="indefinite"
          ;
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
:root {
  --circle-size: min(500px, 50vw, 50vh);
  --circle-border: 9px;
  --angle: 90deg;
}

body {
  display: grid;
  place-items: center;

  height: 100dvh;
}

.circle {
  position: relative;
  --line-width: 10px;

  width: var(--circle-size);
  aspect-ratio: 1;
  border-radius: 50%;
  background-color: hsl(0, 0%, 0%);
  border: var(--circle-border) solid hsl(0, 0%, 0%);
  transition: 1s;

  .line {
    --bar-height: clamp(1px, 0.6vw, 1px);

    position: absolute;
    top: calc(50% - var(--bar-height) / 2);
    left: 50%;

    display: flex;
    justify-content: end;
    align-items: center;

    width: calc(50% + var(--circle-border));
    height: var(--bar-height);

    transform: rotate(calc(-1 * var(--angle)));
    transform-origin: center left;

    background-color: hsl(20, 50%, 70%);
  }

  .angle {
    --size: calc(var(--circle-size));
    --line-width: clamp(2px, 0.5vw, 5px);

    position: absolute;
    top: calc(50% - var(--size) / 2);
    left: calc(50% - var(--size) / 2);

    width: var(--size);
    aspect-ratio: 1;
    border-radius: 50%;

    background: conic-gradient(
      from calc(90deg - var(--angle)),
      hsl(20, 50%, 70%) var(--angle),
      transparent var(--angle)
    );
  }
}
</style>
