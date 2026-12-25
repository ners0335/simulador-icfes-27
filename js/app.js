/* ==========================================================================
   SABERPRO 11 · V4 — Lógica del Simulador Estudiantil
   ========================================================================== */

const STORAGE_KEYS = {
  QUESTIONS: 'saber11_v4_questions',
  PHRASES: 'saber11_v4_phrases',
  STATS: 'saber11_v4_stats',
  ERRORS: 'saber11_v4_errors',
  MASTERED: 'saber11_v4_mastered',
  SEEN: 'saber11_v4_seen'
};

// Respaldo embebido en caso de abrir index.html directamente con doble clic (file://)
const FALLBACK_QUESTIONS = [{"id": "LC-001", "area": "Lectura Crítica", "competencia": "Reflexionar a partir de un texto y evaluar su contenido", "texto": "En una columna de opinión sobre el uso de inteligencia artificial en las aulas, el autor afirma: «Prohibir las herramientas digitales en la escuela por temor al plagio equivale a prohibir las calculadoras por temor a que los estudiantes olviden sumar; el verdadero reto pedagógico consiste en diseñar preguntas que exijan criterio propio y no mera repetición».", "enunciado": "¿Cuál es la intención comunicativa principal de la analogía utilizada por el autor?", "opciones": ["Demostrar que las calculadoras y la inteligencia artificial tienen exactamente las mismas funciones matemáticas.", "Argumentar que restringir una herramienta tecnológica evita afrontar el cambio necesario en los métodos de evaluación.", "Sugerir que los estudiantes ya no necesitan aprender operaciones básicas ni redacción.", "Criticar a los docentes que utilizan dispositivos electrónicos durante sus clases."], "correcta": 1, "explicacion": "La analogía compara dos tecnologías para evidenciar que la prohibición evade el verdadero desafío educativo: transformar la evaluación hacia el pensamiento crítico."}, {"id": "LC-002", "area": "Lectura Crítica", "competencia": "Comprender cómo se articulan las partes de un texto", "texto": "Aunque los bosques tropicales cubren menos del 7 % de la superficie terrestre, albergan más de la mitad de las especies conocidas del planeta. Sin embargo, la expansión de la frontera agropecuaria amenaza su conectividad ecológica, fragmentando hábitats esenciales para la polinización y la regulación hídrica.", "enunciado": "En el fragmento anterior, el conector «Sin embargo» cumple la función de:", "opciones": ["Introducir una consecuencia directa del porcentaje de cobertura de los bosques.", "Establecer un contraste entre la riqueza biológica de los bosques y el riesgo que enfrentan.", "Ejemplificar los beneficios de la expansión de la frontera agropecuaria.", "Resumir las causas de la regulación hídrica en los ecosistemas tropicales."], "correcta": 1, "explicacion": "«Sin embargo» es un marcador adversativo que contrapone el alto valor ecológico de los bosques tropicales con la amenaza de fragmentación."}, {"id": "LC-003", "area": "Lectura Crítica", "competencia": "Identificar y entender los contenidos locales", "texto": "La paradoja de Jevons plantea que, a medida que el progreso tecnológico aumenta la eficiencia con la que se utiliza un recurso, tiende a aumentar el consumo total de dicho recurso en lugar de disminuir, debido a que la reducción de costos incentiva una mayor demanda.", "enunciado": "De acuerdo con el texto, ¿por qué una mayor eficiencia tecnológica puede incrementar el consumo de un recurso?", "opciones": ["Porque las tecnologías eficientes suelen tener fallas mecánicas que desperdician materia prima.", "Porque al disminuir el costo de uso del recurso se estimula un mayor volumen de demanda.", "Porque los gobiernos eliminan todas las regulaciones ambientales cuando aparece una innovación.", "Porque los consumidores prefieren tecnologías antiguas más costosas."], "correcta": 1, "explicacion": "El texto indica explícitamente que la reducción de costos derivada de la eficiencia incentiva una mayor demanda total."}, {"id": "LC-004", "area": "Lectura Crítica", "competencia": "Reflexionar a partir de un texto y evaluar su contenido", "texto": "«Quien solo conoce su propio lado del argumento, poco sabe incluso de ese. Sus razones pueden ser buenas y nadie ha sido capaz de refutarlas; pero si es igualmente incapaz de refutar las razones del lado opuesto, no tiene base para preferir ninguna de las dos opiniones». (John Stuart Mill, Sobre la libertad).", "enunciado": "¿Cuál de las siguientes situaciones respalda la tesis planteada por Mill?", "opciones": ["Un jurado que emite un veredicto tras escuchar únicamente los argumentos de la fiscalía.", "Un investigador que somete su hipótesis a pruebas diseñadas para intentar falsarla y evalúa teorías rivales.", "Un ciudadano que lee exclusivamente medios de comunicación afines a su postura política.", "Un estudiante que memoriza definiciones sin cuestionar su contexto histórico."], "correcta": 1, "explicacion": "El investigador aplica el principio de Mill al confrontar su postura con evidencias y argumentos contrarios antes de sostener una conclusión."}, {"id": "LC-005", "area": "Lectura Crítica", "competencia": "Comprender cómo se articulan las partes de un texto", "texto": "En la narrativa policial clásica, el detective opera como una figura de orden racional que reconstruye la cadena causal de un crimen a partir de indicios aparentemente triviales. En contraste, la novela negra latinoamericana suele mostrar que el crimen no es una anomalía aislada, sino el reflejo de estructuras sociales e institucionales fracturadas.", "enunciado": "¿Cuál es la relación entre el primer y el segundo enunciado del texto?", "opciones": ["Causa y efecto entre dos etapas de una misma investigación policial.", "Oposición entre dos enfoques literarios sobre la naturaleza del crimen y su contexto.", "Definición general seguida de una cronología de autores latinoamericanos.", "Hipótesis científica comprobada mediante un caso literario."], "correcta": 1, "explicacion": "La expresión «En contraste» articula la comparación por oposición entre el enfoque racionalista clásico y la visión estructural de la novela negra latinoamericana."}, {"id": "LC-006", "area": "Lectura Crítica", "competencia": "Identificar y entender los contenidos locales", "texto": "La bioluminiscencia marina es la producción de luz por organismos vivos mediante una reacción química en la que la enzima luciferasa oxida a una molécula llamada luciferina. A diferencia de una bombilla incandescente, esta reacción casi no genera calor, por lo que se denomina «luz fría».", "enunciado": "Según el fragmento, la bioluminiscencia se denomina «luz fría» porque:", "opciones": ["Ocurre únicamente en las aguas polares de baja temperatura.", "La oxidación de la luciferina produce iluminación con mínima emisión de calor.", "Depende de la reflexión de la luz lunar sobre la superficie oceánica.", "La enzima luciferasa congela las células del organismo marino."], "correcta": 1, "explicacion": "El texto señala que, a diferencia de una bombilla incandescente, la reacción química casi no genera calor."}, {"id": "LC-007", "area": "Lectura Crítica", "competencia": "Reflexionar a partir de un texto y evaluar su contenido", "texto": "Un anuncio publicitario asegura: «9 de cada 10 odontólogos recomiendan la crema dental Blancura Total». En letra pequeña al pie de página se aclara: «Encuesta realizada a 20 odontólogos seleccionados por la marca, quienes podían elegir múltiples marcas simultáneamente».", "enunciado": "¿Qué debilidad argumentativa presenta la afirmación principal del anuncio?", "opciones": ["Utiliza un lenguaje técnico incomprensible para los consumidores.", "Generaliza una recomendación a partir de una muestra pequeña, sesgada y no excluyente.", "Contradice los beneficios químicos del flúor en la higiene bucal.", "Omite el precio comercial del producto en farmacias."], "correcta": 1, "explicacion": "La nota aclaratoria revela sesgo de selección (elegidos por la marca), tamaño muestral reducido (20) y elección múltiple, debilitando la contundencia del porcentaje."}, {"id": "MA-001", "area": "Matemáticas", "competencia": "Formulación y ejecución", "texto": "En una institución educativa se realiza un simulacro de 30 preguntas. Por cada respuesta correcta se otorgan 4 puntos, por cada respuesta incorrecta se resta 1 punto y las preguntas sin responder no suman ni restan puntos.", "enunciado": "Si un estudiante respondió 26 preguntas y obtuvo un puntaje total de 79 puntos, ¿cuántas preguntas respondió correctamente?", "opciones": ["19", "20", "21", "22"], "correcta": 2, "explicacion": "Sea c = correctas e i = incorrectas: c + i = 26 y 4c - i = 79. Sumando ambas ecuaciones: 5c = 105 → c = 21."}, {"id": "MA-002", "area": "Matemáticas", "competencia": "Interpretación y representación", "texto": "El costo mensual C(x) en miles de pesos de producir x unidades de un cuaderno ecológico está modelado por la función lineal C(x) = 3,5x + 420.", "enunciado": "¿Qué representa el valor 420 en el contexto del problema?", "opciones": ["El precio de venta de cada cuaderno ecológico.", "Los costos fijos mensuales de producción cuando no se fabrica ninguna unidad.", "La ganancia neta al vender 420 cuadernos en un mes.", "El incremento del costo por cada cuaderno adicional producido."], "correcta": 1, "explicacion": "Al evaluar C(0) = 3,5(0) + 420 = 420, el término independiente representa los costos fijos mensuales (en miles de pesos)."}, {"id": "MA-003", "area": "Matemáticas", "competencia": "Razonamiento y argumentación", "texto": "En una urna hay 4 balotas rojas, 6 azules y 10 verdes, todas de igual tamaño y peso. Se extrae una balota al azar sin mirar.", "enunciado": "¿Cuál es la probabilidad de que la balota extraída NO sea de color azul?", "opciones": ["3/10", "2/5", "7/10", "3/5"], "correcta": 2, "explicacion": "Hay 20 balotas en total y 6 son azules; por tanto, 14 no son azules. La probabilidad es 14/20 = 7/10."}, {"id": "MA-004", "area": "Matemáticas", "competencia": "Formulación y ejecución", "texto": "Un tanque cilíndrico tiene un radio de base de 2 metros y una altura de 5 metros. Se desea llenar con agua hasta el 80 % de su capacidad total.", "enunciado": "¿Cuál es el volumen de agua necesario, expresado en términos de π?", "opciones": ["8π m³", "16π m³", "20π m³", "40π m³"], "correcta": 1, "explicacion": "Volumen total V = π · r² · h = π · (2)² · 5 = 20π m³. El 80 % de 20π es 0,8 × 20π = 16π m³."}, {"id": "MA-005", "area": "Matemáticas", "competencia": "Interpretación y representación", "texto": "Las calificaciones de cinco estudiantes en un taller de estadística fueron: 3,2 ; 3,8 ; 4,0 ; 4,0 ; 5,0.", "enunciado": "Si se incluye la calificación de un sexto estudiante y el promedio del grupo pasa a ser exactamente 4,1, ¿cuál fue la nota del sexto estudiante?", "opciones": ["4,2", "4,4", "4,6", "4,8"], "correcta": 2, "explicacion": "La suma actual es 3,2 + 3,8 + 4,0 + 4,0 + 5,0 = 20,0. Para que el promedio de 6 notas sea 4,1, la suma total debe ser 6 × 4,1 = 24,6. Así, la sexta nota es 24,6 - 20,0 = 4,6."}, {"id": "MA-006", "area": "Matemáticas", "competencia": "Razonamiento y argumentación", "texto": "Un comerciante aumenta el precio de un artículo en un 20 % y, una semana después, aplica un descuento del 20 % sobre el nuevo precio.", "enunciado": "Respecto al precio inicial del artículo, el precio final después del descuento es:", "opciones": ["Igual al precio inicial.", "Un 4 % menor que el precio inicial.", "Un 4 % mayor que el precio inicial.", "Un 2 % menor que el precio inicial."], "correcta": 1, "explicacion": "Si el precio inicial es P, tras subir 20 % queda en 1,20P. Al descontar 20 % queda en 0,80 × 1,20P = 0,96P, es decir, un 4 % menor."}, {"id": "MA-007", "area": "Matemáticas", "competencia": "Formulación y ejecución", "texto": "Una escalera de 5 metros de longitud se apoya contra una pared vertical de modo que su base queda a 3 metros de la pared sobre un suelo horizontal.", "enunciado": "Si la base de la escalera se desliza 1 metro más alejándose de la pared, ¿cuántos metros desciende el extremo superior de la escalera sobre la pared?", "opciones": ["0,5 metros", "1,0 metro", "1,5 metros", "2,0 metros"], "correcta": 1, "explicacion": "Inicialmente h₁ = √(5² - 3²) = 4 m. Al alejarse a 4 m de la pared, h₂ = √(5² - 4²) = 3 m. Desciende 4 - 3 = 1,0 metro."}, {"id": "SC-001", "area": "Sociales y Ciudadanas", "competencia": "Pensamiento social", "texto": "La Constitución Política de Colombia de 1991 consagra la Acción de Tutela en su artículo 86 como un mecanismo preferente y sumario.", "enunciado": "¿En qué situación un ciudadano puede interponer válidamente una Acción de Tutela?", "opciones": ["Cuando desea solicitar la derogatoria de una ley aprobada por el Congreso de la República.", "Cuando sus derechos fundamentales están siendo vulnerados o amenazados y no dispone de otro medio de defensa judicial eficaz.", "Cuando busca reclamar una indemnización económica por el incumplimiento de un contrato comercial entre particulares.", "Cuando requiere impugnar los resultados electorales de una alcaldía municipal."], "correcta": 1, "explicacion": "La tutela protege de manera inmediata los derechos constitucionales fundamentales cuando no existe otro recurso judicial efectivo o para evitar un perjuicio irremediable."}, {"id": "SC-002", "area": "Sociales y Ciudadanas", "competencia": "Interpretación y análisis de perspectivas", "texto": "En un municipio agrícola se debate la construcción de una represa hidroeléctrica. La empresa promotora destaca la generación de energía limpia y empleo temporal; los pescadores artesanales advierten la alteración del caudal del río y la pérdida de su sustento; y la alcaldía señala el aumento en ingresos por regalías.", "enunciado": "¿Cuál de las siguientes afirmaciones describe mejor el conflicto de intereses presente en la situación?", "opciones": ["Todos los actores coinciden en que la prioridad absoluta debe ser la exportación de energía.", "Existen tensiones entre los beneficios económicos y energéticos del proyecto y la sostenibilidad de los medios de vida locales.", "Los pescadores buscan administrar directamente las regalías municipales de la represa.", "La alcaldía y la empresa promotora se oponen a cualquier tipo de inversión en infraestructura."], "correcta": 1, "explicacion": "El conflicto contrapone el desarrollo energético y fiscal promovido por empresa y alcaldía frente a la afectación ecológica y socioeconómica de los pescadores."}, {"id": "SC-003", "area": "Sociales y Ciudadanas", "competencia": "Pensamiento reflexivo y sistémico", "texto": "Durante la segunda mitad del siglo XX, Colombia experimentó un acelerado proceso de urbanización que transformó su estructura demográfica de mayoritariamente rural a predominantemente urbana.", "enunciado": "¿Cuál de los siguientes factores explica de manera integral este fenómeno migratorio hacia las ciudades?", "opciones": ["La prohibición legal de actividades agrícolas en los departamentos andinos.", "La combinación de violencia rural, concentración de la tierra y búsqueda de empleo y servicios educativos en centros urbanos.", "La construcción de redes ferroviarias de alta velocidad entre todas las veredas del país.", "El otorgamiento automático de vivienda gratuita a toda persona que abandonara el campo."], "correcta": 1, "explicacion": "La urbanización colombiana obedeció tanto a factores de expulsión (conflicto armado, desigualdad agraria) como de atracción (industrialización, empleo y servicios)."}, {"id": "SC-004", "area": "Sociales y Ciudadanas", "competencia": "Pensamiento social", "texto": "En un Estado Social de Derecho, la separación de poderes busca evitar la concentración de autoridad mediante controles recíprocos entre las ramas Ejecutiva, Legislativa y Judicial.", "enunciado": "¿Cuál de las siguientes acciones ejemplifica el sistema de pesos y contrapesos en Colombia?", "opciones": ["El presidente nombra directamente a todos los magistrados de la Corte Constitucional sin intervención de otras entidades.", "La Corte Constitucional revisa la exequibilidad de las leyes aprobadas por el Congreso para verificar su conformidad con la Constitución.", "El Congreso asume las funciones de los jueces penales en delitos cometidos por ciudadanos particulares.", "Los gobernadores departamentales aprueban el presupuesto general de la Nación."], "correcta": 1, "explicacion": "El control de constitucionalidad ejercido por la Corte Constitucional sobre las leyes del Congreso es un ejemplo directo de pesos y contrapesos."}, {"id": "SC-005", "area": "Sociales y Ciudadanas", "competencia": "Interpretación y análisis de perspectivas", "texto": "Un concejo municipal estudia peatonalizar el centro histórico. Los comerciantes temen una caída en ventas por la restricción de parqueaderos; los colectivos ciclistas y ambientales celebran la reducción de emisiones y ruido; y los residentes piden garantizar acceso a ambulancias y transporte de carga en horarios nocturnos.", "enunciado": "Una solución que integre de forma equilibrada las preocupaciones de los residentes y los objetivos ambientales consistiría en:", "opciones": ["Cancelar la peatonalización y ampliar las vías para vehículos particulares en todo el centro histórico.", "Implementar la peatonalización con franjas horarias reguladas para abastecimiento comercial y acceso permanente para vehículos de emergencia.", "Prohibir la circulación de peatones y bicicletas durante los fines de semana.", "Trasladar el centro histórico a otra zona del municipio."], "correcta": 1, "explicacion": "Establecer ventanas horarias de carga y acceso irrestricto a emergencias armoniza la movilidad sostenible con las necesidades operativas y de seguridad."}, {"id": "SC-006", "area": "Sociales y Ciudadanas", "competencia": "Pensamiento reflexivo y sistémico", "texto": "El Plebiscito, el Referendo, la Consulta Popular, el Cabildo Abierto, la Iniciativa Legislativa y la Revocatoria del Mandato hacen parte de los mecanismos de participación ciudadana en Colombia.", "enunciado": "Si los habitantes de un municipio desean pronunciarse directamente sobre la conveniencia de permitir o no proyectos de minería a gran escala en su territorio, el mecanismo adecuado es:", "opciones": ["La Revocatoria del Mandato.", "La Consulta Popular.", "El Hábeas Corpus.", "La Acción de Cumplimiento."], "correcta": 1, "explicacion": "La Consulta Popular permite someter a decisión del pueblo una pregunta de carácter general sobre un asunto de trascendencia nacional, departamental o municipal."}, {"id": "SC-007", "area": "Sociales y Ciudadanas", "competencia": "Pensamiento social", "texto": "El principio de diversidad étnica y cultural reconocido en el artículo 7 de la Constitución de 1991 implica el reconocimiento de jurisdicciones especiales para los pueblos indígenas dentro de su ámbito territorial.", "enunciado": "¿Qué límite constitucional tiene la jurisdicción especial indígena al aplicar sus normas y procedimientos propios?", "opciones": ["No puede resolver conflictos ocurridos dentro de sus resguardos.", "Sus decisiones no pueden contrariar la Constitución ni los derechos humanos fundamentales como el derecho a la vida.", "Debe solicitar autorización previa al alcalde municipal antes de cada asamblea comunitaria.", "Solo puede aplicarse en asuntos relacionados con comercio exterior."], "correcta": 1, "explicacion": "El artículo 246 de la Constitución establece que las autoridades indígenas ejercen funciones jurisdiccionales conforme a sus normas, siempre que no sean contrarias a la Constitución y leyes de la República."}, {"id": "CN-001", "area": "Ciencias Naturales", "competencia": "Explicación de fenómenos", "texto": "Cuando se coloca una célula vegetal en una solución hipertónica (con mayor concentración de solutos que el interior celular), se observa que la membrana plasmática se separa de la pared celular.", "enunciado": "¿Qué proceso físico-biológico explica este fenómeno conocido como plasmólisis?", "opciones": ["El ingreso masivo de agua hacia la vacuola por transporte activo.", "La salida neta de agua desde el interior de la célula hacia el medio externo por ósmosis.", "La síntesis acelerada de celulosa en la pared celular.", "La división mitótica inmediata del núcleo celular."], "correcta": 1, "explicacion": "Por ósmosis, el agua se desplaza desde la región de menor concentración de solutos (interior celular) hacia la de mayor concentración (medio hipertónico)."}, {"id": "CN-002", "area": "Ciencias Naturales", "competencia": "Indagación", "texto": "Un grupo de estudiantes quiere comprobar si la temperatura del agua afecta la velocidad con la que se disuelve una pastilla efervescente. Para ello preparan tres vasos con 200 mL de agua a 10 °C, 30 °C y 60 °C, usando pastillas idénticas.", "enunciado": "En este diseño experimental, ¿cuál es la variable independiente y cuál la variable dependiente?", "opciones": ["Independiente: volumen de agua; Dependiente: masa de la pastilla.", "Independiente: temperatura del agua; Dependiente: tiempo de disolución de la pastilla.", "Independiente: tiempo de disolución; Dependiente: temperatura del ambiente.", "Independiente: marca de la pastilla; Dependiente: volumen del vaso."], "correcta": 1, "explicacion": "La variable manipulada deliberadamente por los investigadores es la temperatura (independiente) y el efecto medido es el tiempo de disolución (dependiente)."}, {"id": "CN-003", "area": "Ciencias Naturales", "competencia": "Uso comprensivo del conocimiento científico", "texto": "Considere la ecuación química balanceada de la combustión completa del metano: CH₄ + 2O₂ → CO₂ + 2H₂O.", "enunciado": "Si reaccionan completamente 3 moles de metano (CH₄) con suficiente oxígeno (O₂), ¿cuántas moles de agua (H₂O) se producen?", "opciones": ["2 moles", "3 moles", "6 moles", "9 moles"], "correcta": 2, "explicacion": "La relación estequiométrica es 1 mol de CH₄ : 2 moles de H₂O. Con 3 moles de CH₄ se obtienen 3 × 2 = 6 moles de H₂O."}, {"id": "CN-004", "area": "Ciencias Naturales", "competencia": "Explicación de fenómenos", "texto": "Un bloque de madera se desliza sobre una superficie horizontal rugosa después de recibir un impulso inicial, hasta que finalmente se detiene por completo.", "enunciado": "De acuerdo con el principio de conservación de la energía, ¿qué ocurrió con la energía cinética inicial del bloque?", "opciones": ["Desapareció por completo al detenerse el objeto.", "Se transformó principalmente en energía térmica debido al trabajo de la fuerza de rozamiento.", "Se convirtió íntegramente en energía potencial gravitacional.", "Quedó almacenada como energía nuclear dentro de la madera."], "correcta": 1, "explicacion": "La fricción disipa la energía mecánica transformándola en calor (energía térmica) en las superficies en contacto."}, {"id": "CN-005", "area": "Ciencias Naturales", "competencia": "Uso comprensivo del conocimiento científico", "texto": "En un ecosistema terrestre, los productores primarios capturan 10.000 kcal de energía solar mediante la fotosíntesis. Siguiendo la regla ecológica del 10 % en la transferencia trófica:", "enunciado": "¿Cuánta energía estará disponible aproximadamente para los consumidores secundarios (carnívoros que se alimentan de herbívoros)?", "opciones": ["1.000 kcal", "100 kcal", "10 kcal", "5.000 kcal"], "correcta": 1, "explicacion": "Los consumidores primarios reciben el 10 % de 10.000 kcal = 1.000 kcal, y los secundarios reciben el 10 % de 1.000 kcal = 100 kcal."}, {"id": "CN-006", "area": "Ciencias Naturales", "competencia": "Indagación", "texto": "Al medir el pH de cuatro sustancias cotidianas se obtuvieron los siguientes valores: Jugo de limón (pH 2,2), Agua pura (pH 7,0), Bicarbonato de sodio en agua (pH 8,5) y Limpiador con amoníaco (pH 11,5).", "enunciado": "¿Cuál de las sustancias tiene la mayor concentración de iones hidronio (H₃O⁺)?", "opciones": ["Limpiador con amoníaco", "Bicarbonato de sodio en agua", "Agua pura", "Jugo de limón"], "correcta": 3, "explicacion": "A menor pH mayor acidez y mayor concentración de iones H₃O⁺ ([H⁺] = 10⁻ᵖᴴ). El jugo de limón (pH 2,2) es el más ácido."}, {"id": "CN-007", "area": "Ciencias Naturales", "competencia": "Explicación de fenómenos", "texto": "Dos bombillas idénticas se conectan en paralelo a una batería de 12 V. Si una de las bombillas se funde y abre su rama del circuito:", "enunciado": "¿Qué sucede con la segunda bombilla?", "opciones": ["Se apaga inmediatamente porque se interrumpe toda la corriente de la batería.", "Permanece encendida con el mismo brillo porque mantiene los 12 V entre sus terminales.", "Duplica su brillo al recibir el doble de voltaje.", "Disminuye su brillo a la mitad."], "correcta": 1, "explicacion": "En un circuito en paralelo, cada rama recibe directamente el voltaje de la fuente (12 V) de manera independiente."}, {"id": "IN-001", "area": "Inglés", "competencia": "Comprensión de lectura literal e inferencial (Parte 5-6)", "texto": "Read the notice: «CAUTION: Wet floor. Please use the side entrance until 3:00 p.m. while maintenance staff finishes cleaning the main lobby».", "enunciado": "What should visitors do before 3:00 p.m.?", "opciones": ["Help the maintenance staff clean the lobby.", "Enter the building through an alternative door on the side.", "Wait outside the building until tomorrow morning.", "Walk quickly across the wet floor."], "correcta": 1, "explicacion": "The notice instructs visitors to use the side entrance while the main lobby is being cleaned until 3:00 p.m."}, {"id": "IN-002", "area": "Inglés", "competencia": "Uso interactivo del inglés (Parte 3)", "texto": "Complete the conversation:\n— «Have you already submitted your university application?»\n— «___________________________»", "enunciado": "Choose the most appropriate response:", "opciones": ["Yes, I sent all the documents yesterday afternoon.", "It is located next to the central library.", "Because the weather was very sunny on Monday.", "I usually drink coffee before studying."], "correcta": 0, "explicacion": "The question uses the present perfect ('Have you already submitted...'), and option A logically confirms when the documents were sent."}, {"id": "IN-003", "area": "Inglés", "competencia": "Conocimiento lexical y gramatical (Parte 4-7)", "texto": "Urban community gardens have become increasingly popular in large cities. Not only ________ fresh vegetables for local families, but they also create green spaces that reduce urban heat.", "enunciado": "Select the option that grammatically completes the sentence:", "opciones": ["they provide", "do they provide", "providing", "provided they"], "correcta": 1, "explicacion": "When a sentence begins with the negative/restrictive adverbial 'Not only', subject-auxiliary inversion is required ('do they provide')."}, {"id": "IN-004", "area": "Inglés", "competencia": "Comprensión de lectura (Parte 5)", "texto": "Unlike traditional libraries where silence is strictly enforced, modern 'makerspaces' encourage visitors to collaborate, share 3D printers, and test prototypes aloud. Librarians in these centers act as technical mentors rather than simple book keepers.", "enunciado": "According to the passage, how do makerspaces differ from traditional libraries?", "opciones": ["They forbid any form of conversation among visitors.", "They promote teamwork, hands-on creation, and active guidance from staff.", "They only lend printed books about nineteenth-century history.", "They do not allow students to use computers or tools."], "correcta": 1, "explicacion": "The text highlights collaboration, sharing equipment, and librarians acting as technical mentors."}, {"id": "IN-005", "area": "Inglés", "competencia": "Conocimiento lexical (Parte 2)", "texto": "Read the description: «A person who travels to work every day, usually by bus, train, or car, especially from outside the city».", "enunciado": "Which word matches this definition?", "opciones": ["Passenger", "Commuter", "Tourist", "Pilot"], "correcta": 1, "explicacion": "A 'commuter' is specifically someone who travels regularly between home and work or school."}, {"id": "IN-006", "area": "Inglés", "competencia": "Gramática en contexto (Parte 7)", "texto": "If the renewable energy plant ________ completed on schedule next year, the region will reduce its carbon emissions by thirty percent.", "enunciado": "Choose the correct verb form:", "opciones": ["is", "will be", "was", "had been"], "correcta": 0, "explicacion": "In a First Conditional sentence (real future possibility), the 'if' clause uses the present simple passive ('is completed') while the main clause uses 'will'."}, {"id": "IN-007", "area": "Inglés", "competencia": "Comprensión global de texto (Parte 6)", "texto": "Many migratory birds navigate thousands of kilometers using a combination of solar cues, star patterns, and Earth's magnetic field. Recent studies suggest that light pollution in coastal cities can disorient young birds during their first nocturnal flights.", "enunciado": "What is the main idea of this short paragraph?", "opciones": ["Birds only fly during the daytime to avoid city lights.", "Artificial lighting in cities can interfere with the natural navigation systems of migratory birds.", "Earth's magnetic field has disappeared near coastal cities.", "Young birds never migrate across oceans."], "correcta": 1, "explicacion": "The paragraph explains how birds navigate and how urban light pollution disrupts that navigation during night flights."}];

