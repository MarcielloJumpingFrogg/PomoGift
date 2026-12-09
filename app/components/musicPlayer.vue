<script setup lang="ts">
const genre = ref('Lofi');
const album = ref('High At The Planetarium');
const track = ref('Harris Heller - Path Less Traveled.wav');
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
