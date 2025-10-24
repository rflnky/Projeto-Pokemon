const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const Port = 5001;
const API_URL = "https://pokeapi.co/api/v2/";

app.use(cors());
app.use(express.json());

// Rota para buscar um pokemon pelo nome ou id
app.get("/api/pokemon/:nameOrId", async (req, res) => {
    // Desestruturação para pegar id ou nome 
    const { nameOrId } = req.params;

    const identificarPokemon = nameOrId.toLowerCase();

    try {
        // Buscar dados do Pokémon
        const response = await axios.get(`${API_URL}/pokemon/${identificarPokemon}`);
        const pokemonData = response.data;

        // Buscar informações de descrição dos pokemons
        const especiePokemon = await axios.get(pokemonData.species.url);
        const especieData = especiePokemon.data;

        // Montar um objeto com as informações relevantes
        const cardData = {
            id: pokemonData.id,
            name: pokemonData.name,
            image: pokemonData.sprites.other['official-artwork'].front_default,
            type: pokemonData.types.map(t => t.type.name),
            abilities: pokemonData.abilities.map(a => a.ability.name),
            height: pokemonData.height / 10, // Converter de decímetros para metros
            weight: pokemonData.weight / 10, // Converter de hectogramas para quilogramas
            description: especieData.flavor_text_entries.find(
                (entry) => entry.language.name === 'en'
            )?.flavor_text.replace(/[\n\f]/g, ' ') || 'Descrição não disponível.', // flavor_text é a descrição de um Pokémon extraída da PokeAPI. Muitas vezes, essas strings contêm quebras de linha (\n) ou quebras de página
        };

        res.json(cardData);

    } catch (error) {
        return res.status(404).json({ message: "Erro ao conectar ao servidor" });
    }
});

// Executando o servidor
app.listen(Port, () => {
    console.log(`Servidor rodando em http://localhost:${Port}`);
});
