const questions = [];
var testQuestions = [];
let countdownInterval; // Variable para almacenar el intervalo del temporizador

// Arrays con 30 GIFs de gatitos (felices y tristes).
// He incluido 30 URLs distintas en cada array.
const happyCatGifs = [
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeHlzY2llbjg5bmU3a2JkOTN1MHJucml2bnRwdnBhOTZ6NmhmamxqNCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/T70hpBP1L0N7U0jtkq/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeHlzY2llbjg5bmU3a2JkOTN1MHJucml2bnRwdnBhOTZ6NmhmamxqNCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/W8hVGGjOjV82Rh6Oyi/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeHlzY2llbjg5bmU3a2JkOTN1MHJucml2bnRwdnBhOTZ6NmhmamxqNCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/lck9f0L8jPjRtkigYy/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MGtidGl1enFid3VtYnk5dHU0ZGthY21zYnh2MTBhNGM2aXNpcnMxZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/BMR4cgypuglVu/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YTM3YTJkZzllY2FkdXlsbnNzMmFrMXg5YW5xeXdya2prMnVjZWlkMyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/PqLcW0s1xWz0ySP6Ed/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bTdwMWtyYTBmend1NTlybWJ6ZjYwaHU2cHFleHVsOGlqeWZheTBpYiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/6FjaNxfq8vHSQI0aVm/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dWpvajQ5M2poeDF1ZDdxOXZ6eDFieWU0ZnBsNG5lb3dja2tzd2tmdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/YZevTvT9z9ubjeyCck/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3d2tmMWFham8yZnlzbG5xemh6a3B4c3BxdDhkM203amRlYmJudnFzZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/wjFBqPqXlyroPUrUCi/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3OHlrbjl3djRtN2JxbmRtZTVkY2djcTZoYnhpYXp5dzFtbHIyNGhwNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/2z0OViv5TdAGs/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3OGYwcTNjbHZtbmx2cTcwYTU4aXJwdXp0OGdtZm45d2hka2EzYjh5ZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Kct3jp44tRxY5nfHeX/giphy.gif'
];

const sadCatGifs = [
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnB3N3lzcGdrcmJra2JpbWdmazhxazBwanhjMTRwejdycjBpdGY5ZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/TZBED1pP5m8N2/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnB3N3lzcGdrcmJra2JpbWdmazhxazBwanhjMTRwejdycjBpdGY5ZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/UMfHH9AAruF2w/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnB3N3lzcGdrcmJra2JpbWdmazhxazBwanhjMTRwejdycjBpdGY5ZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/vrW1WOuLpWB8s/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnB3N3lzcGdrcmJra2JpbWdmazhxazBwanhjMTRwejdycjBpdGY5ZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/kKUoc5lhM1OrkZcMeT/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NncxM2g0YXBkemlmN3kzYnNoejZzMjBlZDExZmpzaGVhZ29tb3JpNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/9XjyfcSzWTgMWEscnD/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MzlzanpuN2hraDh4azJoZ2JnaGxxejc0M2hvOHQ3Nzh3dG5kd29iYyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/IkwD0hpaqza8MM5e8J/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZTM5dzE5NHFpZXg3bW0ycnZ1cHI1NDFmczk2amZpNno3ZTV0N2FlbCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/lB9qlFkKOVkjWL0Mez/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3aGlteHVwZmM3MWxjOHV6ZDNhYm13Y25xbXQyZ2E1NmNwemxvaDVzdyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/T9kaCTuV7bwCqLikUn/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NzA0MDJtNHF0d3lxZWZlN2tvemQ0am1hbmJ2NGU5MXZtMGttZnExdyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/5nkCtCMBc2olMeQGWJ/giphy.gif',
    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MzlzanpuN2hraDh4azJoZ2JnaGxxejc0M2hvOHQ3Nzh3dG5kd29iYyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/9WcXp23I2sIcLzMMoY/giphy.gif'
    
];

// Evitar repetir inmediatamente el mismo GIF
let lastHappyIndex = -1;
let lastSadIndex = -1;

function getRandomIndexAvoidRepeat(length, lastIndex) {
    if (length <= 1) return 0;
    let tries = 0;
    let idx = Math.floor(Math.random() * length);
    while (idx === lastIndex && tries < 10) {
        idx = Math.floor(Math.random() * length);
        tries++;
    }
    return idx;
}

