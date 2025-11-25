// src/data/signals.js

export const signals = [
    // ========== SEÑALES REGLAMENTARIAS ==========
    {
        id: 1,
        nombre: "Alto / STOP",
        categoria: "Reglamentarias",
        subcategoria: "Obligación",
        descripcion: "Detención OBLIGATORIA del vehículo. El conductor debe detenerse completamente antes de la línea de parada, verificar que no vengan vehículos y solo entonces puede continuar.",
        modelPath: "/models/senal_alto.glb",
        markerImagePath: "/marker-images/altoM.png",
        normativa: "Ley 3988 - Artículo 45",
        multa: "Bs. 500",
        color: "#E53E3E",
        examen: {
            importancia: "MUY ALTA",
            preguntaFrecuente: "¿Qué debe hacer al ver esta señal?",
            respuestaCorrecta: "Detenerse completamente antes de la línea",
            errorComun: "Hacer 'rolling stop' (no detenerse completamente)"
        },
        forma: "Octágono",
        colores: "Fondo rojo, letras blancas"
    },
    {
        id: 2,
        nombre: "Ceda el Paso",
        categoria: "Reglamentarias",
        subcategoria: "Prioridad",
        descripcion: "El conductor debe ceder el paso a los vehículos que circulan por la vía preferente. Reduzca velocidad y esté listo para detenerse si es necesario.",
        modelPath: "/models/ceda_el_paso.glb",
        markerImagePath: "/markers/cedaelpaso.png",
        normativa: "Ley 3988 - Artículo 46",
        multa: "Bs. 300",
        color: "#DD6B20",
        examen: {
            importancia: "ALTA",
            preguntaFrecuente: "¿Diferencia entre ALTO y Ceda el Paso?",
            respuestaCorrecta: "ALTO requiere detención total, Ceda el Paso solo si vienen vehículos",
            errorComun: "No reducir velocidad al acercarse"
        },
        forma: "Triángulo invertido",
        colores: "Fondo blanco, borde rojo"
    },
    {
        id: 3,
        nombre: "Velocidad Máxima 80 km/h",
        categoria: "Reglamentarias",
        subcategoria: "Restricción de velocidad",
        descripcion: "Velocidad máxima permitida: 80 km/h. No se puede circular a mayor velocidad desde este punto hasta que otra señal indique lo contrario.",
        modelPath: "/models/max.glb",
        markerImagePath: "/markers/maxM.png",
        normativa: "Ley 3988 - Artículo 48",
        multa: "Bs. 1000 (más suspensión de licencia)",
        color: "#3182CE",
        examen: {
            importancia: "ALTA",
            preguntaFrecuente: "¿La velocidad máxima aplica hasta cuándo?",
            respuestaCorrecta: "Hasta que otra señal indique diferente o termine la zona",
            errorComun: "Pensar que solo aplica cerca de la señal"
        },
        forma: "Círculo",
        colores: "Fondo blanco, borde rojo, números negros"
    },
    {
        id: 4,
        nombre: "Velocidad Minima 40 km/h",
        categoria: "Reglamentarias",
        subcategoria: "Restricción de velocidad",
        descripcion: "Velocidad máxima permitida: 60 km/h. Común en avenidas principales y zonas urbanas.",
        modelPath: "/models/min.glb",
        markerImagePath: "/markers/minM.png",
        normativa: "Ley 3988 - Artículo 48",
        multa: "Bs. 1000 (más suspensión de licencia)",
        color: "#3182CE",
        examen: {
            importancia: "ALTA",
            preguntaFrecuente: "¿Puedo circular a 55 km/h si la señal dice 60?",
            respuestaCorrecta: "Sí, es la velocidad MÁXIMA, no la obligatoria",
            errorComun: "No ajustar velocidad según condiciones climáticas"
        },
        forma: "Círculo",
        colores: "Fondo blanco, borde rojo, números negros"
    },
    {
        id: 5,
        nombre: "Prohibido Girar a la Izquierda",
        categoria: "Reglamentarias",
        subcategoria: "Prohibición",
        descripcion: "No está permitido girar a la izquierda en esta intersección. Debe continuar recto o girar a la derecha.",
        modelPath: "/models/no_giro_izq.glb",
        markerImagePath: "/markers/izqM.png",
        normativa: "Ley 3988 - Artículo 50",
        multa: "Bs. 200",
        color: "#E53E3E",
        examen: {
            importancia: "MEDIA",
            preguntaFrecuente: "¿Puedo hacer U-turn si está prohibido girar a la izquierda?",
            respuestaCorrecta: "No, si está prohibido girar a izquierda, también el U-turn",
            errorComun: "Confundir con prohibido girar a la derecha"
        },
        forma: "Círculo",
        colores: "Fondo blanco, borde y símbolo rojos, flecha negra tachada"
    },
    {
        id: 6,
        nombre: "Prohibido Girar a la Derecha",
        categoria: "Reglamentarias",
        subcategoria: "Prohibición",
        descripcion: "No está permitido girar a la derecha en esta intersección. Debe continuar recto o girar a la izquierda.",
        modelPath: "/models/no_giro_der.glb",
        markerImagePath: "/markers/derM.png",
        normativa: "Ley 3988 - Artículo 50",
        multa: "Bs. 200",
        color: "#E53E3E",
        examen: {
            importancia: "MEDIA",
            preguntaFrecuente: "¿Esta señal aplica también a motocicletas?",
            respuestaCorrecta: "Sí, aplica a TODOS los vehículos",
            errorComun: "No ver la señal al estar enfocado en el tráfico"
        },
        forma: "Círculo",
        colores: "Fondo blanco, borde y símbolo rojos, flecha negra tachada"
    },
    {
        id: 7,
        nombre: "Prohibido U-Turn (Vuelta en U)",
        categoria: "Reglamentarias",
        subcategoria: "Prohibición",
        descripcion: "No está permitido hacer retorno o vuelta en U en este punto. Común en avenidas principales y autopistas.",
        modelPath: "/models/no_giro_u.glb",
        markerImagePath: "/markers/uM.png",
        normativa: "Ley 3988 - Artículo 50",
        multa: "Bs. 300",
        color: "#E53E3E",
        examen: {
            importancia: "MEDIA",
            preguntaFrecuente: "¿Dónde suele estar prohibido el U-turn?",
            respuestaCorrecta: "En puentes, túneles, curvas, intersecciones, y donde haya señal",
            errorComun: "Hacer U-turn en lugares peligrosos sin señal"
        },
        forma: "Círculo",
        colores: "Fondo blanco, borde rojo, flecha negra tachada"
    },
    {
        id: 8,
        nombre: "Prohibido Adelantar",
        categoria: "Reglamentarias",
        subcategoria: "Prohibición",
        descripcion: "No está permitido adelantar a otros vehículos. Común en curvas, puentes y zonas de poca visibilidad.",
        modelPath: "/models/no_adelantar.glb",
        markerImagePath: "/markers/adelantarM.png",
        normativa: "Ley 3988 - Artículo 51",
        multa: "Bs. 1500 (falta muy grave)",
        color: "#E53E3E",
        examen: {
            importancia: "MUY ALTA",
            preguntaFrecuente: "¿Por qué es peligroso adelantar en curvas?",
            respuestaCorrecta: "Porque no se puede ver si viene tráfico en sentido contrario",
            errorComun: "Adelantar pensando que no viene nadie"
        },
        forma: "Círculo",
        colores: "Fondo blanco, borde rojo, dos autos negros tachados"
    },
    {
        id: 9,
        nombre: "Prohibido Estacionar",
        categoria: "Reglamentarias",
        subcategoria: "Prohibición",
        descripcion: "No está permitido estacionar el vehículo en esta zona. Sí puede detenerse brevemente para subir o bajar pasajeros.",
        modelPath: "/models/prohibido-estacionar.glb",
        markerPath: "/markers/prohibido-estacionar-marker.patt",
        normativa: "Ley 3988 - Artículo 52",
        multa: "Bs. 200 (más grúa Bs. 150)",
        color: "#3182CE",
        examen: {
            importancia: "MEDIA",
            preguntaFrecuente: "¿Diferencia entre prohibido estacionar y prohibido detenerse?",
            respuestaCorrecta: "Prohibido estacionar: puede detenerse brevemente. Prohibido detenerse: NO puede parar",
            errorComun: "Estacionar 'solo un momento'"
        },
        forma: "Círculo",
        colores: "Fondo azul, borde rojo, E tachada"
    },
    {
        id: 10,
        nombre: "Parada Obligatoria (Buses)",
        categoria: "Reglamentarias",
        subcategoria: "Obligación",
        descripcion: "Parada obligatoria para buses de transporte público. Los buses deben detenerse en este punto.",
        modelPath: "/models/parada-bus.glb",
        markerPath: "/markers/parada-bus-marker.patt",
        normativa: "Ley 3988 - Artículo 47",
        multa: "Bs. 300 (para conductores de buses)",
        color: "#38A169",
        examen: {
            importancia: "BAJA",
            preguntaFrecuente: "¿Puedo estacionar en una parada de bus?",
            respuestaCorrecta: "No, está prohibido obstruir paradas de transporte público",
            errorComun: "Estacionar 'solo un momento' en parada de bus"
        },
        forma: "Cuadrado o rectángulo",
        colores: "Fondo azul, símbolo blanco"
    },
];

