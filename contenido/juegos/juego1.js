// [español, chatino]
const frutas = [
    ['Aguacate', 'Lyisu̱'],
    ['Caña', 'Lyijia'],
    ['Chilacayota', 'Chojo-nkuilyaa'],
    ['Coco', 'Ngää'],
    ['Mamey', "Kela'"],
    ['Melón', 'Melö'],
    ['Naranja', 'Ntsëë-chinyä'],
    ['Piña', "Ngutyitsu'"],
    ['Sandía', 'Chojo-peru'],
    ['Tuna', "Chundi'"],
    ['Calabaza', 'Chojo'],
    ['Chayote', 'Ntsakua'],
    ['Ciruela', 'Ntsatë'],
    ['Durazno', "Nchi'yú-kitsä'"],
    ['Mandarina', 'Mandarinä'],
    ['Nanche', 'Ndachi'],
    ['Papaya', 'Payaa'],
    ['Plátano', "Ngo'o"],
    ['Tamarindo', "Ua'a-jlya"]
];

const PAREJAS = 6;
const tablero = document.getElementById('tablero');
const marcador = document.getElementById('marcador');

let abiertas = [];
let encontradas = 0;
let intentos = 0;
let espera;

function mezclar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function actualizarMarcador() {
    marcador.textContent = encontradas === PAREJAS
        ? `¡Muy bien! Terminaste en ${intentos} intentos.`
        : `Parejas: ${encontradas} de ${PAREJAS} · Intentos: ${intentos}`;
}

function iniciar() {
    clearTimeout(espera);
    abiertas = [];
    encontradas = 0;
    intentos = 0;
    tablero.innerHTML = '';

    const cartas = mezclar(frutas).slice(0, PAREJAS).flatMap(([espanol, chatino]) => [
        { id: espanol, texto: espanol },
        { id: espanol, texto: chatino }
    ]);

    mezclar(cartas).forEach(carta => {
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'carta';
        boton.textContent = '?';
        boton.dataset.id = carta.id;
        boton.dataset.texto = carta.texto;
        boton.addEventListener('click', () => voltear(boton));
        tablero.appendChild(boton);
    });

    actualizarMarcador();
}

function voltear(carta) {
    if (abiertas.length === 2 || carta.classList.contains('volteada')) return;

    carta.classList.add('volteada');
    carta.textContent = carta.dataset.texto;
    abiertas.push(carta);
    if (abiertas.length < 2) return;

    intentos++;
    const [a, b] = abiertas;

    if (a.dataset.id === b.dataset.id) {
        a.classList.add('encontrada');
        b.classList.add('encontrada');
        encontradas++;
        abiertas = [];
    } else {
        espera = setTimeout(() => {
            abiertas.forEach(c => {
                c.classList.remove('volteada');
                c.textContent = '?';
            });
            abiertas = [];
        }, 1200);
    }
    actualizarMarcador();
}

document.getElementById('btnReiniciar').addEventListener('click', iniciar);
iniciar();