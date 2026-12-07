// Modos de estudio: tarjetas, práctica, repaso de fallos y repaso diario (repetición espaciada).
// Progreso en localStorage "progreso": { "<enunciado>|<verdadera>": { q, box, due, pendiente, seguidos } }
const DIA = 86400000;
const INTERVALOS = [0, 1, 3, 7, 14, 30]; // días de espera por caja (sistema Leitner)
const MODOS = {
    test: 'Examen con tiempo y nota final, como el real.',
    tarjetas: 'Lee la pregunta, piensa la respuesta y gira la tarjeta. Luego di si la sabías.',
    practica: 'Una pregunta cada vez: ves al momento si aciertas. Sin tiempo ni penalización.',
    fallos: 'Solo las preguntas que has fallado en cualquier modo. Salen de la lista tras 2 aciertos seguidos.',
    espaciada: 'Lo que toca repasar hoy en el tema elegido, más preguntas nuevas. Lo que dominas vuelve cada vez más tarde.'
};
let modo = 'test';
let sesion = null; // { cola, i, ok, ko, racha, respondida }

const claveDe = q => q.enunciado.trim() + '|' + q.verdadera;
const leerProgreso = () => JSON.parse(localStorage.getItem('progreso')) || {};

// lista: [[pregunta, acierto], ...] — se guarda en bloque para no reescribir localStorage por pregunta
function registrarResultados(lista) {
    const p = leerProgreso();
    const ahora = Date.now();
    for (const [q, acierto] of lista) {
        const e = p[claveDe(q)] ||= { q, box: 0, due: ahora, pendiente: false, seguidos: 0 };
        if (acierto) {
            e.box = Math.min(e.box + 1, INTERVALOS.length - 1);
            e.seguidos++;
            if (e.seguidos >= 2) e.pendiente = false;
        } else {
            e.box = 0;
            e.seguidos = 0;
            e.pendiente = true;
        }
        e.due = ahora + INTERVALOS[e.box] * DIA;
    }
    localStorage.setItem('progreso', JSON.stringify(p));
}

function actualizarContadores() {
    const v = Object.values(leerProgreso());
    const ahora = Date.now();
    const fallos = v.filter(e => e.pendiente).length;
    const hoy = v.filter(e => e.due <= ahora).length;
    document.getElementById('badgeFallos').textContent = fallos || '';
    document.getElementById('badgeHoy').textContent = hoy || '';
    return { fallos, hoy };
}

function elegirModo(m) {
    modo = m;
    document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', t.dataset.modo === m));
    document.getElementById('modoDesc').textContent = MODOS[m];
    document.getElementById('campoTiempo').hidden = m !== 'test';
    document.getElementById('campoTema').hidden = m === 'fallos';
    document.getElementById('startTestBtn').textContent = m === 'test' ? 'Comenzar test' : 'Empezar';
}

async function empezar() {
    if (modo === 'test') return startTest();

    const n = parseInt(document.getElementById('numQuestions').value) || 20;
    let cola;
    if (modo === 'fallos') {
        cola = shuffleArray(Object.values(leerProgreso()).filter(e => e.pendiente).map(e => e.q));
        if (!cola.length) return alert('No tienes fallos pendientes. ¡Bien hecho!');
    } else {
        try {
            await loadQuestionsByCategory(document.getElementById('themeSelector').value);
        } catch (err) {
            console.error(err);
            return alert('No se pudieron cargar las preguntas de este tema.');
        }
        cola = [...questions];
        if (modo === 'espaciada') {
            const p = leerProgreso();
            const ahora = Date.now();
            const tocan = shuffleArray(cola.filter(q => p[claveDe(q)]?.due <= ahora));
            const nuevas = shuffleArray(cola.filter(q => !p[claveDe(q)]));
            cola = [...tocan, ...nuevas]; // primero lo que toca repasar, luego nuevas
            if (!cola.length) return alert('Nada que repasar hoy en este tema. Vuelve mañana o elige otro.');
        } else {
            shuffleArray(cola);
        }
    }
    sesion = { cola: cola.slice(0, n), i: 0, ok: 0, ko: 0, racha: 0, respondida: false };
    document.getElementById('study').classList.remove('hidden');
    window.scrollTo(0, 0);
    pintar();
}