const FALLBACK_PHRASES = [
  { id: 1, texto: "Tu disciplina de hoy es el puntaje que abrirá las puertas de tu universidad mañana.", autor: "Equipo Académico" },
  { id: 2, texto: "Cada pregunta resuelta te acerca un paso más a la beca y carrera de tus sueños.", autor: "Saber 11°" },
  { id: 3, texto: "El éxito en el ICFES no es suerte: es constancia, estrategia y confianza en lo que sabes.", autor: "Mentoría Académica" },
  { id: 4, texto: "Aprender de cada error hoy garantiza un acierto seguro el día de la prueba real.", autor: "Cuaderno de Mejora" },
  { id: 5, texto: "Tienes el talento y la preparación para superar cualquier reto académico. ¡Sigue firme!", autor: "Saber 11°" },
  { id: 6, texto: "La lectura atenta y la calma son tus mejores superpoderes frente al cuadernillo.", autor: "Estrategia Saber" },
  { id: 7, texto: "No te detengas cuando estés cansado; detente cuando hayas alcanzado tu meta.", autor: "Inspiración Estudiantil" },
  { id: 8, texto: "Tu esfuerzo silencioso de hoy se convertirá en tu mayor orgullo cuando veas tus resultados.", autor: "Saber 11°" },
  { id: 9, texto: "Dominar el tiempo y mantener la mente clara te pone por delante del promedio nacional.", autor: "Alto Rendimiento" },
  { id: 10, texto: "Cree en tu proceso: cada simulacro fortalece tu agilidad mental y tu seguridad.", autor: "Mentoría Académica" }
];

