import { useState, useEffect } from "react";
import PokemonCard from '../components/PokemonCard';
import axios from 'axios';

const API_URL = 'http://localhost:5001/api/pokemon';

function App() {
  // HOOK - useState
  const [pokemon, setPokemon] = useState(null);
  const [search, setSearch] = useState("pikachu");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Função para pegar dados do Pokémon
  const fetchPokemon = async (nameOrId) => {
    if (!nameOrId) return;

    setLoading(true);
    setError(null);
    setPokemon(null);

    try {
      const response = await axios.get(`${API_URL}/${nameOrId}`);
      setPokemon(response.data);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setError(`Pokémon ${nameOrId} não existe na Pokédex`);
      } else {
        setError("Erro ao conectar ao servidor");
      }
    } finally {
      setLoading(false);
    }
  };

  // Busca inicial (carrega o Pokémon automaticamente)
  useEffect(() => {
    fetchPokemon(search);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPokemon(search);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 via-yellow-300 to-red-500 py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-extrabold text-center text-white mb-8 shadow-lg">
          Visualizar Card Pokédex
        </h1>

        {/* Formulário de Busca */}
        <form onSubmit={handleSearch} className="max-w-md mx-auto mb-10 flex space-x-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value.toLowerCase())}
            placeholder="Nome ou ID do Pokémon (ex: charizard)"
            className="flex p-4 border-4 border-yellow-500 rounded-xl shadow-lg focus:ring-4 focus:ring-yellow-300 outline-none transition-all duration-200"
          />
          <button
            type="submit"
            className="bg-yellow-500 text-white p-4 rounded-xl shadow-lg hover:bg-yellow-600 transition duration-150 font-semibold"
          >
            Buscar
          </button>
        </form>

        {/* Carregamento e Card */}
        {loading && (
          <div className="text-center mt-10 text-xl text-white">
            Carregando dados...
          </div>
        )}

        {/* Exibe o card Pokémon ou erro */}
        {!loading && <PokemonCard pokemon={pokemon} error={error} />}

      </div>
      <footer className="flex justify-center mt-8 text-white text-sm font-semibold">
        <p>&copy; 2025 API Pokémon</p>
      </footer>
    </div>
  );
}

export default App;
