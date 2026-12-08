<script setup lang="ts">
const genre = ref('Lofi');
const album = ref('1. High At The Planetarium');
const track = ref('1. Harris Heller - Path Less Traveled.wav');
</script>

<template>
    <div>
        <audio controls>
            <source
                :src="`/ignoreGit/${genre}/${album}/${track}`"
                type="audio/wav"
            />
        </audio>
    </div>
</template>
