<script setup lang="ts">
import { ref } from 'vue'

const active = ref('cartes')
</script>

<template>
  <section class="pres">

    <div class="left-co">
      <p class="bup">Présentation d'Epicards</p>

      <div class="title">
        <p>UNE CARTE</p>
        <p class="promo">UNE PROMO</p>
        <p class="game">UN JEU</p>
      </div>

      <p class="description">Epicards transforme chaque étudiant d'Epitech en carte à collectionner. Complète ta collection, découvre les profils de ta promo et utilise ta carte comme carte de visite</p>
    </div>

    <div class="right-co">

      <Transition name="fade" mode="out-in">
        
        
        <div v-if="active === 'cartes'" id="panel-cartes" class="panel" role="tabpanel" aria-labelledby="tab-cartes">
          <h4>Une carte pour chaque étudiant</h4>
          <p>Epicards est un réseau social basé autour de la collection de cartes : chaque étudiant d'Epitech a sa propre carte, que l'on découvre en ouvrant des boosters, que l'on collectionne et que l'on échange.</p>
          <p>Notre intention est de recréer des liens spontanés entre des personnes qui se croisent chaque jour sans se parler. Plutôt que de forcer la rencontre, on utilise le jeu comme prétexte pour aller vers les autres, sans la gêne du premier contact.</p>
          <ul>
            <li>Des boosters à ouvrir</li>
            <li>Les profils de ta promo</li>
            <li>Une collection à compléter</li>
          </ul>
        </div>

        <div v-else-if="active === 'jeu'" id="panel-jeu" class="panel" role="tabpanel" aria-labelledby="tab-jeu">
          <h4>Un vrai jeu de cartes</h4>
          <p>Un jeu de cartes n'a d'intérêt que s'il a un vrai gameplay. Dans Epicards, chaque carte a ses statistiques et une rareté tirée au hasard à l'ouverture des boosters. Compose ton équipe avec tes meilleures cartes, puis affronte les autres joueurs.</p>
          <p>Chaque victoire te rapporte des récompenses pour personnaliser ton jeu : animations, skins, etc.</p>
          <ul>
            <li><span><strong>Stats et raretés</strong> : chaque carte a ses points forts, et les plus rares sont les plus recherchées.</span></li>
            <li><span><strong>Équipe</strong> : choisis les cartes qui se complètent le mieux.</span></li>
            <li><span><strong>Combats</strong> : défie tes amis ou d'autres joueurs, et enchaîne les victoires.</span></li>
          </ul>
        </div>

        <div v-else-if="active === 'visite'" id="panel-visite" class="panel" role="tabpanel" aria-labelledby="tab-visite">
          <h4>Ta carte est aussi ta carte de visite</h4>
          <p>Ta carte Epicards présente qui tu es : tes compétences, tes projets et tes liens (LinkedIn, GitHub, portfolio). Elle te sert d'abord à te faire connaître des autres joueurs, puis à te présenter en dehors d'Epicards.</p>
          <p>Avec ta carte, tu peux aussi avoir une version « carte de visite » : plus sobre, adaptée au monde professionnel et plus complète sur ton profil.</p>
          <ul>
            <li><span><strong>Version numérique</strong> : un mini portfolio à partager.</span></li>
            <li><span><strong>Version physique</strong> : une carte à montrer, avec QR code et puce NFC qui redirigent vers l'application ou le site de ton choix.</span></li>
          </ul>
        </div>

        <div v-else-if="active === 'modele'" id="panel-modele" class="panel" role="tabpanel" aria-labelledby="tab-modele">
          <h4>Un modèle qui s'adapte à la structure</h4>
          <p>Epicards peut être déployé par une école, une association, une entreprise ou lors d'un événement. Son financement dépend donc de la structure qui l'intègre et de ses besoins : l'organisation peut prendre en charge le coût pour ses membres, les utilisateurs peuvent financer leur propre expérience, ou les deux à la fois.</p>
          <ul>
            <li><span><strong>Licence par structure</strong> : chaque communauté souscrit à Epicards avec ses propres cartes, son univers et ses membres.</span></li>
            <li><span><strong>Boosters</strong> : en plus des boosters gratuits, on peut en acheter pour enrichir sa collection plus vite.</span></li>
            <li><span><strong>Cosmétiques</strong> : cadres, effets, animations et thèmes pour personnaliser sa carte, sans avantage dans le jeu.</span></li>
          </ul>
        </div>

        <div v-else id="panel-evolution" class="panel" role="tabpanel" aria-labelledby="tab-evolution">
          <h4>On commence avec Epitech, mais on ne s'arrête pas là</h4>
          <p>Epicards démarre à Epitech, mais l'ambition est de s'étendre à toute communauté dont les membres gagneraient à mieux se connaître : chaque structure aurait ses propres cartes et ses propres membres.</p>
          <ul>
            <li><span><strong>Epitech</strong> : le point de départ du projet.</span></li>
            <li><span><strong>Autres écoles et associations</strong> : ouvrir Epicards à de nouvelles communautés.</span></li>
            <li><span><strong>Événements</strong> : lors d'une compétition de jeux vidéo comme Smash, chaque participant devient sa propre carte, ce qui pousse les joueurs à s'affronter en freematch et à se rencontrer.</span></li>
          </ul>
        </div>
      </Transition>

      <nav role="tablist" aria-label="Présentation du projet">
        <button id="tab-cartes" type="button" role="tab" aria-controls="panel-cartes"
          :class="{ on: active === 'cartes' }" :aria-selected="active === 'cartes'" :tabindex="active === 'cartes' ? 0 : -1"
          @click="active = 'cartes'">Les cartes</button>

        <button id="tab-jeu" type="button" role="tab" aria-controls="panel-jeu"
          :class="{ on: active === 'jeu' }" :aria-selected="active === 'jeu'" :tabindex="active === 'jeu' ? 0 : -1"
          @click="active = 'jeu'">Le jeu</button>

        <button id="tab-visite" type="button" role="tab" aria-controls="panel-visite"
          :class="{ on: active === 'visite' }" :aria-selected="active === 'visite'" :tabindex="active === 'visite' ? 0 : -1"
          @click="active = 'visite'">La carte de visite</button>

        <button id="tab-modele" type="button" role="tab" aria-controls="panel-modele"
          :class="{ on: active === 'modele' }" :aria-selected="active === 'modele'" :tabindex="active === 'modele' ? 0 : -1"
          @click="active = 'modele'">Le modèle économique</button>

        <button id="tab-evolution" type="button" role="tab" aria-controls="panel-evolution"
          :class="{ on: active === 'evolution' }" :aria-selected="active === 'evolution'" :tabindex="active === 'evolution' ? 0 : -1"
          @click="active = 'evolution'">L'évolution du projet</button>
      </nav>

    </div>

  </section>