let questionBank = [];
let motivationalPhrases = [];

// Estado de la sesión de examen activa
let examState = {
  active: false,
  mode: null, // 'contrarreloj' | 'integral' | 'rapida' | 'errores'
  modeLabel: '',
  questions: [],
  currentIndex: 0,
  answers: {},      // { questionId: optionIndex }
  struck: {},       // { questionId: [optionIndex, ...] }
  highlights: {},   // { questionId: highlightedHtml }
  timed: false,
  totalSeconds: 0,
  remainingSeconds: 0,
  startTime: null,
  timerInterval: null
};

// Resultado de la última sesión finalizada (usado para generar la insignia)
let lastSessionResult = null;

/* --------------------------------------------------------------------------
   Inicialización y Carga de JSON
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', async () => {
  await loadDataSources();
  updateHomeDashboard();

  document.getElementById('brandHomeBtn').addEventListener('click', () => {
    if (examState.active) {
      if (!confirm('¿Deseas salir del simulacro actual? Se perderá el progreso de esta sesión.')) return;
      stopTimer();
      examState.active = false;
    }
    goHome();
  });

  document.getElementById('btnResetProgress').addEventListener('click', () => {
    if (confirm('¿Reiniciar tus estadísticas, preguntas dominadas y cuaderno de errores?')) {
      localStorage.removeItem(STORAGE_KEYS.STATS);
      localStorage.removeItem(STORAGE_KEYS.ERRORS);
      localStorage.removeItem(STORAGE_KEYS.MASTERED);
      localStorage.removeItem(STORAGE_KEYS.SEEN);
      updateHomeDashboard();
    }
  });
});

async function loadDataSources() {
  // 1. Cargar preguntas (prioriza localStorage si el admin importó un lote nuevo, o fetch data/preguntas.json)
  const storedQ = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
  if (storedQ) {
    try {
      const parsed = JSON.parse(storedQ);
      if (Array.isArray(parsed) && parsed.length > 0) {
        questionBank = parsed;
      }
    } catch (e) { /* fallback to fetch */ }
  }

  if (questionBank.length === 0) {
    try {
      const res = await fetch('data/preguntas.json');
      if (res.ok) {
        const data = await res.json();
        questionBank = data.preguntas || [];
        localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questionBank));
      }
    } catch (e) {
      questionBank = FALLBACK_QUESTIONS;
      localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questionBank));
    }
  }

  // 2. Cargar frases motivacionales desde data/frases.json o localStorage
  const storedP = localStorage.getItem(STORAGE_KEYS.PHRASES);
  if (storedP) {
    try {
      const parsedP = JSON.parse(storedP);
      if (Array.isArray(parsedP) && parsedP.length > 0) {
        motivationalPhrases = parsedP;
      }
    } catch (e) { /* fallback */ }
  }

  if (motivationalPhrases.length === 0) {
    try {
      const resP = await fetch('data/frases.json');
      if (resP.ok) {
        const dataP = await resP.json();
        motivationalPhrases = dataP.frases || FALLBACK_PHRASES;
        localStorage.setItem(STORAGE_KEYS.PHRASES, JSON.stringify(motivationalPhrases));
      } else {
        motivationalPhrases = FALLBACK_PHRASES;
      }
    } catch (e) {
      motivationalPhrases = FALLBACK_PHRASES;
    }
  }
}

