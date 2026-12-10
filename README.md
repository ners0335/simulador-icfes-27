# SaberPro 11 — Simulador ICFES Saber 11

Aplicación web responsiva (*Mobile-First*) para la preparación de las pruebas **ICFES Saber 11** bajo el Modelo Basado en Evidencias (MBE).

## Estructura del Repositorio

```text
saberpro11-simulador-icfes/
├── index.html                  # Aplicación web completa (UI, motor de simulacro y analítica)
├── data/
│   └── banco_preguntas.json    # Banco de preguntas calibradas (escalable a +700 ítems)
└── README.md                   # Documentación y guía de despliegue
```

## Cómo publicar en GitHub Pages (Gratis)

1. Crea un repositorio nuevo en [GitHub](https://github.com/new) (por ejemplo, `simulador-icfes`).
2. Sube el contenido de esta carpeta manteniendo la estructura (`index.html`, `README.md` y la carpeta `data/banco_preguntas.json`).
3. Ve a **Settings > Pages** en tu repositorio.
4. En **Source**, selecciona `Deploy from a branch`, elige `main` y carpeta `/ (root)`, y haz clic en **Save**.
5. En unos segundos tendrás un enlace público listo para compartir con cualquier estudiante.

## Cómo escalar el banco a más de 700 preguntas

La aplicación carga automáticamente el archivo `data/banco_preguntas.json` cuando está alojada en GitHub Pages o cualquier servidor web. Para añadir más preguntas:

1. Abre `data/banco_preguntas.json` (o usa el botón **Banco JSON > Exportar JSON** dentro de la aplicación).
2. Agrega nuevos objetos siguiendo el esquema oficial:

```json
{
  "id": "MAT-2026-003",
  "area": "Matemáticas",
  "competencia": "Interpretación y representación",
  "dificultad": "Media",
  "contexto": {
    "tipo": "texto",
    "titulo": "Título del contexto",
    "contenido": "Texto o situación problema..."
  },
  "pregunta": "Enunciado de la pregunta...",
  "opciones": {
    "A": "Opción A",
    "B": "Opción B",
    "C": "Opción C",
    "D": "Opción D"
  },
  "respuesta_correcta": "B",
  "explicacion": "Justificación de la respuesta correcta.",
  "analisis_distractores": {
    "A": "Por qué A es incorrecta.",
    "C": "Por qué C es incorrecta.",
    "D": "Por qué D es incorrecta."
  }
}
```
