const quitarTildes = () => {
    //Capturamos la palabra ingresada por el usuario
    let inputWord = document.getElementById("palabra").value.toLowerCase();
    //Variable que capturara el resultado final
    let result = "";

    const vocalesTilde = [
        "á", "é", "í", "ó", "ú"
    ]
    const vocalesSinTilde = [
        "a", "e", "i", "o", "u"
    ] 

    //Recorremos la palabra ingresada por el usuario, letra por letra
    for (let i = 0; i < inputWord.length; i++) {
        // Si a la palabra ingresada por el usuario tiene una arroba, la quitamos y no la agregamos al resultado
        if (inputWord[i] === "@") {
            //Continue es para que se salte esa iteración y no se ejecute el código que está debajo, es decir, no se agregue la arroba al resultado
            continue;
        }

        //Si la palabra tiene tilde
        if (vocalesTilde.includes(inputWord[i])) {
            //Obtenemos el indice de la vocal con tilde (O sea capturamos su posición en el array)
            let index = vocalesTilde.indexOf(inputWord[i]);
            //Y ahora la remplazamos por la vocal sin tilde
            result += vocalesSinTilde[index];
        } else {
            result += inputWord[i];
        }
            
    }
    document.getElementById("resultado").innerHTML = result;
}