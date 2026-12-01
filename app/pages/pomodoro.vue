<script setup lang="ts">
useHead({
  title: "Pomodoro",
});

const currentStatus = ref<"pomodoro" | "small_break" | "long_break">("pomodoro");
</script>

<template>
  <h1>Pomodoro</h1>
  <Settings />
  <PomodoroTimer />
</template>
