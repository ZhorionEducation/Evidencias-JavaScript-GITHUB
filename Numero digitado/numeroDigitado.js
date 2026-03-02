const numeroDigitado=()=>{
    let numero = "";
    let contadorPositivos = 0;
    let contadorNegativos = 0;
    let sumaPositivos = 0;

    while(numero != "99" ){
        numero = prompt("Digite un numero, si desea finalizar digite 99");
        // si numero digitado es 99 rompe el ciclo
        if (numero === "99") break;
        // convertimos el promp a number
        let numeroConvertido = Number(numero);
        // si numero es mayor que 0, sumar contadores
        if (numeroConvertido > 0){+
            contadorPositivos++
            sumaPositivos = numeroConvertido + sumaPositivos;
            
        }
        else contadorNegativos++
        
    }
    // promedio positivos
    let promedioPositivos = 0;
    // si nadie ingresa numeros positivos, evitamos el promedio sino dividiria por 0
    if (contadorPositivos !== 0){
        promedioPositivos = sumaPositivos / contadorPositivos;
    }
    

    console.log("Contador de positivos: ", contadorPositivos, "Suma positivos:", sumaPositivos, "Contador negativos", contadorNegativos, "Promedio positivos:", promedioPositivos)
}