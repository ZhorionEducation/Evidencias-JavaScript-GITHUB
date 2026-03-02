const ShowString = (palabra) => {
    //se coloca lower case para poder que al contar las vocales no haya problemas
    const message = palabra.toLocaleLowerCase();
    //contador de vocales
    let countVocals = 0

    //este for recorre cada letra del mensaje
    for (let i = 0; i < message.length; i++){
        console.log(message[i].toUpperCase())


        //contar vocales
        if(message[i] === 'a' || message[i] ==='e' || message[i] === 'i' || message[i] === 'o' || message[i] === 'u')
        {
            countVocals++
        }
    }
    return countVocals;
};


const btn = document.getElementById('btnVerify')

btn.addEventListener('click', () => {
    console.log(ShowString("Hoy es jueves"))

    const Producto = {
        name: "Laptop",
        price: 999.99,
        description: "Una laptop potente para todas tus necesidades",
        stock: 10
    }
    console.log(Producto.price)
    console.log("Vocales del " + Producto.name + ": " +ShowString(Producto.name))
})