function miniCalculadora (operacion){
    let number1 = Number(document.getElementById('number1').value);
    let number2 = Number(document.getElementById('number2').value);
    let respuesta;
    
    switch(operacion){
        case 'suma':
            respuesta = number1 + number2;
            break;
        case 'resta':
            respuesta = number1 - number2;
            break;
        case 'multiplicar':
            respuesta = number1 * number2;
            break;
        case 'dividir':
            respuesta = number1 / number2;
            break;
        case 'porcentaje':
            respuesta = number1 % number2;
            break;
        default:
            respuesta = "Invalido"
            break;

    }
    document.getElementById('response').value = respuesta
    
}