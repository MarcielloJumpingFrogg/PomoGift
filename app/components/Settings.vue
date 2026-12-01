<script setup lang="ts">
import { settings } from "~/functions/settings";
import { timer } from "../functions/timer";

const defaultPomodoro = ref<number | number>(settings.getDefaultPomodoro() / 60);
watch(defaultPomodoro, () => settings.setDefaultPomodoro(defaultPomodoro.value));

const defaultSmallBreak = ref<number | number>(settings.getSmallBreak() / 60);
watch(defaultSmallBreak, () => settings.setSmallBreak(defaultSmallBreak.value));

const defaultLongBreak = ref<number | number>(settings.getLongBreak() / 60);
watch(defaultLongBreak, () => settings.setLongBreak(defaultLongBreak.value));
</script>

<template>
  <form>
    <label for="PomodoroMinutes">Pomodoro Duration</label>
		<br>
    <input
      type="number"
      v-model.lazy="defaultPomodoro"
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
      v-model.lazy="defaultSmallBreak"
      id="Small_break"
      @keyup.prevent.enter="timer.resetTimer()"
    />
		<br>

    <label for="Long_break">Long Break Duration: </label>
		<br>
    <input
      type="number"
      v-model.lazy="defaultLongBreak"
      id="Long_break"
      @keyup.prevent.enter="timer.resetTimer()"
    />
  </form>
</template>
