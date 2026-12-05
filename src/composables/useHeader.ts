import {ref} from 'vue'

export function useHeader(){
    const textList: string[][] = [
        ["Ouvre des boosters !", "Découvre tes camarades", "Complète ta collection..."],
        ["Compose ton équipe,", "Affronte tes amis", "Enchaine les victoires !"],
        ["C'est aussi ta carte de visite", "Compétences,", "Projets, Réseaux"],
        ["On commence avec Epitech", "Ensuite les autres écoles !", "Puis le reste..."],
    ];

    const index = ref(0);
    let timer: number;

    function startTimer(){
        timer = setInterval(() => {
            index.value = (index.value + 1) % textList.length
        }, 3500)
    }

    function clearTimer(){
        () => clearInterval(timer)
    }


    return {
        textList,
        index,
        startTimer,
        clearTimer
    }
}