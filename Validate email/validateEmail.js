// el ^ y $ es para indicar que todo el string debe cumplir con el formato, no solo una parte
// el [^\s@]+ es para indicar que debe haber al menos un caracter antes del @, y que no puede ser un espacio o un @
// el @ es para indicar que debe haber un @
// el [^\s@]+ es para indicar que debe haber al menos un caracter después del @, y que no puede ser un espacio o un @
// el \. es para indicar que debe haber un punto después del @, y el [^\s@]+ es para indicar que debe haber al menos un caracter después del punto, y que no puede ser un espacio o un @


const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateEmail = () => {
    // Obtener el valor del input de email y el div donde se mostrara el resultado
    const emailInput = document.getElementById('email').value;
    const resultDiv = document.getElementById('result');

    // Validar el email usando la expresion regular
    if (regex.test(emailInput)) {
        resultDiv.textContent = 'Email valido';
        resultDiv.style.color = 'green';
    } else {
        resultDiv.textContent = 'Email invalido';
        resultDiv.style.color = 'red';
        
    }

}

// Agregar el evento click al boton para validar el email
const btnValidateEmail = document.getElementById('btnValidateEmail');
btnValidateEmail.addEventListener('click', validateEmail);