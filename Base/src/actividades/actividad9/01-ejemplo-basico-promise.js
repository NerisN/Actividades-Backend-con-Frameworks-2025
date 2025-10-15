
//Primera parte

const promesaBasica = new Promise((resolve, reject) => {
    const exito = true;

    if (exito) {
        resolve("La operación fue exitosa");
    } else {
        reject("Ocurrió un error en la operación");
    }
});

promesaBasica
.then(resultado => console.log("Then:" , resultado))
.catch(error => console.log("Catch:" , error));

//Ejemplo 2: Simulación de login objeto user

const user ={
    username: "admin",
    password: "1234",
    active: "true",
};

function login(user){
    return new Promise ((resolve, reject )=>{
    setTimeout(()=>{
        if(user.username !== "admin" || user.password !== "1234"){
            reject("Credenciales incorrectas");
            return;
        }
        if(!user.active){
            reject("El usuario esta inactivo, contacte el administrador");
            return ;
        }

        resolve(`Bienvenido ${user.username}, acceso concedido`);
    },2000);    
    });
}

//Ejecución de la promesa 
login(user)
.then((mensaje)=> console.log(mensaje))
.catch((error)=> console.log(error));