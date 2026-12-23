const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const pokemonList = document.getElementById("pokemonList");

searchBtn.addEventListener("click", searchPokemon);

function searchPokemon() {

    const name = searchInput.value.trim().toLowerCase();

    if (name === "") {
        message.textContent = "Please enter a Pokemon name";
        return;
    }

    const url = "https://pokeapi.co/api/v2/pokemon/" + name;

    fetch(url)
    .then(response => {

        if (!response.ok) {
            throw new Error("Pokemon not found");
        }

        return response.json();
    })
    .then(data => {

        console.log(data);

        message.textContent = "";

        displayPokemon(data);
    })
    .catch(error => {
        message.textContent = error.message;
    });
}

const typeColors = {
    normal: "#d8d8c0",
    fire: "#ffb27a",
    water: "#9ec5ff",
    electric: "#ffe985",
    grass: "#a8e0a0",
    ice: "#c4ecec",
    fighting: "#e08a85",
    poison: "#d29bd2",
    ground: "#ecd9a0",
    flying: "#c9bdf5",
    psychic: "#ffa5c0",
    bug: "#cfe07a",
    rock: "#d6c978",
    ghost: "#b9a5d0",
    dragon: "#b59cff",
    dark: "#b09c8c",
    steel: "#d4d4e2",
    fairy: "#f5c0d8"
};

function displayPokemon(pokemon) {

    const type = pokemon.types[0].type.name;
    console.log("Type:", type);

    const color = typeColors[type] || "white";

    pokemonList.innerHTML = `
        <div class="card" style="background-color: ${color}">

            <h2>${pokemon.name}</h2>

            <img src="${pokemon.sprites.front_default}"
                 alt="${pokemon.name}">

            <p>ID: ${pokemon.id}</p>

            <p>Height: ${pokemon.height / 10} m</p>

            <p>Weight: ${pokemon.weight / 10} kg</p>

            <p>Type: ${type}</p>

        </div>
    `;
}