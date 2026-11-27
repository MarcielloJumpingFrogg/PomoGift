<script setup lang="ts">
	import { settings } from '~/functions/settings';
	import { timer } from './timer';
	
	const defaultMinutes = ref<number | number>(settings.getDefaultPomodoro() / 60)
	watch(defaultMinutes, () => settings.setDefaultPomodoro(defaultMinutes.value))
</script>


<template>
  <label for="PomodorMinutes">Minutes: </label>
  <input
    type="number"
    v-model.lazy="defaultMinutes"
    id="PomodorMinutes"
    @keyup.prevent.enter="timer.resetTimer()"
  />
</template>
