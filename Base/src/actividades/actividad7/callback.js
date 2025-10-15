//Fase 1: Ejemplo báscio callback

function greet(name, callback){
    console.log("Procesando...");
    setTimeout(()=>{
        callback(`Hola, ${name}, bienvenido a Node.js`);
    }, 2000);
}

function showMessage(message){
    console.log(message);
}
greet('Neri', showMessage);

//Fase 2: Simulación de un login usando callbacks

const user = {
    username: 'admin',
    password: '1234',
};


function login(username, password, callback) {
   
    setTimeout(() => {
      
        if (username === user.username && password === user.password) {
            
            callback(null, `Acceso concedido a ${user.username}`);
        } else {
          
            callback('Credenciales incorrectas', null);
        }
    }, 2000); 

}



login(user.username, user.password, (error, message) => {
   
    if (error) {
        
        console.error('Error:', error);
        return; 
    }
    console.log('Éxito:', message);
});


//Fase 4: Callback hell


function step1(next) {
    setTimeout(() => {
        console.log("Paso 1 completado");
        next();
    }, 1000);
}

function step2(next) {
    setTimeout(() => {
        console.log("Paso 2 completado");
        next();
    }, 1000);
}

function step3() {
    setTimeout(() => {
        console.log("Paso 3 completado");
    }, 1000);
}

step1(() => {
    step2(() => {
        step3();
    });
});