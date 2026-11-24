<script setup lang="ts">
const pomoSeconds = ref(0);
const defaultPomoMinutes = ref(25);
const pomoMinutes = ref(defaultPomoMinutes.value);
const pause = ref(true);

function resetTimer() {
  pomoMinutes.value = defaultPomoMinutes.value;
  pomoSeconds.value = 0;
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

async function timer() {
  flagger.value += 1;
  let flag = flagger.value;
  while ((pomoMinutes.value > 0 || pomoSeconds.value > 0) && !pause.value && flagger.value == flag) {
    await new Promise((r) => {
      {
        if (pomoSeconds.value == 0) {
          pomoMinutes.value -= 1;
          pomoSeconds.value = 59;
        } else if (pomoSeconds.value > 0) {
          pomoSeconds.value--;
        }
      }
      setTimeout(r, 1000);
    });
  }
}
</script>

<template>
  <label for="PomodorMinutes">Minutes: </label>
  <input
    type="number"
    v-model.lazy="defaultPomoMinutes"
    id="PomodorMinutes"
    @keyup.prevent.enter="resetTimer()"
  />

  <div>
    <h1>
      {{ pomoMinutes >= 0 ? String(pomoMinutes).padStart(2, "0") : "00" }}:{{
        String(pomoSeconds).padStart(2, "0")
      }}
    </h1>
    <button @click.prevent="toggleTimer()">Start</button>
  </div>
</template>
