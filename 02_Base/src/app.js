// src/app.js

import { emailTemplate } from './js-foundation/01-Template.js';
import { saludar } from './js-foundation/modulos/saludos.js';
import { despedir } from './js-foundation/modulos/despedida.js';
import { sumar } from './js-foundation/modulos/operaciones.js'; 
import { restar } from './js-foundation/modulos/operaciones.js';
import { multiplicar } from './js-foundation/modulos/operaciones.js';

console.log(emailTemplate);
console.log(saludar('Juan'));
console.log(despedir('neri'));
console.log(sumar(5, 3));
console.log(restar(5, 3));
console.log(multiplicar(5, 3));
console.log('Prueba servidor ejecutandose con Node.js');
