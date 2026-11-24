<script setup lang="ts">
const seconds = ref(0);
const defaultPomodoroMinutes = ref(25);
const minutes = ref(defaultPomodoroMinutes.value);
const pause = ref(true);

function resetTimer() {
  minutes.value = defaultPomodoroMinutes.value;
  seconds.value = 0;
  pause.value = true;
  toggleTimer();
}

const flagger = ref(0);

function toggleTimer() {
  if (pause.value == true) {
    pause.value = false;
    timer();
  } else {
    pause.value = true;
  }
}

function scaleMinute(minute: number, second: number): [number, number] {
  if (second == 0) {
    minute -= 1;
    second = 59;
  } else if (second > 0) {
    second -= 1;
  }
  return [minute, second];
}

function checkTimer(minute: number, second: number) {
  if (minute > 0 || second > 0) return true;
  return false;
}

async function timer() {
  flagger.value += 1;
  let flag = flagger.value;
  while (checkTimer(minutes.value, seconds.value) && !pause.value && flagger.value == flag) {
    await new Promise((r) => {
      [minutes.value, seconds.value] = scaleMinute(minutes.value, seconds.value);
      setTimeout(r, 1000);
    });
  }
}
</script>

<template>
  <label for="PomodorMinutes">Minutes: </label>
  <input
    type="number"
    v-model.lazy="defaultPomodoroMinutes"
    id="PomodorMinutes"
    @keyup.prevent.enter="resetTimer()"
  />

  <div>
    <h1>
      {{ minutes >= 0 ? String(minutes).padStart(2, "0") : "00" }}:{{
        String(seconds).padStart(2, "0")
      }}
    </h1>
    <button @click.prevent="toggleTimer()">Start</button>
  </div>
</template>
