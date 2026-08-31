const BASE_URL = "https://rickandmortyapi.com/api";

export async function getCharacters() {
    const response = await fetch(`${BASE_URL}/character`);

    if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status}`);
    }

    const data = await response.json();

    console.log("API FUNCIONOU:", data);

    return data;
}