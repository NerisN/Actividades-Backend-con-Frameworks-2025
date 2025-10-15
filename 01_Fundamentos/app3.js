//Contador de palabras

const { log } = require("console");
const fs = require("fs"); //FileSystem

const content = fs.readFileSync('readme.md', 'utf-8')

const wordCount= content.split(" ");

console.log('Numero de palabras: ', wordCount);

//Buscar las incidencias de alguna de las palabras del 
//Contenido del archivo


//Solucion 1: 

const words = content.split(" ");

const deWordCount = words.filter((word) => word.toLowerCase().includes("de"));

console.log(deWordCount.length);


// Solución 2:
const deWordCount = (content.match(/de/gi) ?? []).length;

console.log(deWordCount);

