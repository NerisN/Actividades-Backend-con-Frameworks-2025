const getPokemonById = (id) =>{
const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

  fetch (url).then((response) =>{
  response.json().then((pokemon => {console.log(pokemon)}))    
  });
} 

const getPokemonById2 = (id,callback) =>{
const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

  fetch (url).then((response) =>{
  response.json().then((pokemon => {
    callback(pokemon.name)}));    
  });
} 

module.exports = {getPokemonById,getPokemonById2};