// variables de expresion regular para validar
const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const regexNombre = /^[A-Za-z\s]+$/;
const regexTelefono = /^\d{10}$/;
const regexContra = /^(?=.*\d).{8,}$/

// eliminar el mensaje de error al escribir en el input
const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('input', () => {
        // nextElementSibling es para obtener el elemento siguiente al input, en este caso el mensaje de error, y si existe y tiene la clase 'error-msg' se elimina
        const error = input.nextElementSibling;
        if (error && error.classList.contains('error-msg')) {
            error.remove();
        }
        // si el input esta vacio se quita el borde rojo o verde
        const value = input.value.trim();
        if (value === '') {
            input.style.borderColor = '';
            return;
        }

        let isValidField = false;
        // validacion de cada campo usando las expresiones regulares al escribir en el input
        if (input.id === 'email') isValidField = regexEmail.test(value);
        if (input.id === 'nombre') isValidField = regexNombre.test(value);
        if (input.id === 'telefono') isValidField = regexTelefono.test(value);
        if (input.id === 'password') isValidField = regexContra.test(value);
        // pintar el borde del input de verde si es valido o rojo si no es valido (el ? es un operador ternario que asigna el valor dependiendo de la condicion)
        input.style.borderColor = isValidField ? 'green' : 'red';
    });
});

// funcion para mostrar el mensaje de error debajo del input 
const showError = (inputId, message) => {
    const input = document.getElementById(inputId);
    const error = document.createElement('p');
    // le asigna una clase para poder darle estilos
    error.className = 'error-msg';
    error.textContent = message;
    error.style.color = 'red';
    error.style.margin = '4px 0 8px 0';

    // lo inserta despues de cada input
    input.insertAdjacentElement('afterend', error);
};

// funcion para validar el formulario
const validateForm = () => {
    // obtener los valores de los inputs
    const emailInput = document.getElementById('email').value;
    const nombreInput = document.getElementById('nombre').value;
    const telefonoInput = document.getElementById('telefono').value;
    const contraInput = document.getElementById('password').value;


    let isValid = true;
    // validacion de cada campo usando las expresiones regulares al darle submit al formulario
    if (!regexEmail.test(emailInput)) {
        // pintar el input de rojo y mostrar el mensaje de error debajo del input
        showError('email', 'Email inválido');
        isValid = false;
        
    }

    if (!regexNombre.test(nombreInput)) {
        showError('nombre', 'El nombre solo puede contener letras y espacios');
        isValid = false;
        
    }

    if (!regexTelefono.test(telefonoInput)) {
        showError('telefono', 'El teléfono debe contener exactamente 10 dígitos numericos');
        isValid = false;
        
    }

    if (!regexContra.test(contraInput)) {
        showError('password', 'La contraseña debe tener al menos 8 caracteres y contener al menos un número');
        isValid = false;
        
    }

    // if (!isValid) {
    //     // evitar que el formulario se envie si hay un error en la validacion
    //     event.preventDefault();
    // }
    return isValid;

}

// agregar el evento submit al formulario para validar los campos y luego agregar los registros a la tabla si la validacion es correcta
const form = document.getElementById('registroForm');
const tableBody = document.getElementById('registerAdd');
form.addEventListener('submit', (event) => {
    // como los datos son en nube evitamos recargar
    event.preventDefault();
    // si la validacion es correcta se agrega el registro a la tabla
    // if (event.defaultPrevented) return;
    // este if !validateForm() es por si la validacion es incorrecta, entonces se detiene la ejecucion de la funcion y no se agrega el registro a la tabla
    if (!validateForm()) return;
    const emailInput = document.getElementById('email').value;
    const nombreInput = document.getElementById('nombre').value;
    const telefonoInput = document.getElementById('telefono').value;
    const contraInput = document.getElementById('password').value;
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td>${emailInput}</td>
        <td>${nombreInput}</td>
        <td>${telefonoInput}</td>
        <td>${contraInput}</td>
    `;
    tableBody.appendChild(newRow);
    // limpiar los campos del formulario despues de agregar el registro a la tabla
    form.reset();
});