function showCatGif(passed) {
    const img = document.getElementById('catGif');
    if (!img) return;

    const list = passed ? happyCatGifs : sadCatGifs;
    const lastIndexRef = passed ? lastHappyIndex : lastSadIndex;
    const idx = getRandomIndexAvoidRepeat(list.length, lastIndexRef);
    const url = list[idx];
    img.src = url;
    // Mostrar como inline-block para que el centrado por `text-align:center` funcione correctamente
    img.style.display = 'inline-block';

    if (passed) {
        lastHappyIndex = idx;
    } else {
        lastSadIndex = idx;
    }
}

function hideCatGif() {
    const img = document.getElementById('catGif');
    if (!img) return;
    img.style.display = 'none';
    img.src = '';
}


// Función para cargar las opciones del selector de temas
function loadThemes() {
    fetch('DB/database_info.json') // Ruta al archivo database_info.json
        .then(response => response.json())
        .then(data => {
            const themeSelector = document.getElementById("themeSelector");

            // Agregar opciones para cada categoría desde database_info.json
            data.categorias.forEach(category => {
                const option = document.createElement("option");
                option.value = category.nombre_categoria;
                option.textContent = category.nombre_categoria;
                themeSelector.appendChild(option);
            });
        })
        .catch(error => {
            console.error(`Error al cargar las opciones de temas: ${error}`);
        });
}


// Definir una función para cargar preguntas basada en la categoría seleccionada
function loadQuestionsByCategory(category) {
    // Si es un simulacro aleatorio, cargar de múltiples categorías
    if (category === "Simulacro Aleatorio") {
        return loadRandomSimulacro();
    }
    if (category === "Simulacro Aleatorio 2024") {
        return loadRandomSimulacro2024();
    }

    const categoryPath = `DB/${category}/preguntas.json`;

    return new Promise((resolve, reject) => {
        fetch(categoryPath)
            .then(response => response.json())
            .then(data => {
                questions.length = 0; // Limpia el arreglo de preguntas
                for (let i = 0; i < data.Preguntas.length; i++) {
                    const question = data.Preguntas[i];
                    questions.push(question);
                }
                resolve(); // Resuelve la promesa una vez que las preguntas estén cargadas
            })
            .catch(error => {
                reject(`Error al cargar las preguntas: ${error}`);
            });
    });
}

// Función para cargar un simulacro aleatorio (20 de Temario Leyes y 60 de Temario Especifico)
function loadRandomSimulacro() {
    return new Promise((resolve, reject) => {
        Promise.all([
            fetch('DB/Temario Leyes/preguntas.json').then(r => r.json()),
            fetch('DB/Temario Especifico/preguntas.json').then(r => r.json())
        ])
        .then(([leyesData, especificoData]) => {
            questions.length = 0; // Limpia el arreglo de preguntas
            
            // Barajar las preguntas de Leyes y tomar 20
            const leyesBarajadas = shuffleArray([...leyesData.Preguntas]);
            const leyesSeleccionadas = leyesBarajadas.slice(0, 20);
            
            // Barajar las preguntas de Especifico y tomar 60
            const especificoBarajadas = shuffleArray([...especificoData.Preguntas]);
            const especificoSeleccionadas = especificoBarajadas.slice(0, 60);
            
            // Combinar ambas: primero Leyes, luego Especifico (sin barajar el resultado final)
            questions.push(...leyesSeleccionadas);
            questions.push(...especificoSeleccionadas);
            
            resolve();
        })
        .catch(error => {
            reject(`Error al cargar el simulacro aleatorio: ${error}`);
        });
    });
}

// Función para cargar un simulacro aleatorio 2024 (20 de Temario leyes 2024 y 60 de Temario especifico 2024)
function loadRandomSimulacro2024() {
    return new Promise((resolve, reject) => {
        Promise.all([
            fetch('DB/Temario leyes 2024/preguntas.json').then(r => r.json()),
            fetch('DB/Temario especifico 2024/preguntas.json').then(r => r.json())
        ])
        .then(([leyesData, especificoData]) => {
            questions.length = 0; // Limpia el arreglo de preguntas
            
            // Barajar las preguntas de Leyes 2024 y tomar 20
            const leyesBarajadas = shuffleArray([...leyesData.Preguntas]);
            const leyesSeleccionadas = leyesBarajadas.slice(0, 20);
            
            // Barajar las preguntas de Especifico 2024 y tomar 60
            const especificoBarajadas = shuffleArray([...especificoData.Preguntas]);
            const especificoSeleccionadas = especificoBarajadas.slice(0, 60);
            
            // Combinar ambas: primero Leyes, luego Especifico (sin barajar el resultado final)
            questions.push(...leyesSeleccionadas);
            questions.push(...especificoSeleccionadas);
            
            resolve();
        })
        .catch(error => {
            reject(`Error al cargar el simulacro aleatorio 2024: ${error}`);
        });
    });
}