</template>

<style scoped>

  .pres{
    background-color: var(--white);
    background-image: linear-gradient(#0000001d 1px, transparent 1px), linear-gradient(to right, #0000001d 1px, transparent 1px);
    background-size: 15dvh 15dvh;

    color: var(--background);

    display: grid;
    grid-template-columns: 1fr 1fr;

    .left-co{

      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 2em;

      padding: 2em clamp(1.5em, 4vw, 8em);

      p{
        text-align: start;
      }

      .bup{
        width: fit-content;
        font-family: IBM;
        padding: 0.5em;
        padding-left: 1em;
        padding-right: 1em;
        background-color: var(--green);
        border-radius: 50px;
        box-shadow: -5px 5px 3px rgba(0, 0, 0, 0.201);
      }

      .title{
        font-size: clamp(2.8rem, 6.2vw, 5rem);
        display: flex;
        flex-direction: column;

        p{
          height: fit-content;
          line-height: 1;
        }

        .game{
          color: var(--blue);
        }
      }

      .description{
        font-family: IBM;
      }
    }

    .right-co{
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 2em;

      padding: 2em clamp(1.5em, 4vw, 8em) 2em 1em;

      .panel{
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 1em;
        min-height: 22em;
        padding: 2em;
        border-radius: 1.25em;
        background-color: var(--blue);
        color: var(--white);
        box-shadow: -5px 5px 3px rgba(0, 0, 0, 0.201);

        h4{
          font-family: Anton;
          font-weight: normal;
          font-size: clamp(1.7rem, 5.5vw, 2.4rem);
          line-height: 1.05;
          text-transform: uppercase;
        }

        p{
          font-family: IBM;
          font-size: 1.1em;
          line-height: 1.5;
        }

        ul{
          display: grid;
          gap: 0.6em;
          padding: 0;
          list-style: none;
          font-family: IBM;
          font-weight: 700;
        }

        li{
          display: flex;
          align-items: center;
          gap: 0.7em;

          &::before{
            content: "";
            flex: none;
            width: 0.7em;
            height: 0.7em;
            border-radius: 50%;
            background-color: var(--pink);
          }
        }
      }

      nav{
        display: flex;
        flex-wrap: wrap;
        gap: 0.75em;

        button{
          min-height: 2.75em;
          padding: 0.6em 1.2em;
          border: 2px solid var(--background);
          border-radius: 50px;
          background-color: var(--white);
          color: var(--background);
          font-family: IBM;
          font-weight: 700;
          font-size: 1em;
          cursor: pointer;
          transition: background-color 0.2s, color 0.2s, border-color 0.2s;
          box-shadow: -5px 5px 3px rgba(0, 0, 0, 0.201);

          &:hover{
            background-color: rgb(20 20 20 / 0.08);
          }

          &.on{
            background-color: var(--blue);
            border-color: var(--blue);
            color: var(--white);
          }
        }
      }
    }
  }

    @media (max-width: 52rem){
    .pres{
      grid-template-columns: 1fr;

      .left-co{
        padding: 3em 1.5em 1em;
        gap: 1.5em;

        .title{
          font-size: clamp(3rem, 13vw, 5rem);
        }
      }

      .right-co{
        padding: 1em 1.5em 3em;
        gap: 1.5em;

        /* les onglets passent au-dessus : ils ne bougent plus quand le contenu change */
        nav{
          order: -1;
        }

        .panel{
          min-height: 0;
          padding: 1.5em;
        }
      }
    }
  }

</style>