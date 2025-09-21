let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento (elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    if (elementoHTML) {
        elementoHTML.innerHTML = texto;
    }
    return;
}

function verificarIntento(){
    let numeroDeUsusario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroDeUsusario === numeroSecreto){
        asignarTextoElemento('.texto__parrafo', `¡Felicidades! Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        document.getElementById('valorUsuario').setAttribute('disabled', true); // Deshabilita input
    } else {
        // El usuario no acertó
        if (numeroDeUsusario > numeroSecreto){
            asignarTextoElemento('.texto__parrafo', 'El número secreto es menor');
        } else {
            asignarTextoElemento('.texto__parrafo', 'El número secreto es mayor');
        }
    }
    intentos++;
    if (intentos > numeroMaximo) {
        asignarTextoElemento('.texto__parrafo', 'Ya se sortearon todos los números posibles');
        document.getElementById('valorUsuario').setAttribute('disabled', true);
        document.getElementById('reiniciar').removeAttribute('disabled');
        return;
    }
    limpiarcaja();
}

function limpiarcaja(){
    document.querySelector('#valorUsuario').value = '';
}




function generarNumeroSecreto() {
    let numeroGenerado;
    do {
        numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    } while (listaNumerosSorteados.includes(numeroGenerado));
    listaNumerosSorteados.push(numeroGenerado);
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // si ya sorteamos todos los números
    if (listaNumerosSorteados.length === numeroMaximo) {
        asignarTextoElemento('.texto__parrafo', 'Ya se sortearon todos los números posibles.');
    }
    return numeroGenerado;
}

// NOTA: Las siguientes funciones NO deben estar dentro de generarNumeroSecreto
function CondicionesIniciales(){
    asignarTextoElemento('.container__texto h1', 'Juego del número secreto');
    asignarTextoElemento('.texto__parrafo', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    limpiarcaja();
    document.getElementById('reiniciar').setAttribute('disabled', true); // Deshabilita el botón primero
    document.getElementById('valorUsuario').removeAttribute('disabled'); // Habilita input
    CondicionesIniciales(); // Luego reinicia el juego
}

CondicionesIniciales();

