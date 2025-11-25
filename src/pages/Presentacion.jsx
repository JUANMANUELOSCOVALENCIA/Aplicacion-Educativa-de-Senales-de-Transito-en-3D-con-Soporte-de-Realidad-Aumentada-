import { FaArrowDown, FaArrowUp } from 'react-icons/fa';
import { useState } from 'react';

function Presentation() {
    const [currentSection, setCurrentSection] = useState(0);

    const sections = [
        'hero',
        'problema-solucion',
        'caracteristicas',
        'como-funciona',
        'tecnologias',
        'beneficios',
        'cta'
    ];

    const nextSection = () => {
        if (currentSection < sections.length - 1) {
            setCurrentSection(currentSection + 1);
        }
    };

    const prevSection = () => {
        if (currentSection > 0) {
            setCurrentSection(currentSection - 1);
        }
    };

    const goToSection = (index) => {
        setCurrentSection(index);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">

            {/* Botonera lateral - Indicadores de sección */}
            <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 bg-white/10 backdrop-blur-md rounded-full px-3 py-4 border border-white/20">
                {sections.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSection(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            currentSection === index
                                ? 'bg-yellow-400 h-8'
                                : 'bg-white/30 hover:bg-white/50'
                        }`}
                        aria-label={`Ir a sección ${index + 1}`}
                    />
                ))}
            </div>

            {/* Flecha arriba - solo visible si NO estamos en la primera sección */}
            {currentSection > 0 && (
                <button
                    onClick={prevSection}
                    className="fixed left-1/2 -translate-x-1/2 top-6 z-40 w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white hover:bg-white/20 hover:scale-110 transition-all duration-300"
                >
                    <FaArrowUp size={20} />
                </button>
            )}

            {/* Flecha abajo - solo visible si NO estamos en la última sección */}
            {currentSection < sections.length - 1 && (
                <button
                    onClick={nextSection}
                    className="fixed left-1/2 -translate-x-1/2 bottom-6 z-40 w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white hover:bg-white/20 hover:scale-110 animate-bounce transition-all duration-300"
                >
                    <FaArrowDown size={20} />
                </button>
            )}

            {/* Contenedor de secciones - Ahora vertical */}
            <div
                className="transition-transform duration-700 ease-in-out"
                style={{ transform: `translateY(-${currentSection * 100}vh)` }}
            >

                {/* SECCIÓN 1: HERO */}
                <section className="h-screen flex items-center justify-center px-4">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="text-8xl mb-6 animate-bounce">🚦</div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 bg-clip-text text-transparent">
                                Señales de Tránsito
                            </span>
                            <br />
                            <span className="text-white">Bolivia</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-300 mb-12">
                            Aprende con Realidad Aumentada
                        </p>

                        <div className="flex justify-center gap-8 md:gap-16 mb-16">
                            <div className="text-center">
                                <div className="text-4xl md:text-5xl font-bold text-red-500 mb-2">10</div>
                                <div className="text-sm md:text-base text-gray-400">Señales</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">3D</div>
                                <div className="text-sm md:text-base text-gray-400">Modelos</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl md:text-5xl font-bold text-green-500 mb-2">AR</div>
                                <div className="text-sm md:text-base text-gray-400">Realidad</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECCIÓN 2: PROBLEMA VS SOLUCIÓN */}
                <section className="h-screen flex items-center justify-center px-4">
                    <div className="max-w-6xl mx-auto w-full">
                        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12">
                            El Problema y la Solución
                        </h2>

                        <div className="grid md:grid-cols-2 gap-8 relative">
                            <div className="bg-red-500/10 backdrop-blur-md rounded-2xl p-8 border border-red-500/30 hover:scale-105 transition-transform duration-300">
                                <div className="text-6xl mb-4">❌</div>
                                <h3 className="text-3xl font-bold text-white mb-6">Antes</h3>
                                <ul className="space-y-4 text-lg text-gray-300">
                                    <li className="flex items-start">
                                        <span className="mr-3 text-red-400">•</span>
                                        <span>Estudiar con libros aburridos</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-3 text-red-400">•</span>
                                        <span>Difícil de memorizar señales</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-3 text-red-400">•</span>
                                        <span>Sin práctica real</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-3 text-red-400">•</span>
                                        <span>Aprendizaje pasivo</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-500 via-yellow-400 to-green-500 rounded-full text-white font-bold text-lg z-10 shadow-lg shadow-yellow-500/50">
                                VS
                            </div>

                            <div className="bg-green-500/10 backdrop-blur-md rounded-2xl p-8 border border-green-500/30 hover:scale-105 transition-transform duration-300">
                                <div className="text-6xl mb-4">✅</div>
                                <h3 className="text-3xl font-bold text-white mb-6">Ahora</h3>
                                <ul className="space-y-4 text-lg text-gray-300">
                                    <li className="flex items-start">
                                        <span className="mr-3 text-green-400">•</span>
                                        <span>Modelos 3D interactivos</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-3 text-green-400">•</span>
                                        <span>Realidad aumentada inmersiva</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-3 text-green-400">•</span>
                                        <span>Aprendizaje visual y práctico</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-3 text-green-400">•</span>
                                        <span>Experiencia memorable</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECCIÓN 3: CARACTERÍSTICAS */}
                <section className="h-screen flex items-center justify-center px-4">
                    <div className="max-w-6xl mx-auto w-full">
                        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12">
                            ¿Qué puedes hacer?
                        </h2>

                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-105 relative overflow-hidden group">
                                <div className="absolute top-4 right-4 text-7xl font-bold text-white/5 group-hover:text-white/10 transition-all">01</div>
                                <div className="text-6xl mb-4">💻</div>
                                <h3 className="text-2xl font-bold text-white mb-3">Explora en 3D</h3>
                                <p className="text-gray-400 text-lg">Rota y observa cada señal desde todos los ángulos en tu PC</p>
                            </div>

                            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-yellow-400/50 transition-all duration-300 hover:transform hover:scale-105 relative overflow-hidden group">
                                <div className="absolute top-4 right-4 text-7xl font-bold text-white/5 group-hover:text-white/10 transition-all">02</div>
                                <div className="text-6xl mb-4">📱</div>
                                <h3 className="text-2xl font-bold text-white mb-3">Practica en AR</h3>
                                <p className="text-gray-400 text-lg">Proyecta señales en el mundo real usando tu smartphone</p>
                            </div>

                            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-green-500/50 transition-all duration-300 hover:transform hover:scale-105 relative overflow-hidden group">
                                <div className="absolute top-4 right-4 text-7xl font-bold text-white/5 group-hover:text-white/10 transition-all">03</div>
                                <div className="text-6xl mb-4">🎓</div>
                                <h3 className="text-2xl font-bold text-white mb-3">Aprueba el Examen</h3>
                                <p className="text-gray-400 text-lg">Información completa para obtener tu licencia de conducir</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECCIÓN 4: CÓMO FUNCIONA */}
                <section className="h-screen flex items-center justify-center px-4">
                    <div className="max-w-5xl mx-auto w-full">
                        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12">
                            ¿Cómo funciona?
                        </h2>

                        <div className="space-y-6">
                            <div className="flex items-start gap-6 bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-red-500/30 transition-all duration-300">
                                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-red-500/30">
                                    1
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Selecciona una señal</h3>
                                    <p className="text-gray-400 text-lg">Elige entre 10 señales de tránsito bolivianas desde la interfaz</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-yellow-400/30 transition-all duration-300">
                                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-slate-900 shadow-lg shadow-yellow-400/30">
                                    2
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Visualiza en 3D</h3>
                                    <p className="text-gray-400 text-lg">Explora el modelo tridimensional, rótalo y aprende sus características</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-green-500/30 transition-all duration-300">
                                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-green-500/30">
                                    3
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Activa AR en tu móvil</h3>
                                    <p className="text-gray-400 text-lg">Usa la cámara para ver señales en tamaño real en tu entorno</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECCIÓN 5: TECNOLOGÍAS */}
                <section className="h-screen flex items-center justify-center px-4">
                    <div className="max-w-4xl mx-auto w-full text-center">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                            Tecnologías de Vanguardia
                        </h2>

                        <p className="text-xl text-gray-300 mb-12">
                            Desarrollado con las mejores herramientas del mercado
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-red-500/30 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300 hover:scale-110">
                                <div className="text-5xl mb-3">⚛️</div>
                                <h3 className="text-xl font-bold text-red-400 mb-2">React 18</h3>
                                <p className="text-gray-400 text-sm">Framework moderno</p>
                            </div>

                            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-yellow-400/30 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300 hover:scale-110">
                                <div className="text-5xl mb-3">🎨</div>
                                <h3 className="text-xl font-bold text-yellow-400 mb-2">Three.js</h3>
                                <p className="text-gray-400 text-sm">Gráficos 3D</p>
                            </div>

                            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-green-500/30 hover:border-green-500 hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300 hover:scale-110">
                                <div className="text-5xl mb-3">📱</div>
                                <h3 className="text-xl font-bold text-green-400 mb-2">AR.js</h3>
                                <p className="text-gray-400 text-sm">Realidad Aumentada</p>
                            </div>

                            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-orange-500/30 hover:border-orange-500 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 hover:scale-110">
                                <div className="text-5xl mb-3">🔲</div>
                                <h3 className="text-xl font-bold text-orange-400 mb-2">A-Frame</h3>
                                <p className="text-gray-400 text-sm">WebVR/AR</p>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-red-500/10 via-yellow-400/10 to-green-500/10 backdrop-blur-md rounded-2xl p-8 border border-white/10">
                            <p className="text-gray-300 text-lg">
                                Combinación perfecta de tecnologías web para crear una experiencia educativa inmersiva y accesible desde cualquier dispositivo
                            </p>
                        </div>
                    </div>
                </section>

                {/* SECCIÓN 6: BENEFICIOS */}
                <section className="h-screen flex items-center justify-center px-4">
                    <div className="max-w-6xl mx-auto w-full">
                        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-12">
                            Beneficios Únicos
                        </h2>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-gradient-to-br from-red-500/10 to-red-600/10 backdrop-blur-md rounded-2xl p-8 border border-red-500/30 hover:scale-105 transition-transform duration-300">
                                <div className="text-5xl mb-4">🧠</div>
                                <h3 className="text-2xl font-bold text-white mb-3">Aprendizaje Efectivo</h3>
                                <p className="text-gray-300 text-lg">La visualización 3D mejora la retención de información hasta en un 80%</p>
                            </div>

                            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-500/10 backdrop-blur-md rounded-2xl p-8 border border-yellow-400/30 hover:scale-105 transition-transform duration-300">
                                <div className="text-5xl mb-4">⚡</div>
                                <h3 className="text-2xl font-bold text-white mb-3">Ahorra Tiempo</h3>
                                <p className="text-gray-300 text-lg">Aprende más rápido que con métodos tradicionales de estudio</p>
                            </div>

                            <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 backdrop-blur-md rounded-2xl p-8 border border-green-500/30 hover:scale-105 transition-transform duration-300">
                                <div className="text-5xl mb-4">🌍</div>
                                <h3 className="text-2xl font-bold text-white mb-3">Acceso Total</h3>
                                <p className="text-gray-300 text-lg">Disponible 24/7 desde cualquier dispositivo con internet</p>
                            </div>

                            <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 backdrop-blur-md rounded-2xl p-8 border border-orange-500/30 hover:scale-105 transition-transform duration-300">
                                <div className="text-5xl mb-4">✨</div>
                                <h3 className="text-2xl font-bold text-white mb-3">Experiencia Única</h3>
                                <p className="text-gray-300 text-lg">Primera app de AR para señales de tránsito en Bolivia</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECCIÓN 7: CTA */}
                <section className="h-screen flex items-center justify-center px-4">
                    <div className="max-w-4xl mx-auto w-full text-center">
                        <div className="text-7xl mb-8 animate-bounce">🚀</div>

                        <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
                            ¡Comienza Ahora!
                        </h2>

                        <div className="mb-8">
                            <p className="text-2xl text-gray-300 mb-2">Acceso completo por solo</p>
                            <p className="text-6xl font-bold bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 bg-clip-text text-transparent">
                                $5.99/mes
                            </p>
                        </div>

                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 mb-8">
                            <h3 className="text-2xl font-bold text-white mb-4">Incluye:</h3>
                            <ul className="space-y-3 text-lg text-gray-300">
                                <li className="flex items-center justify-center gap-3">
                                    <span className="text-green-400">✓</span>
                                    <span>10 señales de tránsito en 3D</span>
                                </li>
                                <li className="flex items-center justify-center gap-3">
                                    <span className="text-green-400">✓</span>
                                    <span>Modo realidad aumentada</span>
                                </li>
                                <li className="flex items-center justify-center gap-3">
                                    <span className="text-green-400">✓</span>
                                    <span>Información detallada de cada señal</span>
                                </li>
                                <li className="flex items-center justify-center gap-3">
                                    <span className="text-green-400">✓</span>
                                    <span>Actualizaciones constantes</span>
                                </li>
                            </ul>
                        </div>

                        <a
                            href="http://localhost:5173"
                            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 hover:from-red-400 hover:via-yellow-300 hover:to-green-400 rounded-full text-white font-bold text-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-yellow-400/50"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span>🎯</span>
                            <span>Abrir Aplicación</span>
                        </a>

                        <p className="text-gray-400 mt-6">Sin compromiso • Cancela cuando quieras</p>
                    </div>
                </section>

            </div>

        </div>
    );
}

export default Presentation;
