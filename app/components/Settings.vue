<script setup lang="ts">
import { settings } from "~/functions/settings";
import { timer } from "../functions/timer";

const defaultPomodoro = ref<number | number>(settings.get_defaultPomodoro() / 60);
watch(defaultPomodoro, () => settings.set_defaultPomodoro(defaultPomodoro.value));

const defaultSmallBreak = ref<number | number>(settings.get_smallBreak() / 60);
watch(defaultSmallBreak, () => settings.set_smallBreak(defaultSmallBreak.value));

const defaultLongBreak = ref<number | number>(settings.get_longBreak() / 60);
watch(defaultLongBreak, () => settings.set_longBreak(defaultLongBreak.value));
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

  <button @click="settings.set_defaultPomodoro(0.1), settings.set_smallBreak(0.15), timer.resetTimer(), timer.toggleTimer()">dev</button>
</template>
