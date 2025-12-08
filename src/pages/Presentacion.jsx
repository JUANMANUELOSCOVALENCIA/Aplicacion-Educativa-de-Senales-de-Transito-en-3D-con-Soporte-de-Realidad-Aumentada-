import { FaArrowDown, FaArrowUp, FaRocket } from 'react-icons/fa';
import { useState } from 'react';
import { Link } from "react-router-dom";

function Presentation() {
    const [currentSection, setCurrentSection] = useState(0);

    const sections = [
        'portada',
        'problema',
        'solucion',
        'justificacion',
        'objetivos',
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
        <div className="min-h-screen bg-slate-900 overflow-hidden">
            {/* Controles de navegación */}
            <div className="fixed right-2 md:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2 md:gap-6">
                {currentSection > 0 && (
                    <button onClick={prevSection} className="w-8 h-8 md:w-12 md:h-12 flex items-center justify-center bg-slate-800 rounded-full border border-slate-700 text-white hover:bg-slate-700 hover:scale-110 transition-all duration-300">
                        <FaArrowUp className="text-xs md:text-base" />
                    </button>
                )}

                <div className="flex flex-col gap-1 md:gap-3 bg-slate-800 rounded-full px-1 md:px-3 py-2 md:py-4 border border-slate-700 items-center">
                    {sections.map((_, index) => (
                        <button key={index} onClick={() => goToSection(index)} className={`w-1 h-1 md:w-3 md:h-3 rounded-full transition-all duration-300 ${currentSection === index ? 'bg-blue-500 h-3 md:h-8' : 'bg-slate-600 hover:bg-slate-500'}`} aria-label={`Ir a sección ${index + 1}`} />
                    ))}
                </div>

                {currentSection < sections.length - 1 && (
                    <button onClick={nextSection} className="w-8 h-8 md:w-12 md:h-12 flex items-center justify-center bg-slate-800 rounded-full border border-slate-700 text-white hover:bg-slate-700 hover:scale-110 animate-bounce transition-all duration-300">
                        <FaArrowDown className="text-xs md:text-base" />
                    </button>
                )}
            </div>

            {/* Contenedor de secciones */}
            <div className="transition-transform duration-700 ease-in-out" style={{ transform: `translateY(-${currentSection * 100}vh)` }}>

                {/* DIAPOSITIVA 1: PORTADA */}
                <section className="h-screen flex items-center justify-center px-3 md:px-8 py-6 md:py-8">
                    <div className="text-center max-w-6xl mx-auto w-full">
                        <div className="text-3xl md:text-8xl mb-3 md:mb-6">🚦</div>
                        <h1 className="text-sm sm:text-lg md:text-4xl font-bold mb-3 md:mb-6 text-white leading-tight px-2">
                            APLICACIÓN WEB CON REALIDAD AUMENTADA<br />
                            PARA LA ENSEÑANZA DE SEÑALIZACIÓN VIAL<br />
                            EN BOLIVIA
                        </h1>
                        <p className="text-xs md:text-xl text-blue-400 mb-4 md:mb-10 px-2">
                            Modernización de la educación vial mediante tecnologías inmersivas
                        </p>
                        <div className="mb-3 md:mb-6 flex justify-center">
                            <div className="w-20 h-20 md:w-56 md:h-56 bg-slate-800 rounded-xl md:rounded-2xl border border-slate-700 p-2 md:p-4 flex items-center justify-center">
                                <img src="/images/logo.png" alt="Logo Universidad" className="w-full h-full object-contain" />
                            </div>
                        </div>
                        <div className="bg-slate-800 rounded-xl md:rounded-2xl p-2 md:p-6 border border-slate-700 inline-block">
                            <div className="space-y-0.5 md:space-y-2 text-gray-300 text-[9px] md:text-sm">
                                <p><strong className="text-white">Estudiante:</strong> Juan Manuel Osco Valencia</p>
                                <p><strong className="text-white">Docente:</strong> Ing. Gabriel Alejandro Choque Callizaya</p>
                                <p><strong className="text-white">Gestión:</strong> II-2025</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* DIAPOSITIVA 2: PROBLEMA */}
                <section className="h-screen flex items-center justify-center px-3 md:px-8 py-6 overflow-y-auto">
                    <div className="max-w-6xl mx-auto w-full my-auto">
                        <h2 className="text-xl md:text-5xl font-bold text-center text-white mb-3 md:mb-8">
                            La Problemática Actual
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-6 mb-3 md:mb-6">
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2.5 md:p-6 border border-red-600">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-3">📚</div>
                                <h3 className="text-xs md:text-xl font-bold text-red-500 mb-1 md:mb-2">Enseñanza Tradicional</h3>
                                <p className="text-gray-300 text-[9px] md:text-sm leading-tight">Manuales impresos sin interactividad</p>
                            </div>
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2.5 md:p-6 border border-orange-600">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-3">🧩</div>
                                <h3 className="text-xs md:text-xl font-bold text-orange-500 mb-1 md:mb-2">Barreras Pedagógicas</h3>
                                <p className="text-gray-300 text-[9px] md:text-sm leading-tight">Difícil visualizar conceptos espaciales</p>
                            </div>
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2.5 md:p-6 border border-yellow-600">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-3">⚖️</div>
                                <h3 className="text-xs md:text-xl font-bold text-yellow-500 mb-1 md:mb-2">Brecha Teoría-Práctica</h3>
                                <p className="text-gray-300 text-[9px] md:text-sm leading-tight">Desconexión Ley 3988 y aplicación</p>
                            </div>
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2.5 md:p-6 border border-blue-600">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-3">🔄</div>
                                <h3 className="text-xs md:text-xl font-bold text-blue-500 mb-1 md:mb-2">Necesidad Modernización</h3>
                                <p className="text-gray-300 text-[9px] md:text-sm leading-tight">Nuevas generaciones requieren digital</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-3 md:gap-12">
                            <div className="text-center bg-slate-800 rounded-lg p-1.5 md:p-3 border border-slate-700">
                                <div className="w-12 h-12 md:w-28 md:h-28 bg-slate-700 rounded flex items-center justify-center mb-1 md:mb-2">
                                    <span className="text-xl md:text-5xl">📖</span>
                                </div>
                                <p className="text-gray-400 text-[8px] md:text-sm">Tradicional</p>
                            </div>
                            <div className="text-base md:text-3xl text-red-500 font-bold">VS</div>
                            <div className="text-center bg-slate-800 rounded-lg p-1.5 md:p-3 border border-blue-600">
                                <div className="w-12 h-12 md:w-28 md:h-28 bg-slate-700 rounded flex items-center justify-center mb-1 md:mb-2">
                                    <span className="text-xl md:text-5xl">📱</span>
                                </div>
                                <p className="text-blue-400 text-[8px] md:text-sm font-semibold">Digital</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* DIAPOSITIVA 3: SOLUCIÓN */}
                <section className="h-screen flex items-center justify-center px-3 md:px-8 py-6 overflow-y-auto">
                    <div className="max-w-6xl mx-auto w-full my-auto">
                        <h2 className="text-xl md:text-5xl font-bold text-center text-white mb-3 md:mb-8">
                            Solución Tecnológica
                        </h2>
                        <div className="bg-blue-600 rounded-lg md:rounded-2xl p-3 md:p-8 mb-2 md:mb-4 text-center">
                            <h3 className="text-sm md:text-3xl font-bold text-white mb-1 md:mb-3">
                                PWA con Realidad Aumentada
                            </h3>
                            <p className="text-[10px] md:text-lg text-blue-100">
                                Plataforma moderna e interactiva
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-6">
                            <div className="space-y-2 md:space-y-4">
                                <div className="bg-slate-800 rounded-lg p-2 md:p-4 border border-green-600 flex items-center gap-2">
                                    <div className="text-xl md:text-3xl">🌐</div>
                                    <div>
                                        <h4 className="text-xs md:text-lg font-bold text-green-500">Accesibilidad</h4>
                                        <p className="text-gray-300 text-[9px] md:text-sm">Sin instalaciones</p>
                                    </div>
                                </div>
                                <div className="bg-slate-800 rounded-lg p-2 md:p-4 border border-purple-600 flex items-center gap-2">
                                    <div className="text-xl md:text-3xl">🎮</div>
                                    <div>
                                        <h4 className="text-xs md:text-lg font-bold text-purple-500">Interactividad</h4>
                                        <p className="text-gray-300 text-[9px] md:text-sm">3D + AR</p>
                                    </div>
                                </div>
                                <div className="bg-slate-800 rounded-lg p-2 md:p-4 border border-yellow-600 flex items-center gap-2">
                                    <div className="text-xl md:text-3xl">⚖️</div>
                                    <div>
                                        <h4 className="text-xs md:text-lg font-bold text-yellow-500">Base Legal</h4>
                                        <p className="text-gray-300 text-[9px] md:text-sm">Ley 3988</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-center">
                                <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2 md:p-6 border border-slate-700 w-full aspect-square max-w-[200px] md:max-w-md">
                                    <img src="/images/soluciontecnologica.png" alt="App" className="w-full h-full object-contain rounded" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* DIAPOSITIVA 4: JUSTIFICACIÓN */}
                <section className="h-screen flex items-center justify-center px-3 md:px-8 py-6 overflow-y-auto">
                    <div className="max-w-6xl mx-auto w-full my-auto">
                        <h2 className="text-xl md:text-5xl font-bold text-center text-white mb-3 md:mb-8">
                            Justificación
                        </h2>
                        <div className="grid grid-cols-2 gap-2 md:gap-6">
                            <div className="bg-blue-600 rounded-lg md:rounded-2xl p-3 md:p-8">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-4">🎓</div>
                                <h3 className="text-xs md:text-2xl font-bold text-white mb-1 md:mb-3">Pedagógica</h3>
                                <p className="text-blue-100 text-[9px] md:text-base leading-tight">Visualización 3D mejora retención</p>
                            </div>
                            <div className="bg-green-600 rounded-lg md:rounded-2xl p-3 md:p-8">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-4">👥</div>
                                <h3 className="text-xs md:text-2xl font-bold text-white mb-1 md:mb-3">Social</h3>
                                <p className="text-green-100 text-[9px] md:text-base leading-tight">Acceso democrático universal</p>
                            </div>
                            <div className="bg-purple-600 rounded-lg md:rounded-2xl p-3 md:p-8">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-4">💻</div>
                                <h3 className="text-xs md:text-2xl font-bold text-white mb-1 md:mb-3">Tecnológica</h3>
                                <p className="text-purple-100 text-[9px] md:text-base leading-tight">WebAR sin hardware especial</p>
                            </div>
                            <div className="bg-orange-600 rounded-lg md:rounded-2xl p-3 md:p-8">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-4">⚖️</div>
                                <h3 className="text-xs md:text-2xl font-bold text-white mb-1 md:mb-3">Legal</h3>
                                <p className="text-orange-100 text-[9px] md:text-base leading-tight">Cumplimiento Ley 3988</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* DIAPOSITIVA 5: OBJETIVOS */}
                <section className="h-screen flex items-center justify-center px-3 md:px-8 py-6 overflow-y-auto">
                    <div className="max-w-5xl mx-auto w-full my-auto">
                        <h2 className="text-xl md:text-5xl font-bold text-center text-white mb-3 md:mb-6">
                            Objetivos
                        </h2>
                        <div className="bg-blue-600 rounded-lg md:rounded-2xl p-3 md:p-6 mb-2 md:mb-6">
                            <h3 className="text-sm md:text-2xl font-bold text-white mb-1 md:mb-3">🎯 General</h3>
                            <p className="text-blue-100 text-[9px] md:text-base leading-tight">
                                Desarrollar app web educativa con AR para aprender señales de tránsito reglamentarias de manera interactiva basado en Ley 3988.
                            </p>
                        </div>
                        <div className="bg-slate-800 rounded-lg md:rounded-2xl p-3 md:p-6 border border-slate-700">
                            <h3 className="text-sm md:text-2xl font-bold text-white mb-2 md:mb-4">📋 Específicos</h3>
                            <div className="space-y-1.5 md:space-y-3">
                                <div className="flex gap-2">
                                    <div className="flex-shrink-0 w-5 h-5 md:w-8 md:h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-[9px] md:text-sm">1</div>
                                    <p className="text-gray-300 text-[9px] md:text-sm leading-tight">Catálogo 3D para 10 señales</p>
                                </div>
                                <div className="flex gap-2">
                                    <div className="flex-shrink-0 w-5 h-5 md:w-8 md:h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-[9px] md:text-sm">2</div>
                                    <p className="text-gray-300 text-[9px] md:text-sm leading-tight">AR con marcadores físicos</p>
                                </div>
                                <div className="flex gap-2">
                                    <div className="flex-shrink-0 w-5 h-5 md:w-8 md:h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-[9px] md:text-sm">3</div>
                                    <p className="text-gray-300 text-[9px] md:text-sm leading-tight">Info educativa completa</p>
                                </div>
                                <div className="flex gap-2">
                                    <div className="flex-shrink-0 w-5 h-5 md:w-8 md:h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-[9px] md:text-sm">4</div>
                                    <p className="text-gray-300 text-[9px] md:text-sm leading-tight">Interfaz responsive móvil/desktop</p>
                                </div>
                                <div className="flex gap-2">
                                    <div className="flex-shrink-0 w-5 h-5 md:w-8 md:h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-[9px] md:text-sm">5</div>
                                    <p className="text-gray-300 text-[9px] md:text-sm leading-tight">Sistema cloud storage</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* DIAPOSITIVA 6: CARACTERÍSTICAS */}
                <section className="h-screen flex items-center justify-center px-3 md:px-8 py-6 overflow-y-auto">
                    <div className="max-w-6xl mx-auto w-full my-auto">
                        <h2 className="text-xl md:text-5xl font-bold text-center text-white mb-3 md:mb-8">
                            ¿Qué puedes hacer?
                        </h2>
                        <div className="grid grid-cols-3 gap-2 md:gap-6">
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2 md:p-6 border border-red-600">
                                <div className="w-full aspect-square bg-slate-700 rounded mb-2 md:mb-3 overflow-hidden">
                                    <img src="/images/explora.png" alt="3D" className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-[10px] md:text-xl font-bold text-white mb-1">Explora 3D</h3>
                                <p className="text-gray-400 text-[8px] md:text-sm leading-tight">Rota las señales</p>
                            </div>
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2 md:p-6 border border-yellow-600">
                                <div className="w-full aspect-square bg-slate-700 rounded mb-2 md:mb-3 overflow-hidden">
                                    <img src="/images/practica.png" alt="AR" className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-[10px] md:text-xl font-bold text-white mb-1">Practica AR</h3>
                                <p className="text-gray-400 text-[8px] md:text-sm leading-tight">En tu móvil</p>
                            </div>
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2 md:p-6 border border-green-600">
                                <div className="w-full aspect-square bg-slate-700 rounded mb-2 md:mb-3 overflow-hidden">
                                    <img src="/images/aprueba.png" alt="Examen" className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-[10px] md:text-xl font-bold text-white mb-1">Aprueba</h3>
                                <p className="text-gray-400 text-[8px] md:text-sm leading-tight">Tu examen</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* DIAPOSITIVA 7: CÓMO FUNCIONA */}
                <section className="h-screen flex items-center justify-center px-3 md:px-8 py-6 overflow-y-auto">
                    <div className="max-w-6xl mx-auto w-full my-auto">
                        <h2 className="text-xl md:text-5xl font-bold text-center text-white mb-3 md:mb-8">
                            ¿Cómo funciona?
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-6">
                            <div className="space-y-2 md:space-y-4">
                                <div className="flex items-start gap-2 md:gap-4 bg-slate-800 rounded-lg md:rounded-2xl p-2.5 md:p-6 border border-red-600">
                                    <div className="flex-shrink-0 w-8 h-8 md:w-14 md:h-14 bg-red-600 rounded-lg flex items-center justify-center text-sm md:text-xl font-bold text-white">1</div>
                                    <div>
                                        <h3 className="text-xs md:text-xl font-bold text-white mb-0.5 md:mb-2">Selecciona</h3>
                                        <p className="text-gray-400 text-[9px] md:text-base leading-tight">Elige una señal</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2 md:gap-4 bg-slate-800 rounded-lg md:rounded-2xl p-2.5 md:p-6 border border-yellow-600">
                                    <div className="flex-shrink-0 w-8 h-8 md:w-14 md:h-14 bg-yellow-600 rounded-lg flex items-center justify-center text-sm md:text-xl font-bold text-slate-900">2</div>
                                    <div>
                                        <h3 className="text-xs md:text-xl font-bold text-white mb-0.5 md:mb-2">Visualiza</h3>
                                        <p className="text-gray-400 text-[9px] md:text-base leading-tight">Modelo 3D</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2 md:gap-4 bg-slate-800 rounded-lg md:rounded-2xl p-2.5 md:p-6 border border-green-600">
                                    <div className="flex-shrink-0 w-8 h-8 md:w-14 md:h-14 bg-green-600 rounded-lg flex items-center justify-center text-sm md:text-xl font-bold text-white">3</div>
                                    <div>
                                        <h3 className="text-xs md:text-xl font-bold text-white mb-0.5 md:mb-2">Activa AR</h3>
                                        <p className="text-gray-400 text-[9px] md:text-base leading-tight">En tu móvil</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-center">
                                <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2 md:p-6 border border-slate-700 w-full aspect-square max-w-[200px] md:max-w-md">
                                    <img src="/images/funcion.png" alt="Diagrama" className="w-full h-full object-contain" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* DIAPOSITIVA 8: TECNOLOGÍAS */}
                <section className="h-screen flex items-center justify-center px-3 md:px-8 py-6 overflow-y-auto">
                    <div className="max-w-4xl mx-auto w-full my-auto text-center">
                        <h2 className="text-xl md:text-5xl font-bold text-white mb-2 md:mb-6">
                            Tecnologías
                        </h2>
                        <p className="text-xs md:text-xl text-gray-300 mb-3 md:mb-8">
                            Herramientas de vanguardia
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-6 mb-3 md:mb-8">
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2 md:p-6 border border-red-600">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-3">⚛️</div>
                                <h3 className="text-xs md:text-xl font-bold text-red-500 mb-0.5 md:mb-2">React 18</h3>
                                <p className="text-gray-400 text-[8px] md:text-sm">Framework</p>
                            </div>
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2 md:p-6 border border-yellow-600">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-3">🎨</div>
                                <h3 className="text-xs md:text-xl font-bold text-yellow-500 mb-0.5 md:mb-2">Three.js</h3>
                                <p className="text-gray-400 text-[8px] md:text-sm">3D</p>
                            </div>
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2 md:p-6 border border-green-600">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-3">📱</div>
                                <h3 className="text-xs md:text-xl font-bold text-green-500 mb-0.5 md:mb-2">AR.js</h3>
                                <p className="text-gray-400 text-[8px] md:text-sm">AR</p>
                            </div>
                            <div className="bg-slate-800 rounded-lg md:rounded-2xl p-2 md:p-6 border border-orange-600">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-3">🔲</div>
                                <h3 className="text-xs md:text-xl font-bold text-orange-500 mb-0.5 md:mb-2">A-Frame</h3>
                                <p className="text-gray-400 text-[8px] md:text-sm">WebVR</p>
                            </div>
                        </div>
                        <div className="bg-slate-800 rounded-lg md:rounded-2xl p-3 md:p-6 border border-slate-700">
                            <p className="text-gray-300 text-[9px] md:text-base leading-tight">
                                Tecnologías web para experiencia inmersiva
                            </p>
                        </div>
                    </div>
                </section>

                {/* DIAPOSITIVA 9: BENEFICIOS */}
                <section className="h-screen flex items-center justify-center px-3 md:px-8 py-6 overflow-y-auto">
                    <div className="max-w-6xl mx-auto w-full my-auto">
                        <h2 className="text-xl md:text-5xl font-bold text-center text-white mb-3 md:mb-8">
                            Beneficios
                        </h2>
                        <div className="grid grid-cols-2 gap-2 md:gap-6">
                            <div className="bg-red-600 rounded-lg md:rounded-2xl p-3 md:p-8">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-4">🧠</div>
                                <h3 className="text-xs md:text-2xl font-bold text-white mb-1 md:mb-3">Efectivo</h3>
                                <p className="text-red-100 text-[9px] md:text-base leading-tight">Retención +80%</p>
                            </div>
                            <div className="bg-yellow-600 rounded-lg md:rounded-2xl p-3 md:p-8">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-4">⚡</div>
                                <h3 className="text-xs md:text-2xl font-bold text-white mb-1 md:mb-3">Rápido</h3>
                                <p className="text-yellow-100 text-[9px] md:text-base leading-tight">Aprende más rápido</p>
                            </div>
                            <div className="bg-green-600 rounded-lg md:rounded-2xl p-3 md:p-8">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-4">🌍</div>
                                <h3 className="text-xs md:text-2xl font-bold text-white mb-1 md:mb-3">Acceso</h3>
                                <p className="text-green-100 text-[9px] md:text-base leading-tight">24/7 disponible</p>
                            </div>
                            <div className="bg-orange-600 rounded-lg md:rounded-2xl p-3 md:p-8">
                                <div className="text-2xl md:text-5xl mb-1 md:mb-4">✨</div>
                                <h3 className="text-xs md:text-2xl font-bold text-white mb-1 md:mb-3">Único</h3>
                                <p className="text-orange-100 text-[9px] md:text-base leading-tight">Primera en Bolivia</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* DIAPOSITIVA 10: CTA */}
                <section className="h-screen flex items-center justify-center px-3 md:px-8 py-6">
                    <div className="max-w-4xl mx-auto w-full text-center">
                        <div className="text-3xl md:text-7xl mb-3 md:mb-8">🚀</div>
                        <h2 className="text-2xl md:text-6xl font-bold text-white mb-3 md:mb-4">
                            ¡Comienza Ahora!
                        </h2>
                        <div className="bg-slate-800 rounded-lg md:rounded-2xl p-3 md:p-8 border border-slate-700 mb-3 md:mb-8">
                            <h3 className="text-sm md:text-2xl font-bold text-white mb-2 md:mb-4">Incluye:</h3>
                            <ul className="space-y-1 md:space-y-3 text-xs md:text-lg text-gray-300">
                                <li className="flex items-center justify-center gap-2">
                                    <span className="text-green-500">✓</span>
                                    <span>10 señales en 3D</span>
                                </li>
                                <li className="flex items-center justify-center gap-2">
                                    <span className="text-green-500">✓</span>
                                    <span>Modo AR</span>
                                </li>
                                <li className="flex items-center justify-center gap-2">
                                    <span className="text-green-500">✓</span>
                                    <span>Info completa</span>
                                </li>
                            </ul>
                        </div>
                        <Link to="/catalog" className="inline-flex items-center space-x-2 px-4 md:px-8 py-2 md:py-4 bg-blue-600 text-white rounded-full font-bold text-xs md:text-lg hover:bg-blue-700 hover:scale-105 transition-all">
                            <span>Comenzar</span>
                            <FaRocket />
                        </Link>
                    </div>
                </section>

            </div>
        </div>
    );
}

export default Presentation;