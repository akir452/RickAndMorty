class CharacterCard extends HTMLElement {

    constructor() {
        super();
    }

    connectedCallback() {

        this.innerHTML = `
            <article class="bg-slate-800 rounded-xl overflow-hidden shadow-lg">

                <img
                    class="character-image w-full"
                    alt=""
                >

                <div class="p-4">

                    <h2 class="character-name text-xl font-bold"></h2>

                    <p class="character-species"></p>

                    <p class="character-status"></p>

                </div>

            </article>
        `;
    }

    setCharacter(character) {

        this.querySelector(".character-image").src = character.image;

        this.querySelector(".character-image").alt = character.name;

        this.querySelector(".character-name").textContent =
            character.name;

        this.querySelector(".character-species").textContent =
            `Espécie: ${character.species}`;

        this.querySelector(".character-status").textContent =
            `Status: ${character.status}`;
    }
}

customElements.define("character-card", CharacterCard);