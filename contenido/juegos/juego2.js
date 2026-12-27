// [español, chatino]
const animales = [
    ['Águila', "Kue'ya"],
    ['Armadillo', "Kukuë'"],
    ['Becerro', "Mbee'"],
    ['Búho', 'Kukö'],
    ['Burro', 'Lyeshtyä'],
    ['Calandria', "Kuii'"],
    ['Cangrejo', "Kue'-sukua'"],
    ['Chacal', 'Kutunü'],
    ['Charal', 'Suku'],
    ['Codorniz', 'Kuichëë'],
    ['Conejo', 'Kuichi̱'],
    ['Coyote', "Kueta'"],
    ['Ardilla', 'Kuañö'],
    ['Avestruz', 'Pii'],
    ['Borrego', 'Orregu'],
    ['Burraca', "Lusu'"],
    ['Caballo', 'kuayu'],
    ['Camarón', "Kue'-kela"],
    ['Cerdo', "Kue'"],
    ['Chango', 'Machë'],
    ['Chivo', 'Tentsu'],
    ['Colibrí', "Tseyu'"],
    ['Cotorra', "Saa'"],
    ['Cuervo', 'Kyeká']
];

const TOTAL = 10;
const progreso = document.getElementById('progreso');
const pregunta = document.getElementById('pregunta');
const opciones = document.getElementById('opciones');
const resultado = document.getElementById('resultado');
const btnSiguiente = document.getElementById('btnSiguiente');

let ronda, actual, aciertos;

function mezclar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function iniciar() {
    ronda = mezclar(animales).slice(0, TOTAL);
    actual = 0;
    aciertos = 0;
    mostrarPregunta();
}

function mostrarPregunta() {
    const [espanol, correcta] = ronda[actual];
    progreso.textContent = `Pregunta ${actual + 1} de ${TOTAL}`;
    pregunta.textContent = espanol;
    resultado.textContent = '';
    btnSiguiente.hidden = true;
    opciones.innerHTML = '';

    const otras = mezclar(animales.filter(a => a[1] !== correcta)).slice(0, 2).map(a => a[1]);

    mezclar([correcta, ...otras]).forEach(texto => {
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'opcion';
        boton.textContent = texto;
        boton.addEventListener('click', () => responder(boton, correcta));
        opciones.appendChild(boton);
    });
}

function responder(elegido, correcta) {
    Array.from(opciones.children).forEach(boton => {
        boton.disabled = true;
        if (boton.textContent === correcta) boton.classList.add('correcta');
    });

    if (elegido.textContent === correcta) {
        aciertos++;
        resultado.textContent = '¡Correcto!';
    } else {
        elegido.classList.add('incorrecta');
        resultado.textContent = `Casi. Se dice: ${correcta}`;
    }

    btnSiguiente.textContent = actual === TOTAL - 1 ? 'Ver resultado' : 'Siguiente';
    btnSiguiente.hidden = false;
}

btnSiguiente.addEventListener('click', () => {
    if (actual === TOTAL) return iniciar();

    actual++;
    if (actual < TOTAL) return mostrarPregunta();

    progreso.textContent = '';
    pregunta.textContent = `Acertaste ${aciertos} de ${TOTAL}`;
    opciones.innerHTML = '';
    resultado.textContent = '';
    btnSiguiente.textContent = 'Jugar otra vez';
});

iniciar();