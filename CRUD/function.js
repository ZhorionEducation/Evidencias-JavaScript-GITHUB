let products = [];
let countProducts = 0;

const createProduct = ()=>{
    const name = document.getElementById('nameProduct').value;
    const price = document.getElementById('priceProduct').value;
    countProducts++
    const newProduct = {
        id:  countProducts,
        name: name,
        price: price
    };

    // Añadimos producto al array
    products.push(newProduct);
}

const listAllProducts = ()=>{
    // console.log(products);
    // recorremos el array de productos para mostrarlo
    let body = '';
    products.forEach(element => {
        // a la variable body le añadimos html para generar los elementos que estan dentro del array
        body+= '<tr>' +
               '<td>' + element.id + '</td>' +
               '<td>' + element.name + '</td>' +
               '<td>' + element.price + '</td>' +
               '</tr>';

    });

    document.getElementById('result').innerHTML = body;
}

//Agarramos el boton que hara crear
const btnCreate = document.getElementById('create');
//una vez agarrado el boton añadimos un evento de click que llamara la funcion que necesitamos
btnCreate.addEventListener('click', ()=>{
    createProduct();
    listAllProducts();
})