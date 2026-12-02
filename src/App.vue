<script setup lang="ts">
  import {onMounted, onUnmounted} from 'vue' 
  import { useHeader } from './composables/useHeader';
  const {textList, index, startTimer, clearTimer} = useHeader();

  onMounted(() => {
    startTimer();
  });

  onUnmounted(
    clearTimer()
  );

</script>

<template>
  <main>
    <section class="header">
  
      <div class="left-co">
  
        <div class="txt">
          <h1>EPICARDS</h1>
          <h2>Le jeu de carte à collectionner <span>Epitech</span></h2>
        </div>
  
        <div class="img">
          <img src="./assets/icon.png">
        </div>
      </div>
  
      <div class="right-co">    
        <div class="txt">
          
          <Transition name="fade" mode="out-in">
            <div class="txt-line" :key="index">
              <p v-for="text in textList[index]" :key="text">
                {{ text }}
              </p>
            </div>
          </Transition>
  
          </div>  
        <div class="qr">
          <img src="./assets/qr.png" alt="">
          <p><span>Scanne</span> ou <span>clique</span> pour soutenir le projet</p>
        </div>
      </div>
  
    </section>
    <section class="pres">
  
    </section>
    <section class="contact">
  
    </section>

  </main>
</template>