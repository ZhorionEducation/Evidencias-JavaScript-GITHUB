// objeto con clave valor
const persona = [
    {
        nombre: "Juan",
        edad: 30,
        ciudad: "Madrid"
    },
    {
        nombre: "María",
        edad: 25,
        ciudad: "Barcelona"
    },
    {
        nombre: "Pedro",
        edad: 35,
        ciudad: "Valencia"
    }
]

// función para mostrar los datos de la persona
function mostrarDatos(persona) {
    // recorrer el array de personas y mostrar sus datos, function(p) es una función anónima que se ejecuta por cada elemento del array
    persona.forEach(function(p) {
        console.log("Nombre: " + p.nombre);
        console.log("Edad: " + p.edad);
        console.log("Ciudad: " + p.ciudad);
    });
}

mostrarDatos(persona)