# SaberPro 11 — Simulador ICFES Saber 11 (v3)

Aplicación web responsiva (*Mobile-First*) para entrenar para las pruebas **ICFES Saber 11** bajo el Modelo Basado en Evidencias (MBE).

## Novedades de esta versión (v3)

1. **Protección con Hash SHA-256 en `admin.html`:** Pantalla de bloqueo criptográfico mediante `crypto.subtle.digest('SHA-256')` con sal y límite de intentos. PIN inicial por defecto: `2026` (personalizable desde el botón *Cambiar PIN* una vez autenticado).
2. **Selección Inteligente sin repetición de ítems dominados:** En *Práctica Rápida* y prácticas por área, el algoritmo prioriza las preguntas **nunca vistas**, seguidas de las **pendientes por reforzar**, antes de repetir ítems ya dominados.
3. **Resaltador amarillo y descarte de opciones (Tachado):**
   - Selecciona cualquier fragmento de lectura en el panel de contexto para resaltarlo en amarillo (clic sobre un resaltado lo elimina).
   - Haz **clic derecho** (en computador), **mantén pulsado** (en móvil) o usa el botón **✂️ Tachar** en cada opción (`A`, `B`, `C`, `D`) para descartarla visualmente.
4. **Banco consolidado actualizado:** Incluye `data/banco_preguntas.json` con **120 preguntas calibradas** (24 por cada una de las 5 áreas evaluadas).

## Estructura del Proyecto

```text
saberpro11-simulador-icfes/
├── index.html                  # Vista principal para estudiantes
├── admin.html                  # Gestor privado protegido por PIN SHA-256
├── data/
│   └── banco_preguntas.json    # Banco consolidado compartido (120 ítems)
└── README.md                   # Guía de despliegue y uso
```
