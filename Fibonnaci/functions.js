const Numero=() =>{
    let num = Number(document.getElementById("num").value);
    let a = 0;
    let b = 1;
    let result = '';

    for (i=1; i<=num; i++){
        console.log(i,"Terminos hasta donde quiere el usuario");
        // console.log(a);
        result = result + a + ' ';
        
        // Calcular el siguiente numero de Fibonacci
        let temp = a + b;
        a = b;
        b = temp;
    }
    
    console.log("Serie completa: " + result);
}