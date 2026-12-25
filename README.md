# SaberPro 11 — Simulador ICFES Saber 11

Aplicación web estática lista para desplegar en **GitHub Pages**, diseñada bajo el **Modelo Basado en Evidencias (MBE)** del ICFES.

## Estructura del Proyecto

```text
saberpro11-simulador-icfes/
├── index.html                  # Simulador público + Generador de Insignias (sin botón Admin)
├── admin.html                  # Panel administrativo con Hash SHA-256 + Estudio de Insignias
├── data/
│   ├── banco_preguntas.json    # Banco de preguntas calibradas (compatible con v3)
│   └── frases.json             # Frases motivacionales aleatorias para las insignias
└── README.md
```

## Cómo conservar intactas tus 120 preguntas de la v3

1. Antes de hacer `git push` o subir los archivos a tu repositorio de GitHub, **conserva tu archivo `data/banco_preguntas.json` de la versión 3** (no lo sobrescribas con el archivo de ejemplo incluido en `data/`).
2. Sube `index.html`, `admin.html`, `data/frases.json` y `README.md`.
3. Activa **GitHub Pages** desde `Settings > Pages` apuntando a la rama `main` (`/(root)`).
