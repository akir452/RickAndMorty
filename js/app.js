import { getCharacters } from "./api.js";
import "./components.js";

console.log("APP.JS CARREGOU");

async function carregarPersonagens() {

    try {

        const data = await getCharacters();

        console.log("PERSONAGENS:", data.results);

        const container = document.querySelector("#personagens");

        data.results.forEach(personagem => {

            const card = document.createElement("character-card");

            container.appendChild(card);

            card.setCharacter(personagem);

        });

    } catch (error) {

        console.error("ERRO:", error);

    }
}

carregarPersonagens();