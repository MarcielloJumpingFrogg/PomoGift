<script setup lang="ts">
import { settings } from '~/functions/settings';
import { timer } from '../functions/timer';
import { timerSettings } from '~/functions/timerSettings';
import { session } from '~/functions/sessions';

const changeDefault = ref(timerSettings.pomodoro.get_duration());
const prevdegrees = ref(0);

watch(changeDefault, () => {
	timerSettings.pomodoro.set_duration(changeDefault.value)
});

const prevDegreeComputed = computed(() => {
    return 314.16 - prevdegrees.value;
});
watchEffect(() => {
	const startingTimer = timerSettings[session.get_currentTimer()].get_duration()
	const percentageDone = (startingTimer - timer.get_seconds() ) / startingTimer * 314.16
    prevdegrees.value = percentageDone;
});

const clockColor = ref('hsl(0, 0, 0)');
function toggleTimer() {
    if (timer.isPaused()) {
        clockColor.value = 'hsl(220, 100%, 50%)';
    } else {
        clockColor.value = 'hsl(0, 95%, 50%)';
    }
    timer.toggleTimer();
}
</script>

<template>
    <div class="c100 p34 center">
        <svg
            width="240"
            height="240"
            viewBox="0 0 120 120"
            @click="toggleTimer()"
        >
            <g>
                <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#e5e7eb"
                    stroke-width="10"
                />
                <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    :stroke="clockColor"
                    stroke-width="10"
                    stroke-linecap="round"
                    stroke-dasharray="314.16"
                    :stroke-dashoffset="prevDegreeComputed"
                    transform="rotate(-90 60 60)"
                />
            </g>
            <foreignObject
                width="100%"
                height="100%"
                dominant-baseline="middle"
                text-anchor="middle"
            >
                <div
                    class="flex justify-center items-center h-full w-full flex-col"
                >
                    <h1
                        data-testid="displayPomodoroMinutes"
                        :style="`font-size:${findFontSize()}px`"
                    >
                        {{ timer.getFormattedTimer() }}
                    </h1>
                </div>
            </foreignObject>
        </svg>
        <button @click.prevent="toggleTimer()">Start</button>
    </div>
</template>

<script lang="ts">
function findFontSize() {
	//esimated width of the circle based on the initial value
    const width = 150; 
	//TODO: Need to change it so it is dynamic for when the circle can change size
    const numInTimer = timer.getFormattedTimer().length;
    const perLetter = 150 / numInTimer;
    return perLetter;
}
</script>
