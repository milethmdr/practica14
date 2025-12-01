import readline from "readline"

 const rl=readline.createInterface({
     input:process.stdin,
     output:process.stdout

});
// 1. Juego: "El Duelo de Matemáticas"
// function generarNumero(nivel) {
//     switch (nivel) {
//         case "facil": return Math.floor(Math.random() * 10) + 1; 
//         case "medio": return Math.floor(Math.random() * 50) + 1;  
//         case "dificil": return Math.floor(Math.random() * 100) + 1;
//         default: return Math.floor(Math.random() * 10) + 1;
//     }
// }

// function generarOperacion(nivel) {
//     const operaciones = ["+", "-", "*", "/"];
//     const op = operaciones[Math.floor(Math.random() * operaciones.length)];
//     let a = generarNumero(nivel);
//     let b = generarNumero(nivel);

//     if (op === "/") {
//         b = b === 0 ? 1 : b;
//         a = a * b;
//     }

//     let resultado;
//     switch (op){
//         case "+": resultado = a + b; break;
//         case "-": resultado = a - b; break;
//         case "*": resultado = a * b; break;
//         case "/": resultado = a / b; break;
//     }

//     return { pregunta: `${a} ${op} ${b}`, respuesta: resultado };
// }

// function iniciarJuego(nivel) {
//     let puntos = [0, 0]; 
//     let rachas = [0, 0];
//     let turno = 0;
//     let preguntasPorJugador = 5;
//     let totalPreguntas = preguntasPorJugador*2;
//     let contadorPreguntas = 0;

//     function hacerPregunta() {
//         if (contadorPreguntas < totalPreguntas){
//             const jugador = turno % 2;
//             const { pregunta, respuesta }=generarOperacion(nivel);

//             rl.question(`Jugador ${jugador + 1}, resuelva: ${pregunta} = `, (entrada) => {
//                 const valor = parseFloat(entrada);

//                 if (valor === respuesta) {
//                     console.log("Es Correcto");
//                     puntos[jugador] += 10;
//                     rachas[jugador]++;
//                     if (rachas[jugador] === 3) {
//                         console.log("Tiene racha de 3 aciertos");
//                         puntos[jugador] += 5;
//                         rachas[jugador] = 0;
//                     }
//                 } else {
//                     console.log(`Incorrecto. La respuesta era ${respuesta}`);
//                     rachas[jugador] = 0;
//                 }

//                 turno++;
//                 contadorPreguntas++;
//                 hacerPregunta();
//             });
//         } else {
//             console.log("\n Resultados Finales");
//             console.log(`Jugador 1: ${puntos[0]} puntos`);
//             console.log(`Jugador 2: ${puntos[1]} puntos`);

//             if (puntos[0] > puntos[1]) {
//                 console.log("Jugador 1 esganador");
//             } else if (puntos[1] > puntos[0]) {
//                 console.log("Jugador 2 es ganador");
//             } else {
//                 console.log("Empate");
//             }
//             rl.close();
//         }
//     }

//     hacerPregunta();
// }

// function menu() {
//     console.log("\n El Duelo de Matemáticas");
//     console.log("Seleccione nivel de dificultad que desea:");
//     console.log("1. Fácil");
//     console.log("2. Medio");
//     console.log("3. Difícil");

//     rl.question("Opción: ", (opcion) =>{
//         switch (opcion){
//             case "1": iniciarJuego("facil"); break;
//             case "2": iniciarJuego("medio"); break;
//             case "3": iniciarJuego("dificil"); break;
//             default:
//                 console.log("esto es inválido");
//                 menu();
//                 break;
//         }
//     });
// }

// menu();


// 2. Juego: "Adivina la Secuencia"
function generarSecuencia() {
    let secuencia = [];
    for (let i = 0; i < 4; i++) {
        secuencia.push(Math.floor(Math.random() * 9) + 1);
    }
    return secuencia;
}

function validarEntrada(entrada) {
    const numeros = entrada.split("").map(n => parseInt(n));
    if (numeros.length !== 4 || numeros.some(isNaN) || numeros.some(n => n < 1 || n > 9)) {
        return null;
    }
    return numeros;
}

function compararSecuencia(secreta, intento) {
    let pistas = [];
    for (let i = 0; i < secreta.length; i++) {
        if (intento[i] === secreta[i]) {
            pistas.push("Número correcto en posición correcta");
        } else if (secreta.includes(intento[i])) {
            pistas.push("Número correcto en posición incorrecta");
        } else {
            pistas.push("Número no está en la secuencia");
        }
    }
    return pistas;
}

function iniciarJuego() {
    const secreta = generarSecuencia();
    let intentos = 0;
    const maxIntentos = 10;
    const inicioTiempo = Date.now();

    console.log("\n Juego: Adivina la Secuencia");
    console.log("Debes adivinar la secuencia secreta de 4 números (1-9).");
    console.log("Tienes 10 intentos.Suerte\n");

    function turno() {
        if (intentos < maxIntentos){
            rl.question(`Intento ${intentos + 1}: Ingrese 4 números (ejemplo: 1234): `, (entrada) => {
                const intento = validarEntrada(entrada);
                if (!intento) {
                    console.log("Debe ser exactamente 4 números entre 1 y 9");
                    turno();
                    return;
                }

                intentos++;
                if (intento.join("") === secreta.join("")){
                    const tiempo = ((Date.now() - inicioTiempo) / 1000).toFixed(2);
                    console.log(`Es Correcto y has adivinado la secuencia en ${intentos} intentos y ${tiempo} segundos.`);
                    rl.close();
                } else {
                    const pistas = compararSecuencia(secreta, intento);
                    console.log("Pistas:");
                    pistas.forEach(p => console.log(p));
                    turno();
                }
            });
        } else {
            console.log("\n Has perdido. La secuencia secreta era:", secreta.join(""));
            rl.close();
        }
    }

    turno();
}

iniciarJuego();