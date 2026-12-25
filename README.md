# Simulador Saber 11° · Edición V4

Aplicación web estática, responsiva y modular para la preparación del examen ICFES Saber 11°, lista para desplegar en **GitHub Pages**, **Google Sites** o cualquier servidor web.

## Estructura del Proyecto

```text
SaberPro11_V4/
├── index.html          # Portal principal del estudiante (4 modalidades + generador de insignia)
├── admin.html          # Panel administrativo protegido por SHA-256 (Banco JSON, Frases y Estudio de Insignias)
├── css/
│   └── styles.css      # Sistema de diseño responsivo y accesible
├── js/
│   ├── app.js          # Motor de simulacros, algoritmo adaptativo, subrayado, tachado y render PNG
│   └── admin.js        # Autenticación SHA-256, importación/exportación JSON y Estudio de Insignias
├── data/
│   ├── preguntas.json  # Banco de 35 ítems calibrados (extensible a 700+ preguntas)
│   └── frases.json     # Base editable de frases motivacionales aleatorias para las insignias
└── README.md
```

## Novedades Implementadas en la V4

1. **Orden del Menú Principal:**
   1. **Simulacro Contra Reloj** (15 ítems · 30 min).
   2. **Simulacro Integral** (30 ítems · 64 min calculados al ritmo oficial de ~2 min 08 s por ítem).
   3. **Práctica Rápida Inteligente** (algoritmo sin repetición, botón de finalización inmediata y desbloqueo de insignia al responder más de 10 preguntas).
   4. **Cuaderno de Errores** (almacenamiento automático de fallos, explicación y práctica focalizada).
2. **Insignias Compartibles con Control Estricto:**
   - El estudiante **solo** puede editar su **nombre**; el puntaje proyectado, nivel y modalidad quedan bloqueados según su desempeño real.
   - La **frase motivacional** se elige aleatoriamente desde `data/frases.json`.
   - El botón **Generar Insignia** únicamente aparece al finalizar un simulacro válido (`Contra Reloj`, `Integral` o `Práctica Rápida` con `>10` respuestas).
   - Se eliminó el botón *Vista de Insignia* del flujo estudiantil y no aparece ningún dominio externo en la insignia.
3. **Panel Administrativo (`admin.html`):**
   - Protegido mediante hash **SHA-256** (`Prueb4sIcf3s.2027`).
   - Contiene el **Estudio de Insignias** (oculto para estudiantes), además de gestores para importar/exportar `preguntas.json` y `frases.json`.