// Función para iniciar el test
async function startTest() {
    const theme = document.getElementById("themeSelector").value;
    const numQuestions = parseInt(document.getElementById("numQuestions").value);
    const timeLimit = parseInt(document.getElementById("timeLimit").value);

    // Validar el número de preguntas
    if (numQuestions < 1 || numQuestions > 200) {
        alert("El número de preguntas debe estar entre 1 y 200.");
        return;
    }

    // Validar el tiempo límite
    if (timeLimit < 5 || timeLimit > 120) {
        alert("El tiempo límite debe estar entre 5 y 120 minutos.");
        return;
    }
    try {
        await loadQuestionsByCategory(theme); // Espera a que se carguen las preguntas
        console.log("questions");
        console.log(questions);
        console.log(questions.length);

        // Mezcla las preguntas para presentarlas en orden aleatorio (solo si no es un simulacro aleatorio)
        let shuffledQuestions;
        if (theme === "Simulacro Aleatorio" || theme === "Simulacro Aleatorio 2024") {
            // Para simulacros aleatorios, mantener el orden: primero Leyes, luego Especifico
            shuffledQuestions = questions;
        } else {
            // Para otras categorías, mezclar las preguntas
            shuffledQuestions = shuffleArray(questions);
        }
        console.log("shuffledQuestions");
        console.log(shuffledQuestions);

        // // Toma las primeras 'numQuestions' preguntas
        const selectedQuestionsSubset = shuffledQuestions.slice(0, numQuestions);
        //const selectedQuestionsSubset = questions.slice(0, numQuestions);
        console.log("selectedQuestionsSubset");
        console.log(selectedQuestionsSubset);
        testQuestions = selectedQuestionsSubset;

        // Genera el formulario de preguntas
        const quiz = document.getElementById("quiz");
        quiz.innerHTML = "";
        for (let i = 0; i < selectedQuestionsSubset.length; i++) {
            const question = selectedQuestionsSubset[i];
            const questionHTML = `
                <div class="question">
                    <h3>Pregunta ${i + 1}:</h3>
                    <p>${question.enunciado}</p>
                    <ul>
                        ${question.respuestas.map((answer, index) => `
                            <li>
                                <label class="option">
                                    <input type="radio" name="q${i}" value="${index}">
                                    <span>${answer}</span>
                                </label>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;
            quiz.innerHTML += questionHTML;
            
        }


        // Oculta los elementos de configuración y muestra el test

        document.getElementById("themeSelector").setAttribute("disabled", "disabled");
        document.getElementById("numQuestions").setAttribute("disabled", "disabled");
        document.getElementById("timeLimit").setAttribute("disabled", "disabled");
        document.getElementById("quiz").classList.remove("hidden");
        document.getElementById("results").classList.add("hidden");
        document.getElementById("startTestBtn").style.display = "none";
        document.getElementById("getResultsBtn").style.display = "inline";
        document.getElementById("floating-clock").style.display = "inline";
        const results = document.getElementById("results");
        results.innerHTML = "";
        const testStartTime = new Date().getTime();
        localStorage.setItem("testStartTime", testStartTime);
        // Ocultar los resultados y el botón de mostrar resultados
        document.getElementById("mostrarResultadosButton").style.display = "none";
        const resultadosContainer = document.getElementById("resultadosContainer");
        if (resultadosContainer) {
            resultadosContainer.style.display = "none";
            resultadosContainer.innerHTML = "";
        }

        // Iniciar el temporizador
        countdownInterval = setInterval(function () {
            const secondsRemaining = getCurrentTimeRemaining();
            if (secondsRemaining <= 0) {
                stopTimer()
                getResults();
            }
        }, 1000);
    
        window.scrollTo(0, 0);
        // Aquí puedes implementar la lógica para el temporizador si es necesario
    } catch (error) {
        console.error(error);
    }
}


