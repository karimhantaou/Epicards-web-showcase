<script setup lang="ts">
    
</script>
<template>
    <section class="vid">
        <h1>REGARDE LE <span>TEASER</span></h1>
        <video width="400" controls>
            <source src="../assets/teaser.mp4" type="video/mp4">
            Your browser does not support HTML video.
        </video>
    </section>
</template>
<style scoped>
    .vid{
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap:2em;
        padding: 2em 1.5em;
        text-align: center;

        color:var(--background);

        background-color: var(--white);
        background-image: linear-gradient(#0000001d 1px, transparent 1px), linear-gradient(to right, #0000001d 1px, transparent 1px);
        background-size: 15dvh 15dvh;

        span{
            color:var(--blue);
        }

        h1{
            font-size: clamp(2.2rem, 7vw, 4rem);
        }

        video{
            width: min(50em, 100%);
            border-radius: 10px;
            box-shadow: -5px 5px 3px rgba(0, 0, 0, 0.201);
        }
    }
</style>