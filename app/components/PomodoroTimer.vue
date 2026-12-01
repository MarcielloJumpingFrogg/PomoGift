<script setup lang="ts">
import { settings } from "~/functions/settings";
import { timer } from "../functions/timer";

const changeDefault = ref(timer.getStartingValue() / 60);
const prevdegrees = ref(0);

watch(changeDefault, () => {
	settings.setDefaultPomodoro(changeDefault.value);
});

const difference = ref(0);
watchEffect(() => {
  const something =
    ((timer.getStartingValue() - timer.seconds.value) / timer.getStartingValue()) * 314.16;
  const diff = something - prevdegrees.value;
  prevdegrees.value = something;
  difference.value = something + diff;
});

</script>

<template>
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
        :stroke-dashoffset="314.16 - prevdegrees"
        transform="rotate(-90 60 60)"
      >
        <animate
          attributeName="stroke-dashoffset"
          :to="314.16 - difference"
          :from="314.16 - prevdegrees"
          :dur="1.2"
          :repeatCount="0" 

        />
      </circle>
    </svg>
    <h1 data-testid="displayPomodoroMinutes">{{ timer.getFormattedTimer() }}</h1>
    <button @click.prevent="timer.toggleTimer()">Start</button>
  </div>
</template>
