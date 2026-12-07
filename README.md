# <img src="logo.svg" width="32" alt=""> TCE Doris

Web de estudio para la oposición de TCE (Técnico en Cuidados de Enfermería): tests por temas y simulacros con las preguntas de `DB/`.

## Ejecutar

Necesita servirse por HTTP (con `file://` no cargan los temas):

```powershell
npx serve -l 8765
```

Abrir `http://localhost:8765`.

## Modos

| Modo | Qué hace |
|---|---|
| Test | Examen con tiempo y nota final. |
| Tarjetas | Pregunta en una tarjeta; se gira para ver la respuesta y marcas si la sabías. |
| Práctica | Una pregunta cada vez con corrección inmediata. Teclas `1`-`4` y `Enter`. |
| Fallos | Repasa las preguntas falladas en cualquier modo; salen tras 2 aciertos seguidos. |
| Repaso diario | Repetición espaciada (cajas de Leitner: 0, 1, 3, 7, 14, 30 días). |

El progreso se guarda en el navegador (`localStorage`, claves `progreso` y `resultados`). Borrar los datos del sitio lo reinicia.

## Archivos

- `script.js`: modo test.
- `study.js`: modos de estudio y progreso.
- `query.js`: script para extraer preguntas de una web a JSON.
- `DB/<tema>/preguntas.json`: `{ "Preguntas": [{ "enunciado", "respuestas": [4], "verdadera": 1-4 }] }`.