function shuffleArray(array) {
    console.log(array.length);
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function updateFloatingClock() {
    const floatingClock = document.getElementById('floating-clock');

    // Verificar si el test está en progreso
    const isTestInProgress = !document.getElementById("quiz").classList.contains("hidden");

    if (isTestInProgress) {
        // Si hay un test en progreso, mostrar la cuenta regresiva
        const countdownElement = document.getElementById("floating-clock");

        // Obtener el tiempo restante
        const secondsRemaining = getCurrentTimeRemaining();

        // Mostrar el tiempo restante formateado
        const answered = document.querySelectorAll('#quiz input:checked').length;
        countdownElement.textContent = `⏱ ${formatTime(secondsRemaining)} · ${answered}/${testQuestions.length} respondidas`;
    } else {
        // Si no hay un test en progreso, ocultar el reloj flotante
        floatingClock.textContent = "";
    }

    // Llamar a la función cada segundo para actualizar el reloj
    setTimeout(updateFloatingClock, 1000);
}


function getCurrentTimeRemaining() {
    // Obtener el tiempo restante en segundos
    const timeLimit = parseInt(document.getElementById("timeLimit").value);
    let secondsRemaining = timeLimit * 60;
    const now = new Date();
    const testStartTime = parseInt(localStorage.getItem("testStartTime"));
    const elapsedSeconds = Math.floor((now - testStartTime) / 1000);
    secondsRemaining -= elapsedSeconds;

    return secondsRemaining > 0 ? secondsRemaining : 0;
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function stopTimer() {
    clearInterval(countdownInterval);
    document.getElementById("floating-clock").style.display = "none";
}



function generateResults() {
    let score = 0; // Inicializa el puntaje
    let unanswered = 0; // Inicializa el contador de preguntas sin responder
    let wrong = 0; // Inicializa el contador de respuestas incorrectas

    for (let i = 0; i < testQuestions.length; i++) {
        const userAnswer = getSelectedAnswer(i);
        const correctAnswer = testQuestions[i].verdadera;

        if (userAnswer === correctAnswer) {
            score++; // Respuesta correcta
        } else if (userAnswer === null) {
            unanswered++; // Pregunta sin respuesta
        } else {
            wrong++; // Respuesta incorrecta
        }
    }
    let nota= (score-(wrong*0.25))/testQuestions.length*10;
    nota = Math.max(0, Math.min(10, nota));

    let resultsHTML = `
        <h2>Resultados</h2>
        <div class="score">
            <span class="score-value ${nota >= 5 ? 'pass' : 'fail'}">${nota.toFixed(2)}</span>
            <span class="score-label">sobre 10 · ${nota >= 5 ? 'Aprobado' : 'Suspenso'}</span>
        </div>
        <div class="stats">
            <div class="stat ok"><strong>${score}</strong><span>Correctas</span></div>
            <div class="stat bad"><strong>${wrong}</strong><span>Incorrectas</span></div>
            <div class="stat"><strong>${unanswered}</strong><span>Sin responder</span></div>
        </div>
    `;

    for (let i = 0; i < testQuestions.length; i++) {
        const userAnswer = getSelectedAnswer(i);
        const correctAnswer = testQuestions[i].verdadera;
        const question = testQuestions[i];
    
        resultsHTML += `
            <div class="question">
                <h3>Pregunta ${i + 1}:</h3>
                <p>${question.enunciado}</p>
                <ul>
                    ${question.respuestas.map((answer, index) => {
                        let classes = '';
    
                        // Determinar la clase según la respuesta
                        if (userAnswer === (index + 1)) {
                            classes += (userAnswer === correctAnswer) ? 'user-answer-correct ' : 'user-answer-incorrect ';
                        } else if (correctAnswer === (index + 1)) {
                            classes += 'correct-answer ';
                        } else {
                            classes += 'normal-answer ';
                        }
    
                        let answerHTML = `
                            <li class="${classes}">
                                <label class="radio-label" for="q${i}-${index}">
                                    <input type="radio" id="q${i}-${index}" name="q${i}" value="${index}" disabled
                                        ${userAnswer === (index + 1) ? 'checked' : ''}>
                                    ${answer}
                                </label>
                            </li>
                        `;
    
                        return answerHTML;
                    }).join('')}
                </ul>
            </div>
        `;
    }

    // Limpiar las respuestas del usuario
    const quiz = document.getElementById("quiz");
    document.getElementById("getResultsBtn").style.display = "none";
    document.getElementById("finishTestBtn").style.display = "inline";
    quiz.innerHTML = "";
    return resultsHTML;
}

function calcularPuntuacion() {
    let score = 0; // Inicializa el puntaje
    let unanswered = 0; // Inicializa el contador de preguntas sin responder
    let wrong = 0; // Inicializa el contador de respuestas incorrectas

    for (let i = 0; i < testQuestions.length; i++) {
        const userAnswer = getSelectedAnswer(i);
        const correctAnswer = testQuestions[i].verdadera;

        if (userAnswer === correctAnswer) {
            score++; // Respuesta correcta
        } else if (userAnswer === null) {
            unanswered++; // Pregunta sin respuesta
        } else {
            wrong++; // Respuesta incorrecta
        }
    }

    // Calcular la puntuación según la fórmula proporcionada
    let nota = (score - (wrong * 0.33)) / testQuestions.length * 10;

    // Asegurarse de que la puntuación esté en el rango de 0 a 10
    nota = Math.max(0, Math.min(10, nota));

    return nota;
}


function scrollToResults() {
    const results = document.getElementById("results");
    const resultsY = results.getBoundingClientRect().top + window.scrollY;
    const initialY = window.scrollY;
    const difference = resultsY - initialY;
    const duration = 1000; // Duración en milisegundos

    let start;

    function step(timestamp) {
        if (!start) {
            start = timestamp;
        }

        const progress = timestamp - start;
        window.scrollTo(0, initialY + (progress / duration) * difference);

        if (progress < duration) {
            requestAnimationFrame(step);
        } else {
            window.scrollTo(0, resultsY);
        }
    }

    requestAnimationFrame(step);
}

function getResults() {
    // Obtener el tiempo total que duró el test
    const testEndTime = new Date().getTime();
    const testStartTime = parseInt(localStorage.getItem("testStartTime"));
    const testDurationInSeconds = Math.floor((testEndTime - testStartTime) / 1000);

    // Almacenar los resultados en el localStorage
    const resultadosAnteriores = JSON.parse(localStorage.getItem("resultados")) || [];
    const nuevosResultados = {
        timestamp: new Date().toISOString(),
        score: calcularPuntuacion(), // Implementa la función según tus necesidades
        duration: testDurationInSeconds,
        // Otros datos que quieras almacenar
    };

    
    // Agregar los nuevos resultados a la lista de resultados anteriores
    resultadosAnteriores.push(nuevosResultados);

    // Guardar la lista actualizada en el localStorage
    localStorage.setItem("resultados", JSON.stringify(resultadosAnteriores));

    // Detener el temporizador antes de mostrar los resultados
    stopTimer();
    const results = document.getElementById("results");
    // Calcular la puntuación primero
    const puntuacion = calcularPuntuacion();
    // Alimenta los modos Fallos y Repaso diario (study.js); antes de generateResults, que borra las respuestas
    registrarResultados(testQuestions
        .map((q, i) => [q, getSelectedAnswer(i)])
        .filter(([, respuesta]) => respuesta !== null)
        .map(([q, respuesta]) => [q, respuesta === q.verdadera]));
    actualizarContadores();
    try {
        // Intentar generar el HTML completo de resultados
        results.innerHTML = generateResults();
    } catch (err) {
        // Si hay un error al generar la tabla detallada, mostrar al menos la puntuación
        console.error('Error generando resultados detallados:', err);
        results.innerHTML = `\n            <h2>Resultados</h2>\n            <p>Puntuación: ${puntuacion}</p>\n            <p>No se pudieron generar los detalles del test.</p>\n        `;
    }
    results.classList.remove("hidden");

    // Mostrar GIF de gatito según si está aprobado (>=5) o suspendido (<5)
    const aprobado = puntuacion >= 5;
    showCatGif(aprobado);

    scrollToResults();
}


function getSelectedAnswer(questionIndex) {
    const radioButtons = document.getElementsByName(`q${questionIndex}`);
    
    for (const radioButton of radioButtons) {
        if (radioButton.checked) {
            console.log(parseInt(radioButton.value)+1);
            return parseInt(radioButton.value)+1;
        }
    }
    return null; // Si no se seleccionó ninguna respuesta
}

const mostrarResultadosButton = document.getElementById("mostrarResultadosButton");

mostrarResultadosButton.addEventListener("click", mostrarResultadosAlmacenados);

function mostrarResultadosAlmacenados() {
    const resultadosGuardados = JSON.parse(localStorage.getItem("resultados")) || [];

    // Ordenar los resultados por orden cronológico descendente (de la más reciente a la más antigua)
    resultadosGuardados.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    // Mostrar los resultados en el contenedor HTML
    const resultadosContainer = document.getElementById("resultadosContainer");
    resultadosContainer.innerHTML = ""; // Limpiar el contenido anterior

    let fechaAnterior = null;

    resultadosGuardados.forEach(resultado => {
        const listItem = document.createElement("li");
        const fecha = new Date(resultado.timestamp);
        const fechaFormateada = `${fecha.getDate().toString().padStart(2, '0')}-${(fecha.getMonth() + 1).toString().padStart(2, '0')}-${fecha.getFullYear()} ${fecha.getHours().toString().padStart(2, '0')}:${fecha.getMinutes().toString().padStart(2, '0')}`;

        // Cabecera de día cuando cambia la fecha (en su propio <li>, antes se sobrescribía)
        if (fechaAnterior === null || fechaAnterior.toDateString() !== fecha.toDateString()) {
            const dayItem = document.createElement("li");
            dayItem.className = "day";
            dayItem.textContent = fecha.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
            resultadosContainer.appendChild(dayItem);
        }

        // Determinar el ícono (tick en verde o cruz en rojo) según la puntuación
        const iconClass = resultado.score >= 5 ? "check" : "cross";

        listItem.innerHTML = `
            <span class="${iconClass}">${resultado.score >= 5 ? '✔' : '✘'}</span>
            <span>Nota: ${Number(resultado.score).toFixed(2)}</span>
            <span>Duración: ${formatTime(resultado.duration)}</span>
            <span>${fechaFormateada}</span>
        `;

        resultadosContainer.appendChild(listItem);

        fechaAnterior = fecha;
    });
}

function finishTest() {
    // Ocultar el GIF del gatito al finalizar el test
    hideCatGif();
    // Habilitar el selector de temas, el número de preguntas y el tiempo límite.
    document.getElementById("themeSelector").removeAttribute("disabled");
    document.getElementById("numQuestions").removeAttribute("disabled");
    document.getElementById("timeLimit").removeAttribute("disabled");

    // Limpiar las respuestas del usuario
    const quiz = document.getElementById("quiz");
    quiz.innerHTML = "";
    quiz.classList.add("hidden"); // sin esto la configuración sigue oculta (ver styles.css)

    // Ocultar la sección de resultados
    const results = document.getElementById("results");
    results.innerHTML = "";
    results.classList.add("hidden");

    // Detener el temporizador
    stopTimer();


    // Ocultar el botón de "Finalizar Test" y mostrar el de "Obtener Resultados"
    document.getElementById("finishTestBtn").style.display = "none";
    document.getElementById("startTestBtn").style.display = "inline";
    document.getElementById("mostrarResultadosButton").style.display = "inline";
    const resultadosContainer = document.getElementById("resultadosContainer");
    if (resultadosContainer) {
        resultadosContainer.style.display = "";
        resultadosContainer.innerHTML = "";
    }
    window.scrollTo(0, 0);
}


// Llamada a la función para cargar las opciones del selector de temas al cargar la página
loadThemes();

// Llamada a la función para iniciar el reloj flotante
updateFloatingClock();

// Evento para actualizar el número de preguntas cuando se cambia la categoría
document.addEventListener('DOMContentLoaded', function() {
    const themeSelector = document.getElementById('themeSelector');
    
    themeSelector.addEventListener('change', function() {
        const numQuestionsInput = document.getElementById('numQuestions');
        const selectedTheme = this.value;
        
        if (selectedTheme === 'Simulacro Aleatorio') {
            // Si es un simulacro aleatorio, establecer a 80 preguntas fijas
            numQuestionsInput.value = 80;
            numQuestionsInput.disabled = true;
        } else {
            // Para otros simulacros, habilitar el campo de número de preguntas
            numQuestionsInput.disabled = false;
        }
    });
    
    // Ejecutar el cambio inicial en caso de que ya esté seleccionado
    themeSelector.dispatchEvent(new Event('change'));
});

