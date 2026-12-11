

//window.alert("hola mundo")



// =========================================================================
// BLOC 1: PRIMERS CONTACTES (SENSE VARIABLES)
// =========================================================================

// TASCA 1: Finestra emergent (alert)
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
    window.alert("hola mundo");

}

// TASCA 2: Escriure un missatge fix a la consola
btnT2.addEventListener('click', executarTasca2);

function executarTasca2() {
    console.log("Hola món");

}

// TASCA 3: Modificar text del DOM directament
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
    outT3.textContent = "Hola món";

}

// TASCA 4: Operació matemàtica directa al DOM
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {
    outT4.textContent = 15 + 27;

}

// TASCA 5: Buidar un element del DOM
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {
    outT5.textContent = "";

}

// TASCA 6: Canviar propietat CSS directa (.style)
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {
    outT6.style.backgroundColor = "yellow";

}


// =========================================================================
// BLOC 2: VARIABLES, TIPUS I LECTURA D'INPUTS
// =========================================================================

// TASCA 7: Crear una variable (const) i mostrar-la al DOM
btnT7.addEventListener('click', executarTasca7);

function executarTasca7() {
    const nom = "Alejandro";
    outT7.textContent = nom;

}

// TASCA 8: Variable que canvia (let) - Comptador de clics
let comptador = 0;

btnT8.addEventListener('click', executarTasca8);

function executarTasca8() {
    comptador = comptador + 1;
    outT8.textContent = "Clics: " + comptador;

}

// TASCA 9: Llegir una variable del DOM i mostrar-la al DOM
btnT9.addEventListener('click', executarTasca9);

function executarTasca9() {
    let text = inT9.value;
    outT9.textContent = text;

}

// TASCA 10: Llegir una variable i treure-la per consola
btnT10.addEventListener('click', executarTasca10);

function executarTasca10() {
    let missatge = inT10.value;
    console.log(missatge);

}

// TASCA 11: Llegir una variable del DOM i mostrar el seu tipus
btnT11.addEventListener('click', executarTasca11);

function executarTasca11() {
    let valor = inT11.value;
    outT11.textContent = typeof valor;

}

// TASCA 12: Llegir del DOM, convertir a número i mostrar nou tipus
btnT12.addEventListener('click', executarTasca12);

function executarTasca12() {
    let numero = Number(inT12.value);
    outT12.textContent = typeof numero;

}

// TASCA 13: Llegir dues variables del DOM, sumar-les i mostrar resultat
btnT13.addEventListener('click', executarTasca13);

function executarTasca13() {
    let numero1 = Number(inT13A.value);
    let numero2 = Number(inT13B.value);

    outT13.textContent = numero1 + numero2;

}


// =========================================================================
// BLOC 3: CONDICIONALS (PRESA DE DECISIONS)
// =========================================================================

// TASCA 14: Llegir edat i dir si és major o menor d'edat
btnT14.addEventListener('click', executarTasca14);

function executarTasca14() {
    let edat = Number(inT14.value);

    if (edat >= 18) {
        outT14.textContent = "Ets major d'edat";
    } else {
        outT14.textContent = "Ets menor d'edat";
    }

}

// TASCA 15: Endevina el número secret (Igualtat estricte ===)
btnT15.addEventListener('click', executarTasca15);

function executarTasca15() {
    let numero = Number(inT15.value);

    if (numero === 3) {
        outT15.textContent = "Has encertat!";
    } else {
        outT15.textContent = "No has encertat!";
    }

}

// TASCA 16: Llegir any de naixement i indicar generació
btnT16.addEventListener('click', executarTasca16);

function executarTasca16() {
    let any = Number(inT16.value);

    if (any >= 2013) {
        outT16.textContent = "Generació Alfa";
    } else if (any >= 1997) {
        outT16.textContent = "Generació Z";
    } else if (any >= 1981) {
        outT16.textContent = "Generació Millennial";
    } else if (any >= 1965) {
        outT16.textContent = "Generació X";
    } else {
        outT16.textContent = "Baby Boomers";
    }

}


// =========================================================================
// BLOC 4: BUCLES I ITERACIONS
// =========================================================================

// TASCA 17: Compte enrere per consola amb bucle for clàssic
btnT17.addEventListener('click', executarTasca17);

function executarTasca17() {
    let numero = inT17.value;

    for (let i = numero; i >= 0; i--) {
        console.log(i);
    }

    

}

// TASCA 18: Compte enrere per consola amb for...in i rang creat
btnT18.addEventListener('click', executarTasca18);

function executarTasca18() {
    let numero = Number(inT18.value);
    let rang = [];

    for (let i = numero; i >= 0; i--) {
        rang.push(i);
    }

    for (let i in rang) {
        console.log(rang[i]);
    }

}

// TASCA 19: Compte enrere al DOM sense setInterval
btnT19.addEventListener('click', executarTasca19);

function executarTasca19() {
    let numero = Number(inT19.value);
    let resultat = "";

    for (let i = numero; i >= 0; i--) {
        resultat = resultat + i + " ";
    }

    outT19.textContent = resultat;

}
