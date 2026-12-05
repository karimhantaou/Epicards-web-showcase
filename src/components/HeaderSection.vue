<script setup>
    import {onMounted, onUnmounted} from 'vue' 
    import { useHeader } from '../composables/useHeader';
    const {textList, index, startTimer, clearTimer} = useHeader();
    
    onMounted(() => {
      startTimer();
    });
    
    onUnmounted(
      clearTimer()
    );
</script>
<template>
    <section class="header">
        
        <div class="left-co">
          <div class="txt">
            <h1>EPICARDS</h1>
            <h2>Le jeu de carte à collectionner <span>Epitech</span></h2>
          </div>
    
          <div class="img">
            <img src="../assets/icon.png">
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
            <img src="../assets/qr.png" alt="">
            <a href="https://innovation.epitech.eu/project/1345"><span>Scanne</span> ou <span>clique</span> pour soutenir le projet</a>
          </div>
        </div>
    </section>
</template>
<style scoped>
.header{
    display: grid;
    grid-template-columns: 1fr 1fr;

    background-color: var(--background);
    background-image: linear-gradient(#6b6b6b1d 1px, transparent 1px), linear-gradient(to right, #6b6b6b1d 1px, transparent 1px);
    background-size: 15dvh 15dvh;

    .left-co{
      display: grid;
      grid-template-rows: 1fr 1fr;

      .txt{
        display: flex;
        justify-content: center;
        align-items: center;
        
        flex-direction: column;
        
        span{
          color: var(--green);
        }

        h1{
          font-size: 8dvw;
          text-shadow: -10px 10px 0px var(--blue);
        }

        h2{
          font-family: IBM;
          font-weight: normal;
          font-size: 1.3dvw;
        }
      }
      .img{
        display: flex;
        justify-content: center;
        img{
          height: 30dvh;
          animation: float 3s infinite;
        }
      }

    }

    .right-co{
      display: grid;
      grid-template-rows: 1fr 1fr;

      background-color: var(--blue);

      .txt{
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: end;
        padding: 5em;

        p{
          font-size: 2.7dvw;
          font-family: IBM;
          font-weight: 700;
          text-align: end;
        }
      }

      .qr{
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 1em;

        font-family: IBM;
        font-weight: 500;

        a{
          background-color: var(--white);
          color: var(--background);
          padding: 0.5em;
          padding-left: 1em;
          padding-right: 1em;
          border-radius: 50px;
          outline: none;
          text-decoration: none;
        }

        span{
          color: var(--pink);
        }

        img{
          width: 15em;
        }
      }
    }
  }
</style>