function pintar() {
    const s = sesion;
    const q = s.cola[s.i];
    const cabecera = `
        <div class="study-head">
            <span>${s.i + 1} / ${s.cola.length}</span>
            <span class="ok">✔ ${s.ok}</span>
            <span class="bad">✘ ${s.ko}</span>
            ${s.racha >= 3 ? `<span class="streak">🔥 ${s.racha} seguidas</span>` : ''}
            <button class="btn btn-ghost btn-sm" onclick="terminarSesion()">Salir</button>
        </div>
        <div class="bar"><span style="width:${s.i / s.cola.length * 100}%"></span></div>`;

    const el = document.getElementById('study');
    if (modo === 'tarjetas') {
        el.innerHTML = cabecera + `
            <button class="flashcard" id="flashcard" onclick="girar()" aria-label="Girar tarjeta">
                <span class="flash-inner">
                    <span class="flash-face flash-front"><small>Pregunta</small>${q.enunciado}</span>
                    <span class="flash-face flash-back"><small>Respuesta correcta</small>${q.respuestas[q.verdadera - 1]}</span>
                </span>
            </button>
            <p class="hint" id="hint">Pulsa la tarjeta o la barra espaciadora para ver la respuesta</p>
            <div class="actions grade hidden" id="grade">
                <button class="btn btn-bad" onclick="responder(false)">No la sabía <kbd>1</kbd></button>
                <button class="btn btn-primary" onclick="responder(true)">La sabía <kbd>2</kbd></button>
            </div>`;
    } else {
        el.innerHTML = cabecera + `
            <div class="question">
                <p>${q.enunciado}</p>
                <ul>${q.respuestas.map((r, idx) => `
                    <li><button class="option opt-btn" onclick="elegir(${idx + 1})"><kbd>${idx + 1}</kbd><span>${r}</span></button></li>`).join('')}
                </ul>
                <div id="feedback" aria-live="polite"></div>
            </div>`;
    }
}

function girar() {
    document.getElementById('flashcard').classList.add('flipped');
    document.getElementById('grade').classList.remove('hidden');
    document.getElementById('hint').classList.add('hidden');
}

function elegir(n) {
    if (sesion.respondida) return;
    sesion.respondida = true;
    const q = sesion.cola[sesion.i];
    const ok = n === q.verdadera;
    document.querySelectorAll('.opt-btn').forEach((b, idx) => {
        b.disabled = true;
        if (idx + 1 === q.verdadera) b.classList.add('is-correct');
        else if (idx + 1 === n) b.classList.add('is-wrong');
    });
    anotar(ok);
    document.getElementById('feedback').innerHTML = `
        <p class="fb ${ok ? 'ok' : 'bad'}">${ok ? '¡Correcto!' : 'Incorrecto'}</p>
        <button class="btn btn-primary" id="nextBtn" onclick="siguiente()">Siguiente <kbd>Enter</kbd></button>`;
    document.getElementById('nextBtn').focus();
}

function responder(ok) {
    anotar(ok);
    siguiente();
}

function anotar(ok) {
    if (ok) { sesion.ok++; sesion.racha++; } else { sesion.ko++; sesion.racha = 0; }
    registrarResultados([[sesion.cola[sesion.i], ok]]);
}

function siguiente() {
    sesion.respondida = false;
    sesion.i++;
    if (sesion.i < sesion.cola.length) pintar(); else resumen();
}

function resumen() {
    const s = sesion;
    sesion = null; // corta los atajos de teclado
    const total = s.ok + s.ko;
    const pct = total ? Math.round(s.ok / total * 100) : 0;
    const { fallos } = actualizarContadores();
    document.getElementById('study').innerHTML = `
        <h2>Sesión terminada</h2>
        <div class="score">
            <span class="score-value ${pct >= 50 ? 'pass' : 'fail'}">${pct}%</span>
            <span class="score-label">de aciertos</span>
        </div>
        <div class="stats">
            <div class="stat ok"><strong>${s.ok}</strong><span>Aciertos</span></div>
            <div class="stat bad"><strong>${s.ko}</strong><span>Fallos</span></div>
            <div class="stat"><strong>${fallos}</strong><span>Fallos pendientes (total)</span></div>
        </div>
        <div class="actions"><button class="btn btn-primary" onclick="terminarSesion()">Volver al inicio</button></div>`;
    showCatGif(pct >= 50);
}

function terminarSesion() {
    sesion = null;
    const el = document.getElementById('study');
    el.innerHTML = '';
    el.classList.add('hidden');
    hideCatGif();
    actualizarContadores();
    window.scrollTo(0, 0);
}

document.addEventListener('keydown', e => {
    if (!sesion || e.target.matches('input, select')) return;
    if (modo === 'tarjetas') {
        const card = document.getElementById('flashcard');
        if (e.key === ' ') { e.preventDefault(); girar(); }
        else if (card.classList.contains('flipped') && (e.key === '1' || e.key === '2')) responder(e.key === '2');
    } else if (/^[1-4]$/.test(e.key)) {
        elegir(+e.key);
    } else if (e.key === 'Enter' && sesion.respondida) {
        e.preventDefault(); // evita que el Enter también "pulse" el botón y salte dos preguntas
        siguiente();
    }
});

document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => elegirModo(t.dataset.modo)));
elegirModo('test');
actualizarContadores();