/* --------------------------------------------------------------------------
   Helpers de Almacenamiento Local
   -------------------------------------------------------------------------- */
function getJsonStorage(key, defaultVal) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
  } catch {
    return defaultVal;
  }
}

function setJsonStorage(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function updateHomeDashboard() {
  const stats = getJsonStorage(STORAGE_KEYS.STATS, { simulacros: 0, lastGlobal: null });
  const errors = getJsonStorage(STORAGE_KEYS.ERRORS, []);
  const mastered = getJsonStorage(STORAGE_KEYS.MASTERED, []);

  document.getElementById('bankCountLabel').textContent = `${questionBank.length} ítems`;
  document.getElementById('masteredCountLabel').textContent = `${mastered.length} dominadas`;
  document.getElementById('statSimulacros').textContent = stats.simulacros;
  document.getElementById('statGlobalEst').textContent = stats.lastGlobal !== null ? `${stats.lastGlobal}/500` : '---';
  document.getElementById('statErrorsCount').textContent = errors.length;
  document.getElementById('tagErrorBadge').textContent = `${errors.length} pendientes`;
}

function switchView(viewId) {
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(viewId).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  stopTimer();
  examState.active = false;
  updateHomeDashboard();
  switchView('viewHome');
}

/* --------------------------------------------------------------------------
   Selección Inteligente de Preguntas
   -------------------------------------------------------------------------- */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function selectSmartQuestions(count) {
  const errors = new Set(getJsonStorage(STORAGE_KEYS.ERRORS, []));
  const seen = new Set(getJsonStorage(STORAGE_KEYS.SEEN, []));
  const mastered = new Set(getJsonStorage(STORAGE_KEYS.MASTERED, []));

  // Prioridad 1: Preguntas en cuaderno de errores
  // Prioridad 2: Preguntas nunca vistas
  // Prioridad 3: Preguntas vistas pero no dominadas
  // Prioridad 4: Preguntas ya dominadas
  const p1 = shuffleArray(questionBank.filter(q => errors.has(q.id)));
  const p2 = shuffleArray(questionBank.filter(q => !seen.has(q.id) && !errors.has(q.id)));
  const p3 = shuffleArray(questionBank.filter(q => seen.has(q.id) && !mastered.has(q.id) && !errors.has(q.id)));
  const p4 = shuffleArray(questionBank.filter(q => mastered.has(q.id) && !errors.has(q.id)));

  const ordered = [...p1, ...p2, ...p3, ...p4];
  return ordered.slice(0, Math.min(count, ordered.length));
}

function selectBalancedExamQuestions(count) {
  const areas = ['Lectura Crítica', 'Matemáticas', 'Sociales y Ciudadanas', 'Ciencias Naturales', 'Inglés'];
  const perArea = Math.floor(count / areas.length);
  let selected = [];

  areas.forEach(area => {
    const pool = shuffleArray(questionBank.filter(q => q.area === area));
    selected = selected.concat(pool.slice(0, perArea));
  });

  if (selected.length < count) {
    const usedIds = new Set(selected.map(q => q.id));
    const remaining = shuffleArray(questionBank.filter(q => !usedIds.has(q.id)));
    selected = selected.concat(remaining.slice(0, count - selected.length));
  }

  return shuffleArray(selected).slice(0, count);
}

/* --------------------------------------------------------------------------
   Inicio de Simulacros y Práctica Rápida
   -------------------------------------------------------------------------- */
function startSimulation(mode) {
  if (questionBank.length === 0) {
    alert('No hay preguntas cargadas en el banco.');
    return;
  }

  stopTimer();

  let selectedQuestions = [];
  let modeLabel = '';
  let timed = false;
  let totalSeconds = 0;

  if (mode === 'contrarreloj') {
    modeLabel = 'Simulacro Contra Reloj';
    selectedQuestions = selectBalancedExamQuestions(15);
    timed = true;
    totalSeconds = 30 * 60; // 30 minutos para 15 ítems
  } else if (mode === 'integral') {
    modeLabel = 'Simulacro Integral';
    selectedQuestions = selectBalancedExamQuestions(30);
    timed = true;
    totalSeconds = 64 * 60; // 64 minutos recalculados para 30 ítems (~2m08s/ítem)
  } else if (mode === 'rapida') {
    modeLabel = 'Práctica Rápida Inteligente';
    selectedQuestions = selectSmartQuestions(questionBank.length);
    timed = false;
  }

  examState = {
    active: true,
    mode,
    modeLabel,
    questions: selectedQuestions,
    currentIndex: 0,
    answers: {},
    struck: {},
    highlights: {},
    timed,
    totalSeconds,
    remainingSeconds: totalSeconds,
    startTime: Date.now(),
    timerInterval: null
  };

  document.getElementById('examModeTitle').textContent = modeLabel;
  const smartBanner = document.getElementById('smartPracticeBanner');
  smartBanner.style.display = mode === 'rapida' ? 'flex' : 'none';

  const timerEl = document.getElementById('examTimer');
  timerEl.classList.remove('warning');
  if (timed) {
    timerEl.textContent = formatTime(totalSeconds);
    startTimer();
  } else {
    timerEl.textContent = 'Sin límite';
  }

  switchView('viewExam');
  renderCurrentQuestion();
}

function startErrorPractice() {
  const errorIds = getJsonStorage(STORAGE_KEYS.ERRORS, []);
  const errorQuestions = questionBank.filter(q => errorIds.includes(q.id));
  if (errorQuestions.length === 0) {
    alert('¡No tienes errores pendientes en tu cuaderno!');
    return;
  }

  stopTimer();
  examState = {
    active: true,
    mode: 'errores',
    modeLabel: 'Repaso Cuaderno de Errores',
    questions: shuffleArray(errorQuestions),
    currentIndex: 0,
    answers: {},
    struck: {},
    highlights: {},
    timed: false,
    totalSeconds: 0,
    remainingSeconds: 0,
    startTime: Date.now(),
    timerInterval: null
  };

  document.getElementById('examModeTitle').textContent = examState.modeLabel;
  document.getElementById('smartPracticeBanner').style.display = 'none';
  document.getElementById('examTimer').textContent = 'Repaso';
  document.getElementById('examTimer').classList.remove('warning');

  switchView('viewExam');
  renderCurrentQuestion();
}

function startTimer() {
  const timerEl = document.getElementById('examTimer');
  examState.timerInterval = setInterval(() => {
    examState.remainingSeconds--;
    timerEl.textContent = formatTime(Math.max(0, examState.remainingSeconds));
    if (examState.remainingSeconds <= 180) {
      timerEl.classList.add('warning');
    }
    if (examState.remainingSeconds <= 0) {
      stopTimer();
      alert('⏰ ¡Se ha agotado el tiempo del simulacro! Calculando tus resultados...');
      finishExamNow();
    }
  }, 1000);
}

function stopTimer() {
  if (examState.timerInterval) {
    clearInterval(examState.timerInterval);
    examState.timerInterval = null;
  }
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/* --------------------------------------------------------------------------
   Renderizado de Preguntas, Subrayado y Tachado
   -------------------------------------------------------------------------- */
function renderCurrentQuestion() {
  const q = examState.questions[examState.currentIndex];
  const total = examState.questions.length;
  const idx = examState.currentIndex;

  document.getElementById('examSubInfo').textContent =
    examState.mode === 'rapida'
      ? `Ítem ${idx + 1} (Banco adaptativo de ${total} disponibles)`
      : `Pregunta ${idx + 1} de ${total}`;

  const answeredCount = Object.keys(examState.answers).length;
  document.getElementById('answeredStatusText').textContent = `Respondidas: ${answeredCount}`;

  if (examState.mode === 'rapida') {
    document.getElementById('smartAnsweredCounter').textContent = answeredCount;
    const hint = document.getElementById('smartBadgeHint');
    if (answeredCount > 10) {
      hint.innerHTML = '✅ <strong>¡Meta superada! Ya puedes finalizar y generar tu insignia.</strong>';
    } else {
      const faltan = 11 - answeredCount;
      hint.textContent = `(Responde ${faltan} pregunta${faltan === 1 ? '' : 's'} más para desbloquear tu insignia al finalizar).`;
    }
  }

  const pct = examState.mode === 'rapida'
    ? Math.min(100, Math.round((answeredCount / 11) * 100))
    : Math.round(((idx + 1) / total) * 100);
  document.getElementById('examProgressFill').style.width = `${pct}%`;

  document.getElementById('qArea').textContent = q.area;
  document.getElementById('qComp').textContent = q.competencia || 'Competencia ICFES';

  const contextEl = document.getElementById('qContext');
  if (examState.highlights[q.id]) {
    contextEl.innerHTML = examState.highlights[q.id];
  } else {
    contextEl.textContent = q.texto;
  }

  document.getElementById('qStem').textContent = q.enunciado;

  const letters = ['A', 'B', 'C', 'D'];
  const selectedOpt = examState.answers[q.id];
  const struckList = examState.struck[q.id] || [];

  const optionsContainer = document.getElementById('qOptions');
  optionsContainer.innerHTML = '';

  q.opciones.forEach((optText, optIdx) => {
    const row = document.createElement('div');
    row.className = 'option-row';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    if (selectedOpt === optIdx) btn.classList.add('selected');
    if (struckList.includes(optIdx)) btn.classList.add('struck');

    btn.innerHTML = `
      <span class="option-letter">${letters[optIdx]}</span>
      <span>${escapeHtml(optText)}</span>
    `;
    btn.onclick = () => selectOption(q.id, optIdx);

    const strikeBtn = document.createElement('button');
    strikeBtn.type = 'button';
    strikeBtn.className = 'strike-toggle';
    strikeBtn.title = 'Tachar / destachar opción';
    strikeBtn.textContent = '✕';
    strikeBtn.onclick = () => toggleStrikeOption(q.id, optIdx);

    row.appendChild(btn);
    row.appendChild(strikeBtn);
    optionsContainer.appendChild(row);
  });

  document.getElementById('btnPrevQ').disabled = idx === 0;
  const nextBtn = document.getElementById('btnNextQ');
  if (idx === total - 1) {
    nextBtn.textContent = 'Finalizar Simulacro ✓';
    nextBtn.className = 'btn btn-emerald';
    nextBtn.onclick = () => finishExamNow();
  } else {
    nextBtn.textContent = 'Siguiente →';
    nextBtn.className = 'btn btn-primary';
    nextBtn.onclick = () => navigateQuestion(1);
  }
}

function selectOption(qId, optIdx) {
  examState.answers[qId] = optIdx;
  renderCurrentQuestion();
}

function toggleStrikeOption(qId, optIdx) {
  if (!examState.struck[qId]) examState.struck[qId] = [];
  const arr = examState.struck[qId];
  const pos = arr.indexOf(optIdx);
  if (pos >= 0) arr.splice(pos, 1);
  else arr.push(optIdx);
  renderCurrentQuestion();
}

function navigateQuestion(delta) {
  const next = examState.currentIndex + delta;
  if (next >= 0 && next < examState.questions.length) {
    examState.currentIndex = next;
    renderCurrentQuestion();
  }
}

function highlightSelection() {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed) {
    alert('Selecciona con el cursor una frase del texto de lectura antes de pulsar Subrayar.');
    return;
  }
  const range = sel.getRangeAt(0);
  const contextEl = document.getElementById('qContext');
  if (!contextEl.contains(range.commonAncestorContainer)) {
    alert('El subrayado funciona sobre el texto de contexto de la pregunta.');
    return;
  }

  try {
    const mark = document.createElement('mark');
    mark.className = 'user-hl';
    range.surroundContents(mark);
    sel.removeAllRanges();
    const q = examState.questions[examState.currentIndex];
    examState.highlights[q.id] = contextEl.innerHTML;
  } catch (e) {
    alert('Selecciona un fragmento continuo dentro del mismo párrafo para subrayarlo.');
  }
}

function clearHighlights() {
  const q = examState.questions[examState.currentIndex];
  delete examState.highlights[q.id];
  renderCurrentQuestion();
}

function confirmFinishExam() {
  const answered = Object.keys(examState.answers).length;
  if (answered === 0) {
    if (confirm('Aún no has respondido ninguna pregunta. ¿Deseas volver al menú principal?')) {
      goHome();
    }
    return;
  }
  if (confirm(`Has respondido ${answered} pregunta(s). ¿Deseas finalizar ahora y ver tus resultados?`)) {
    finishExamNow();
  }
}

/* --------------------------------------------------------------------------
   Finalización, Cálculo de Puntaje Global y Reglas de Insignia
   -------------------------------------------------------------------------- */
function finishExamNow() {
  stopTimer();
  examState.active = false;

  const elapsedSec = Math.max(1, Math.round((Date.now() - examState.startTime) / 1000));
  const seenSet = new Set(getJsonStorage(STORAGE_KEYS.SEEN, []));
  const errorSet = new Set(getJsonStorage(STORAGE_KEYS.ERRORS, []));
  const masteredSet = new Set(getJsonStorage(STORAGE_KEYS.MASTERED, []));

  // En Práctica Rápida o finalización anticipada evaluamos las preguntas respondidas (o todas en simulacros formales)
  const evaluatedQuestions = (examState.mode === 'rapida' || examState.mode === 'errores')
    ? examState.questions.filter(q => examState.answers[q.id] !== undefined)
    : examState.questions;

  if (evaluatedQuestions.length === 0) {
    alert('No respondiste ninguna pregunta en esta sesión.');
    goHome();
    return;
  }

  let correctCount = 0;
  evaluatedQuestions.forEach(q => {
    const userAns = examState.answers[q.id];
    seenSet.add(q.id);
    if (userAns === q.correcta) {
      correctCount++;
      errorSet.delete(q.id);
      masteredSet.add(q.id);
    } else {
      errorSet.add(q.id);
      masteredSet.delete(q.id);
    }
  });

  setJsonStorage(STORAGE_KEYS.SEEN, [...seenSet]);
  setJsonStorage(STORAGE_KEYS.ERRORS, [...errorSet]);
  setJsonStorage(STORAGE_KEYS.MASTERED, [...masteredSet]);

  const totalEval = evaluatedQuestions.length;
  const accuracy = totalEval > 0 ? Math.round((correctCount / totalEval) * 100) : 0;
  // Escala estimada ICFES Saber 11 (150 - 500)
  const globalScore = Math.round(150 + (correctCount / totalEval) * 350);

  let tier = 'En Progreso';
  if (globalScore >= 420) tier = 'Excelencia Superior';
  else if (globalScore >= 360) tier = 'Alto Rendimiento';
  else if (globalScore >= 300) tier = 'Nivel Competente';

  // Actualizar estadísticas globales
  const stats = getJsonStorage(STORAGE_KEYS.STATS, { simulacros: 0, lastGlobal: null });
  stats.simulacros += 1;
  stats.lastGlobal = globalScore;
  setJsonStorage(STORAGE_KEYS.STATS, stats);

  // Regla de elegibilidad para insignia:
  // - Simulacro Contra Reloj: siempre elegible al finalizar
  // - Simulacro Integral: siempre elegible al finalizar
  // - Práctica Rápida Inteligente: elegible si respondió MÁS de 10 preguntas (> 10, es decir >= 11)
  const badgeEligible =
    examState.mode === 'contrarreloj' ||
    examState.mode === 'integral' ||
    (examState.mode === 'rapida' && totalEval > 10);

  const randomPhraseObj = pickRandomMotivationalPhrase();

  lastSessionResult = {
    mode: examState.mode,
    modeLabel: examState.modeLabel,
    correctCount,
    totalEval,
    accuracy,
    globalScore,
    tier,
    timeFormatted: formatTime(elapsedSec),
    dateStr: new Date().toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' }),
    phrase: randomPhraseObj.texto
  };

  // Poblar vista de resultados
  document.getElementById('resModeTag').textContent = examState.modeLabel;
  document.getElementById('resSummarySubtitle').textContent =
    `Evaluaste ${totalEval} preguntas con un puntaje global proyectado de ${globalScore} / 500 puntos.`;
  document.getElementById('resGlobalScore').textContent = globalScore;
  document.getElementById('scoreCircle').style.setProperty('--pct', `${accuracy}%`);
  document.getElementById('resCorrectCount').textContent = `${correctCount} / ${totalEval}`;
  document.getElementById('resAccuracyPct').textContent = `${accuracy}%`;
  document.getElementById('resTimeUsed').textContent = formatTime(elapsedSec);
  document.getElementById('resTierLabel').textContent = tier;

  const unlockedBox = document.getElementById('badgeUnlockedBox');
  const lockedBox = document.getElementById('badgeLockedBox');

  if (badgeEligible) {
    unlockedBox.style.display = 'block';
    lockedBox.style.display = 'none';
  } else {
    unlockedBox.style.display = 'none';
    lockedBox.style.display = examState.mode === 'rapida' ? 'block' : 'none';
  }

  renderResultsReview(evaluatedQuestions);
  switchView('viewResults');
}

function renderResultsReview(questions) {
  const container = document.getElementById('resultsReviewList');
  const letters = ['A', 'B', 'C', 'D'];
  container.innerHTML = '';

  questions.forEach((q, i) => {
    const userAns = examState.answers[q.id];
    const isOk = userAns === q.correcta;

    const div = document.createElement('div');
    div.className = `review-item ${isOk ? 'ok' : 'bad'}`;
    div.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem; flex-wrap:wrap; gap:0.4rem;">
        <span class="q-area">${escapeHtml(q.area)}</span>
        <strong style="color:${isOk ? 'var(--brand-emerald)' : 'var(--brand-rose)'}; font-size:0.85rem;">
          ${isOk ? '✅ Respuesta Correcta' : '❌ Respuesta Incorrecta (Agregada al Cuaderno)'}
        </strong>
      </div>
      <p style="font-weight:700; margin-bottom:0.5rem;">${i + 1}. ${escapeHtml(q.enunciado)}</p>
      <p style="font-size:0.88rem; margin-bottom:0.25rem;">
        Tu elección: <strong>${userAns !== undefined ? `${letters[userAns]}. ${escapeHtml(q.opciones[userAns])}` : 'Sin responder'}</strong>
      </p>
      <p style="font-size:0.88rem; color:var(--brand-emerald); margin-bottom:0.55rem;">
        Clave correcta: <strong>${letters[q.correcta]}. ${escapeHtml(q.opciones[q.correcta])}</strong>
      </p>
      <div style="background:var(--bg-subtle); padding:0.7rem 0.9rem; border-radius:9px; font-size:0.85rem; color:var(--text-secondary);">
        <strong>Justificación:</strong> ${escapeHtml(q.explicacion)}
      </div>
    `;
    container.appendChild(div);
  });
}

/* --------------------------------------------------------------------------
   Generador de Insignia Estudiantil (SOLO nombre editable + frase aleatoria)
   -------------------------------------------------------------------------- */
function pickRandomMotivationalPhrase() {
  const pool = motivationalPhrases.length > 0 ? motivationalPhrases : FALLBACK_PHRASES;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx];
}

function openStudentBadgeModal() {
  if (!lastSessionResult) return;
  // Asignar frase aleatoria nueva cada vez que abre el generador tras terminar
  lastSessionResult.phrase = pickRandomMotivationalPhrase().texto;
  document.getElementById('studentBadgeModal').classList.add('open');
  renderStudentBadge();
}

function closeStudentBadgeModal() {
  document.getElementById('studentBadgeModal').classList.remove('open');
}

function renderStudentBadge() {
  if (!lastSessionResult) return;
  const canvas = document.getElementById('studentBadgeCanvas');
  const ctx = canvas.getContext('2d');
  const studentNameRaw = document.getElementById('studentNameInput').value.trim();
  const studentName = studentNameRaw || 'Estudiante Saber 11°';

  drawBadgeArtwork(ctx, canvas.width, canvas.height, {
    studentName,
    modeLabel: lastSessionResult.modeLabel,
    globalScore: lastSessionResult.globalScore,
    correctText: `${lastSessionResult.correctCount}/${lastSessionResult.totalEval} (${lastSessionResult.accuracy}%)`,
    tier: lastSessionResult.tier,
    dateStr: lastSessionResult.dateStr,
    phrase: lastSessionResult.phrase
  });
}

function drawBadgeArtwork(ctx, w, h, data) {
  ctx.clearRect(0, 0, w, h);

  // Fondo degradado profundo
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#071120');
  bg.addColorStop(0.52, '#112547');
  bg.addColorStop(1, '#1e1b4b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Destellos decorativos
  const glow1 = ctx.createRadialGradient(w * 0.82, h * 0.16, 20, w * 0.82, h * 0.16, 340);
  glow1.addColorStop(0, 'rgba(59, 130, 246, 0.35)');
  glow1.addColorStop(1, 'transparent');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, w, h);

  const glow2 = ctx.createRadialGradient(w * 0.18, h * 0.85, 20, w * 0.18, h * 0.85, 360);
  glow2.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
  glow2.addColorStop(1, 'transparent');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, w, h);

  // Marco dorado / esmeralda
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 4;
  roundRect(ctx, 34, 34, w - 68, h - 68, 36);
  ctx.stroke();

  // Encabezado superior (sin dominios externos)
  ctx.fillStyle = '#6ee7b7';
  ctx.font = '800 24px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('INSIGNIA DE RENDIMIENTO ACADÉMICO', w / 2, 105);

  ctx.fillStyle = '#93c5fd';
  ctx.font = '700 22px Inter, sans-serif';
  ctx.fillText(data.modeLabel.toUpperCase(), w / 2, 145);

  // Medalla central con puntaje proyectado
  const cx = w / 2;
  const cy = 365;

  ctx.beginPath();
  ctx.arc(cx, cy, 152, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fill();

  const ringGrad = ctx.createLinearGradient(cx - 140, cy - 140, cx + 140, cy + 140);
  ringGrad.addColorStop(0, '#34d399');
  ringGrad.addColorStop(0.5, '#60a5fa');
  ringGrad.addColorStop(1, '#fbbf24');
  ctx.beginPath();
  ctx.arc(cx, cy, 136, 0, Math.PI * 2);
  ctx.strokeStyle = ringGrad;
  ctx.lineWidth = 14;
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '700 21px Inter, sans-serif';
  ctx.fillText('PUNTAJE PROYECTADO', cx, cy - 52);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 96px Inter, sans-serif';
  ctx.fillText(String(data.globalScore), cx, cy + 36);

  ctx.fillStyle = '#fbbf24';
  ctx.font = '800 24px Inter, sans-serif';
  ctx.fillText('DE 500 PUNTOS', cx, cy + 78);

  // Nombre del estudiante
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 21px Inter, sans-serif';
  ctx.fillText('OTORGADA A', cx, 575);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 44px Inter, sans-serif';
  ctx.fillText(data.studentName, cx, 630);

  // Chip de nivel y aciertos
  ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
  roundRect(ctx, 130, 668, w - 260, 64, 32);
  ctx.fill();
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#a7f3d0';
  ctx.font = '800 23px Inter, sans-serif';
  ctx.fillText(`${data.tier.toUpperCase()}  ·  ACIERTOS: ${data.correctText}`, cx, 708);

  // Tarjeta con frase motivacional aleatoria
  ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
  roundRect(ctx, 84, 775, w - 168, 210, 24);
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'italic 600 26px Inter, sans-serif';
  wrapCanvasText(ctx, `“${data.phrase}”`, cx, 835, w - 230, 38);

  // Pie de insignia limpio (sin dominios externos)
  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 20px Inter, sans-serif';
  ctx.fillText(`SIMULADOR SABER 11° · ${data.dateStr}`, cx, 1045);
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
}

function downloadStudentBadgePNG() {
  const canvas = document.getElementById('studentBadgeCanvas');
  const link = document.createElement('a');
  const nameSlug = (document.getElementById('studentNameInput').value.trim() || 'estudiante')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  link.download = `insignia-saber11-${nameSlug}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function shareOrCopyBadgeText() {
  if (!lastSessionResult) return;
  const studentName = document.getElementById('studentNameInput').value.trim() || 'Estudiante Saber 11°';
  const msg = `🏅 ¡Logro desbloqueado en Simulador Saber 11°!
👤 ${studentName}
📊 Puntaje proyectado: ${lastSessionResult.globalScore}/500 (${lastSessionResult.tier})
🎯 Modalidad: ${lastSessionResult.modeLabel}
💬 "${lastSessionResult.phrase}"
#Saber11 #ICFES #MetaUniversitaria`;
  navigator.clipboard.writeText(msg).then(() => {
    alert('✅ Texto motivacional copiado al portapapeles. ¡Pégalo junto a tu insignia descargada!');
  }).catch(() => {
    alert(msg);
  });
}

/* --------------------------------------------------------------------------
   Cuaderno de Errores
   -------------------------------------------------------------------------- */
function openErrorNotebook() {
  const errorIds = getJsonStorage(STORAGE_KEYS.ERRORS, []);
  const container = document.getElementById('errorNotebookList');
  const practiceBtn = document.getElementById('btnPracticeErrors');
  const letters = ['A', 'B', 'C', 'D'];

  container.innerHTML = '';
  const errorQuestions = questionBank.filter(q => errorIds.includes(q.id));

  if (errorQuestions.length === 0) {
    practiceBtn.disabled = true;
    container.innerHTML = `
      <div class="results-card">
        <div style="font-size:2.4rem; margin-bottom:0.5rem;">🎉</div>
        <h3>¡Tu Cuaderno de Errores está limpio!</h3>
        <p style="color:var(--text-secondary); font-size:0.9rem;">
          No tienes preguntas falladas pendientes de repaso. Sigue entrenando en los simulacros.
        </p>
      </div>
    `;
  } else {
    practiceBtn.disabled = false;
    errorQuestions.forEach((q, idx) => {
      const card = document.createElement('div');
      card.className = 'error-card';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem; flex-wrap:wrap; gap:0.5rem;">
          <span class="q-area">${escapeHtml(q.area)}</span>
          <button class="btn btn-outline" style="padding:0.3rem 0.7rem; font-size:0.78rem;" onclick="markErrorAsMastered('${q.id}')">
            ✓ Marcar como dominada
          </button>
        </div>
        <p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:0.45rem;">${escapeHtml(q.texto)}</p>
        <p style="font-weight:700; margin-bottom:0.45rem;">${idx + 1}. ${escapeHtml(q.enunciado)}</p>
        <p style="font-size:0.86rem; color:var(--brand-emerald); margin-bottom:0.4rem;">
          Respuesta correcta: <strong>${letters[q.correcta]}. ${escapeHtml(q.opciones[q.correcta])}</strong>
        </p>
        <p style="font-size:0.84rem; color:var(--text-secondary);">
          <strong>Explicación:</strong> ${escapeHtml(q.explicacion)}
        </p>
      `;
      container.appendChild(card);
    });
  }

  switchView('viewErrors');
}

function markErrorAsMastered(qId) {
  const errors = getJsonStorage(STORAGE_KEYS.ERRORS, []).filter(id => id !== qId);
  const mastered = new Set(getJsonStorage(STORAGE_KEYS.MASTERED, []));
  mastered.add(qId);
  setJsonStorage(STORAGE_KEYS.ERRORS, errors);
  setJsonStorage(STORAGE_KEYS.MASTERED, [...mastered]);
  openErrorNotebook();
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
