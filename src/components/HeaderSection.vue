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
        
        <div class="right-co">    

        </div>

        <div class="left-co">
          <div class="txt">
            <div class="title">
              <h1>EPICARDS</h1>
              <h2>Le jeu de carte à collectionner <span>Epitech</span></h2>
            </div>
            <img src="../assets/icon.png">
          </div>
          <Transition name="fade" mode="out-in">
              <div class="txt-line" :key="index">
                <p v-for="text in textList[index]" :key="text">
                  {{ text }}
                </p>
              </div>
          </Transition>
        </div>

        <div class="right-co">    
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
    grid-template-columns: 1fr 2fr 1fr;

    background-color: var(--background);
    background-image: linear-gradient(#6b6b6b1d 1px, transparent 1px), linear-gradient(to right, #6b6b6b1d 1px, transparent 1px);
    background-size: 15dvh 15dvh;

    .left-co{
      display: grid;
      grid-template-rows: 10fr 1fr;

      p{
        text-align: center;
        font-size: 1.2em;
        font-family: IBM;
      }

      .txt{
        display: flex;
        justify-content: center;
        align-items: center;

        flex-direction: column;
        gap:5em;

        .title{
          display: flex;
          justify-content: center;
          align-items: center;

          flex-direction: column; 
        }

        h1{
          font-size: clamp(3.5rem, 8vw, 9rem);
          text-shadow: -10px 10px 0px var(--blue);
        }

        h2{
          width: fit-content;
          font-family: IBM;
          padding: 0.5em;
          padding-left: 1em;
          padding-right: 1em;
          background-color: var(--green);
          border-radius: 50px;
          color: var(--background);
          font-size: 1em;

          font-weight: normal;
          text-align: center;

          transition: all 0.2s;
        }

          h2:hover{
            background-color: var(--white);
          }

        img{
          height: 10em;
          animation: float 3s infinite;
        }
      }

    }

    .right-co{  
      display: flex;
      flex-direction: column;
      justify-content: end;
      align-items: center;

      padding-top: 2em;
      padding-bottom: 2em;

      color:var(--background);

      .txt{
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: end;
        padding: 0em;

        p{
          font-size: 1em;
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
          padding-left: 0.8em;
          padding-right: 0.8em;
          border-radius: 50px;
          outline: none;
          text-decoration: none;
          text-align: center;
          font-size: 0.8em;
        }

        span{
          color: var(--pink);
        }

        img{
          border-radius: 10px;
          background-color: var(--blue);
          width: 8em;
        }
      }
    }
  }

  @media (max-width: 52rem){
    /* colonne vide de gauche : inutile en une seule colonne */
    .header > .right-co:first-child{
      display: none;
    }

    .header{
      grid-template-columns: 1fr;

      .left-co{
        grid-template-rows: auto auto;
        gap: 2.5em;
        padding: 3em 1.5em 1em;

        p{
          font-size: 1.1em;
        }

        .txt{
          gap: 2.5em;

          h1{
            font-size: clamp(3.5rem, 18vw, 6rem);
          }

          img{
            height: 8em;
          }
        }

        /* hauteur fixe : le QR code ne saute pas quand le texte change */
        .txt-line{
          min-height: 6em;
        }
      }

      .right-co{
        justify-content: center;
        padding: 1em 1.5em 3em;

        .qr a{
          font-size: 1em;
          padding: 0.7em 1.2em;
        }
      }
    }
  }
</style>