// Categorías para filtrado
export const categorias = [
    "Todas",
    "Reglamentarias",
    "Preventivas", // Para cuando agregues después
    "Informativas", // Para cuando agregues después
    "Prioridad" // Para cuando agregues después
];

// Subcategorías reglamentarias
export const subcategoriasReglamentarias = [
    "Todas",
    "Obligación",
    "Prohibición",
    "Restricción de velocidad",
    "Prioridad"
];

// Información educativa adicional
export const infoEducativa = {
    consejoGeneral: "En el examen de manejo, las señales reglamentarias son las MÁS importantes. Debes conocer TODAS perfectamente.",

    consejosEstudio: [
        "Estudia primero las señales de ALTO, Ceda el Paso y velocidades - son las más preguntadas",
        "Practica distinguir entre prohibiciones similares (girar izquierda vs derecha)",
        "Memoriza las multas - a veces preguntan cuál falta es más grave",
        "Recuerda: círculo con borde rojo = PROHIBICIÓN o RESTRICCIÓN"
    ],

    erroresFrecuentesExamen: [
        "Confundir ALTO con Ceda el Paso",
        "No saber hasta dónde aplica una velocidad máxima",
        "Pensar que prohibido estacionar = prohibido detenerse",
        "No conocer las multas de las faltas graves"
    ],

    formasPorCategoria: {
        reglamentarias: {
            circulo: "Prohibiciones y restricciones (borde rojo)",
            octogono: "ALTO/STOP únicamente",
            trianguloInvertido: "Ceda el Paso únicamente",
            cuadrado: "Información y órdenes"
        }
    }
};

// Función para obtener señales por categoría
export const getSignalsByCategory = (category) => {
    if (category === "Todas") return signals;
    return signals.filter(signal => signal.categoria === category);
};

// Función para obtener señales por subcategoría
export const getSignalsBySubcategory = (subcategory) => {
    if (subcategory === "Todas") return signals.filter(s => s.categoria === "Reglamentarias");
    return signals.filter(signal =>
        signal.categoria === "Reglamentarias" && signal.subcategoria === subcategory
    );
};

// Para cuando agregues más categorías después
export const signalsPreventivas = [
    // Aquí agregarás las preventivas después
    // Ejemplo:
    // {
    //   id: 101,
    //   nombre: "Curva Peligrosa Derecha",
    //   categoria: "Preventivas",
    //   ...
    // }
];

export const signalsInformativas = [
    // Aquí agregarás las informativas después
];

export const signalsPrioridad = [
    // Aquí agregarás las de prioridad después
];