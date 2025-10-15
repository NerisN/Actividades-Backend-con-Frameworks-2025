
//Funcion tradicional
function sumar(a,b){
    return a+b;
}
console.log("Suma tradicional:", sumar(2,3));

//Arrow function

const sumarArrow = (a,b) => a + b;
console.log("Suma con arrow:", sumarArrow(3,4))

// 2. Practicar arrow functions con un solo parámetro

const cuadrado = x => x * x;
console.log("El cuadrado de 5 es: " , cuadrado(5));

//3. Arrow functions como callbacks en arrays

const numbers = [1,2,3,4,5];

const dobles  = numbers.map(n => n* 2);
console.log("Dobles: ", dobles)

const pares = numbers.filter(n =>n %2 === 0);
console.log("Pares: ", pares);

//Comparar this en funciones normales y arrow functions

const user ={
    name: "Ana",
    normalFunction: function(){
        console.log("Normal: ", this.name);
    },
    arrowFunction: ()=>{
        console.log("Arrrow: ", this.name);
    }
};

user.normalFunction(); //Normal: Ana
user.arrowFunction(); // Arrow: undefined
