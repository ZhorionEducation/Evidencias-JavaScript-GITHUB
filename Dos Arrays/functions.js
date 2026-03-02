const ProductsPrices=() =>{
    // Creamos dos array con productos y precios
    // Const porque no vamos a modificar los arrays, solo a leerlos
    const products = ["Laptop", "Smartphone", "Tablet", "Headphones", "Smartwatch"];
    const prices = [999.99, 499.99, 299.99, 199.99, 149.99];

    for (let i in products){
        console.log("Producto: " + products[i] + " - Precio: $" + prices[i]);
        document.getElementById("tableProductos").innerHTML += "<tr><td>" + products[i] + "</td><td>$" + prices[i] + "</td></tr>";
    }
}

ProductsPrices();
