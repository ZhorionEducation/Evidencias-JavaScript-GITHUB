// Expresiones regulares, esto sirve para validar datos, como por ejemplo un correo electronico, o un numero de telefono, etc.
// o incluso quitar tildes.

let regex = /hola/;

const validateText = () => {
    let inputText = document.getElementById("text").value;
    // test es un metodo de las expresiones regulares que devuelve true o false dependiendo si el texto cumple con la expresion regular o no
    if (regex.test(inputText)) {
        document.getElementById("result").innerHTML = "El texto es valido";
    } else {
        document.getElementById("result").innerHTML = "El texto no es valido";
    }
}

const btnValidate = document.getElementById("btnValidate");
btnValidate.addEventListener("click", ()=>{
    validateText();
})


// match es un metodo de las expresiones regulares que devuelve un array con las coincidencias encontradas en el texto, o null si no encuentra ninguna coincidencia

const findMatches = () => {
    let inputText = document.getElementById("text").value;
    let matches = inputText.match(regex);  
    if (matches) {
        document.getElementById("result").innerHTML = "Coincidencias encontradas: " + matches.join(", ");
    } else {
        document.getElementById("result").innerHTML = "No se encontraron coincidencias";
    }
}

const btnFindMatches = document.getElementById("btnFindMatches");
btnFindMatches.addEventListener("click", ()=>{
    findMatches();
})