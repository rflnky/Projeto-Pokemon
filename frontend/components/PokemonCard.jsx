const PokemonCard = ({ pokemon, error }) => {
  if (error) {
    return (
      <div className="text-center p-6 bg-red-600 text-white rounded-lg shadow-xl">
        <h2 className="text-2xl font-semibold">Erro</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!pokemon) {
    return null;
  }

  return (
    <div className="max-w-sm mx-auto mt-10 p-6 bg-gradient-to-r from-pink-400 via-yellow-300 to-red-500 rounded-3xl shadow-2xl transition-all duration-300 transform hover:scale-105 border-8 border-yellow-500">
      {/* Cabeçalho e Imagem */}
      <div className="text-center">
        <span className="text-gray-100 font-semibold text-sm">#{String(pokemon.id).padStart(3, '0')}</span>
        <h1 className="text-4xl font-extrabold capitalize text-white mb-4 tracking-wider">
          {pokemon.name}
        </h1>
        <img
          src={pokemon.image}
          alt={pokemon.name}
          className="w-44 h-44 object-contain mx-auto mb-4 drop-shadow-2xl border-4 border-white rounded-full"
        />
      </div>

      {/* Tipos */}
      <div className="flex justify-center space-x-3 mb-4">
        {pokemon.type.map((type) => (
          <span
            key={type}
            className={`capitalize px-4 py-1 text-lg font-semibold rounded-full text-white shadow-md transform hover:scale-110 transition-all duration-200 bg-gradient-to-r from-blue-600 to-blue-400`}>
            {type}
          </span>
        ))}
      </div>

      {/* Descrição */}
      <p className="text-white text-center text-sm italic mb-6 border-t pt-3 mt-3">
        {pokemon.description}
      </p>

      {/* Detalhes de Pokémon */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="bg-white p-4 rounded-lg shadow-inner hover:scale-105 transform transition-all duration-300">
          <p className="font-bold text-gray-700">Altura:</p>
          <p className="text-gray-800">{pokemon.height} m</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-inner hover:scale-105 transform transition-all duration-300">
          <p className="font-bold text-gray-700">Peso:</p>
          <p className="text-gray-800">{pokemon.weight} kg</p>
        </div>
      </div>

      {/* Habilidades */}
      <div className="mt-4 bg-white p-4 rounded-lg shadow-inner hover:scale-105 transform transition-all duration-300">
        <p className="font-bold text-gray-700 mb-1">Habilidades:</p>
        <div className="flex flex-wrap gap-2">
          {pokemon.abilities.map((ability) => (
            <span
              key={ability}
              className="text-xs capitalize bg-blue-200 text-blue-800 px-3 py-1 rounded-lg shadow-md transition-all duration-150 hover:bg-blue-400">
              {ability}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
