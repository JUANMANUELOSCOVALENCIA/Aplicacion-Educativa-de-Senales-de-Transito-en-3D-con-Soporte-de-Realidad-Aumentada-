import { useState, useEffect } from 'react';
import { FaQrcode, FaInfoCircle, FaCheckCircle } from 'react-icons/fa';

function ARMode() {
    const [instructions, setInstructions] = useState(true);

    useEffect(() => {
        // Ocultar instrucciones después de 5 segundos
        const timer = setTimeout(() => {
            setInstructions(false);
        }, 5000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="h-full flex flex-col bg-slate-900">
            {/* Info superior */}
            <div className="bg-blue-600 px-4 py-2.5 md:py-3 shadow-lg flex items-center justify-between flex-shrink-0">
                <div>
                    <h1 className="text-base md:text-xl font-bold text-white">Modo AR</h1>
                    <p className="text-xs text-white/80 hidden md:block">Apunta al marcador impreso</p>
                </div>
                <button
                    onClick={() => setInstructions(true)}
                    className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-all"
                >
                    <FaInfoCircle className="text-white text-lg" />
                </button>
            </div>

            {/* Visor AR */}
            <div className="flex-1 relative">
                <iframe
                    src="/test-ar.html"
                    className="w-full h-full border-0"
                    title="AR Viewer"
                    allow="camera; accelerometer; gyroscope"
                />

                {/* Instrucciones overlay */}
                {instructions && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-10">
                        <div className="bg-slate-800 rounded-2xl p-4 md:p-6 max-w-md w-full shadow-2xl border border-slate-700">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                                    <FaQrcode className="text-blue-500" />
                                    Cómo usar AR
                                </h2>
                                <button
                                    onClick={() => setInstructions(false)}
                                    className="text-gray-400 hover:text-gray-300 text-2xl leading-none"
                                >
                                    ×
                                </button>
                            </div>

                            <div className="space-y-3">
                                <Step number="1" text="Permite el acceso a tu cámara" />
                                <Step number="2" text="Descarga e imprime un marcador desde el Catálogo" />
                                <Step number="3" text="Apunta la cámara al marcador impreso" />
                                <Step number="4" text="Mantén distancia de 20-40cm" />
                                <Step number="5" text="¡El modelo 3D aparecerá sobre el marcador!" />
                            </div>

                            <button
                                onClick={() => setInstructions(false)}
                                className="w-full mt-4 px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg"
                            >
                                Entendido, comenzar
                            </button>
                        </div>
                    </div>
                )}

                {/* Indicador de cámara */}
                <div className="absolute top-4 left-4 bg-slate-800/90 backdrop-blur-sm px-3 py-2 rounded-lg flex items-center gap-2 border border-slate-700">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-white text-xs font-medium">Cámara activa</span>
                </div>
            </div>

            {/* Tips inferior - Solo desktop */}
            <div className="hidden md:block bg-slate-800 px-4 py-3 border-t border-slate-700">
                <div className="flex items-center justify-center gap-6 text-xs text-gray-300">
                    <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-green-500" />
                        <span>Buena iluminación</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-green-500" />
                        <span>Marcador plano</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-green-500" />
                        <span>Distancia 20-40cm</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Step({ number, text }) {
    return (
        <div className="flex items-start gap-3">
            <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs md:text-sm font-bold">{number}</span>
            </div>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">{text}</p>
        </div>
    );
}

export default ARMode;