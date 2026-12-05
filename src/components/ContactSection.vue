<template>
  <section class="contact">

    <div class="left-co">
      <p class="bup">Nous soutenir et nous contacter</p>

      <div class="title">
        <p>Fais partie des premiers</p>
      </div>

      <p class="description">Soutiens le projet et envoie-nous un mail pour être dans le jeu et faire partie des premiers.</p>
    </div>

    <div class="right-co">

      <div class="panel support">
        <h4>Soutenir le projet</h4>
        <p>Retrouve Epicards sur la page du projet Epitech. Ça ne prend qu'une minute :</p>
        <ul>
          <li>Mets le projet en favori</li>
          <li>Laisse-nous un commentaire</li>
        </ul>
        <a class="btn" href="https://innovation.epitech.eu/project/1345" target="_blank" rel="noopener">Voir la page du projet</a>
      </div>

      <div class="panel contact-us">
        <h4>Nous contacter</h4>
        <p>Écris-nous pour être dans le jeu dès le début.</p>
        <ul>
          <li>
            <span class="name">Karim Hantaou</span>
            <span class="links">
              <a href="mailto:karim.hantaou@epitech.eu">karim.hantaou@epitech.eu</a>
              <a href="https://www.linkedin.com/in/karim-hantaou/" target="_blank" rel="noopener">LinkedIn</a>
            </span>
          </li>
          <li>
            <span class="name">Willy Keosouvanh</span>
            <span class="links">
              <a href="mailto:willy.keosouvanh@epitech.eu">willy.keosouvanh@epitech.eu</a>
              <a href="https://www.linkedin.com/in/willy-k-432a0b209/" target="_blank" rel="noopener">LinkedIn</a>
            </span>
          </li>
          <li>
            <span class="name">Guillome Mignon</span>
            <span class="links">
              <a href="mailto:guillome.mignon@epitech.eu">guillome.mignon@epitech.eu</a>
              <a href="https://www.linkedin.com/in/guillome-mignon-25a734250/" target="_blank" rel="noopener">LinkedIn</a>
            </span>
          </li>
        </ul>
      </div>

    </div>

  </section>
</template>

<style scoped>

  .contact{
    display: grid;
    grid-template-columns: 1fr 1fr;

    background-color: var(--background);
    background-image: linear-gradient(#6b6b6b1d 1px, transparent 1px), linear-gradient(to right, #6b6b6b1d 1px, transparent 1px);
    background-size: 15dvh 15dvh;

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
        color:var(--background);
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
      gap: 1.5em;

      padding: 2em clamp(2em, 8vw, 8em) 2em 2em;

      .panel{
        display: flex;
        flex-direction: column;
        gap: 1em;
        padding: 1.75em;
        border-radius: 1.25em;

        h4{
          font-family: Anton;
          font-weight: normal;
          font-size: 2em;
          line-height: 1.05;
          text-transform: uppercase;
        }

        p, li{
          font-family: IBM;
          line-height: 1.5;
        }

        ul{
          display: grid;
          gap: 0.6em;
          padding: 0;
          list-style: none;
        }
      }

      .support{
        background-color: var(--blue);
        color: var(--white);

        li{
          display: flex;
          align-items: center;
          gap: 0.7em;
          font-weight: 700;

          &::before{
            content: "";
            flex: none;
            width: 0.7em;
            height: 0.7em;
            border-radius: 50%;
            background-color: var(--pink);
          }
        }

        .btn{
          width: fit-content;
          padding: 0.6em 1.2em;
          border-radius: 50px;
          background-color: var(--white);
          color: var(--blue);
          font-family: IBM;
          font-weight: 700;
          text-decoration: none;
          box-shadow: -5px 5px 3px rgba(0, 0, 0, 0.201);
            transition: all 0.2s;
        }

        .btn:hover{
          background-color: var(--pink);
          color: var(--white);
        }
      }

      .contact-us{
        background-color: var(--white);
        color: var(--background);

        li{
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 0.5em 1em;
          padding-top: 0.6em;
          border-top: 1px solid rgb(20 20 20 / 0.2);
        }

        .name{
          font-weight: 700;
        }

        .links{
          display: flex;
          flex-wrap: wrap;
          gap: 0.5em;

          a{
            padding: 0.4em 1em;
            border: 2px solid var(--background);
            border-radius: 50px;
            color: var(--background);
            font-family: IBM;
            font-weight: 700;
            text-decoration: none;
            overflow-wrap: anywhere;
            transition: all 0.2s;

            &:hover{
              background-color: var(--pink);
              color: var(--white);
              border: 2px solid var(--pink);
            }
          }
        }
      }
    }
  }

    @media (max-width: 52rem){
    .contact{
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

        .panel{
          padding: 1.25em;

          h4{
            font-size: 1.7em;
          }
        }
      }
    }
  }

</style>