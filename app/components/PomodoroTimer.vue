<script setup lang="ts">
import { settings } from "~/functions/settings";
import { timer } from "../functions/timer";

const changeDefault = ref(settings.get_defaultPomodoro());
const prevdegrees = ref(0);

watch(changeDefault, () => {
	settings.set_defaultPomodoro(changeDefault.value);
});


const prevDegreeComputed = computed(() => {return 314.16 - prevdegrees.value})
watchEffect(() => {
  const something =
		((settings.get_defaultPomodoro() - timer.get_seconds()) / settings.get_defaultPomodoro()) * 314.16;
  prevdegrees.value = something;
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
        :stroke-dashoffset="prevDegreeComputed"
        transform="rotate(-90 60 60)"
      >

      </circle>
    </svg>
    <h1 data-testid="displayPomodoroMinutes">{{ timer.getFormattedTimer() }}</h1>
    <button @click.prevent="timer.toggleTimer()">Start</button>
  </div>
</template>
