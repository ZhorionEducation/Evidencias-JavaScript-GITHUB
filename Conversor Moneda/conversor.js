const Conversor=()=>{
    const dolarValorPeso = 3.671;
    let dolar = document.getElementById("cajaDolares").value;
    let resultadoConversion = dolar * dolarValorPeso
    document.getElementById("resultado").innerHTML = resultadoConversion;
}