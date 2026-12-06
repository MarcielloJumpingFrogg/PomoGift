<script setup lang="ts">
import { timer } from "../functions/timer";
import { timerSettings } from "~/functions/timerSettings";
import { updateDuration } from "~/functions/updateTimerSettings";
import type { possible_timers } from "~/types/sessions";

function getDuration(timer: possible_timers) {
	return timerSettings[timer].get_duration() / 60
}
const defaultPomodoro = ref<number | number>(getDuration('pomodoro'));
watch(defaultPomodoro, () => updateDuration('pomodoro', defaultPomodoro.value));

const defaultSmallBreak = ref<number | number>(getDuration('small_break'));
watch(defaultSmallBreak, () => updateDuration('small_break', defaultSmallBreak.value));

const defaultLongBreak = ref<number | number>(getDuration('long_break'));
watch(defaultLongBreak, () => updateDuration('long_break', defaultLongBreak.value));
</script>

<template>
  <form>
    <label for="PomodoroMinutes">Pomodoro Duration</label>
		<br>
    <input
      type="number"
      v-model="defaultPomodoro"
      id="PomodoroMinutes"
			data-testid="pomodoroMinutesTestId"
      name="PomodoroMinutes"
      @keyup.prevent.enter="timer.resetTimer()"
    />

		<br>
    <label for="Small_break">Small Break Duration: </label>

		<br>
    <input
      type="number"
      v-model="defaultSmallBreak"
      id="Small_break"
      @keyup.prevent.enter="timer.resetTimer()"
    />
		<br>

    <label for="Long_break">Long Break Duration: </label>
		<br>
    <input
      type="number"
      v-model="defaultLongBreak"
      id="Long_break"
      @keyup.prevent.enter="timer.resetTimer()"
    />
  </form>

  <button @click="timerSettings.pomodoro.set_duration(0.1), timerSettings.small_break.set_duration(0.1), timer.resetTimer(), timer.toggleTimer()">dev</button>
</template>
