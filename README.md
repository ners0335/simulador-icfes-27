# SaberPro 11 — Simulador ICFES Saber 11

Aplicación web responsiva (*Mobile-First*) para entrenar para las pruebas **ICFES Saber 11** bajo el Modelo Basado en Evidencias (MBE), con vista dividida adaptativa, simulacro contrarreloj, cuaderno de errores y reinicio de contadores.

## Estructura del Proyecto para GitHub Pages

```text
saberpro11-simulador-icfes/
├── index.html                  # Vista principal para estudiantes (con botón Reiniciar contadores)
├── admin.html                  # Página oculta (acceso directo por URL) para cargar y validar preguntas JSON
├── data/
│   └── banco_preguntas.json    # Banco oficial compartido para todos los estudiantes (+700 ítems)
└── README.md                   # Guía de despliegue y actualización
```

## Cómo actualizar tu repositorio en GitHub

1. Descomprime este archivo `.zip`.
2. Entra a tu repositorio en GitHub y sube los archivos directamente en la **raíz** del proyecto (`index.html`, `admin.html`, `README.md` y la carpeta `data/banco_preguntas.json`).
3. Confirma con **Commit changes**.

## Rutas de acceso una vez publicado

* **Para los estudiantes:** `https://tu-usuario.github.io/tu-repositorio/`
  * Incluye botón **Reiniciar contadores** en el panel de progreso para poner en cero puntaje, precisión, racha y cuaderno de errores.
* **Para administrar y ampliar el banco (solo por URL):** `https://tu-usuario.github.io/tu-repositorio/admin.html`
  * Permite validar archivos `.json`, monitorear el avance hacia la meta de 700+ preguntas y descargar el archivo consolidado `banco_preguntas.json` para reemplazar `data/banco_preguntas.json` en GitHub.
