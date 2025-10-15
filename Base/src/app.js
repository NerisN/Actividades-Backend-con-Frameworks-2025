//const { greet } = require('./actividades/actividad3/import-export.js');
//require('./actividades/actividad3/import-export.js');
/*import './actividades/actividad3/import-export.js'*/
//console.log('Hola mundo');
//import {greet} from './actividades/actividad3/import-export.js';

//require('./actividades/actividad5/variables-entorno.js'); 
//require('./actividades/actividad6/destructuring.js');
//require('./actividades/actividad7/callback.js');
//require('./actividades/actividad8/arrowfunction');
//require('./actividades/actividad9/01-ejemplo-basico-promise');
//require('./actividades/actividad9/02-ejemplo-login-promise');
//require('./actividades/actividad9/03-ejemplo-encadenamientopromise');
//const {getPokemonById, getPokemonById2} = require ('./actividades/actividad10/promises.js');

//Pruebas id 1
/*getPokemonById(2);
getPokemonById2(3, (pokemon) => {
    console.log({pokemon});
});*/


//console.log(greet("Neri Castro"));


//Importación de la actvidad 11

/*const {getPokemonById} = require('./actividades/actividad11/async-await');

getPokemonById(6).then((pokemon)=>console.log({pokemon}))
.catch((err)=> console.log('Por favor intente de nuevo'))
.finally(()=> console.log("Finalizamos"));*/


/*Actividad 13 Patrones de diseño
const {} = require('./plugins')
const {getPokemonById} = require ('./actividades/actividad13/async-await-patronAdapter')

getPokemonById(8)
.then((pokemon) => console.log({pokemon}))
.catch((err) => console.log("Por favor intente de nuevo"))
.finally(() => console.log("Finalizamos"))*/

//Activida 14 axion
const { getProductById } = require('./actividades/actividad14/axion');
getProductById(2)
  .then((product) => console.log({ product }))
  .catch((err) => console.log("Por favor intente de nuevo"))
  .finally(() => console.log("Finalizamos"));