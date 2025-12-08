import { useState, useEffect } from 'react';
import { getAllSignals } from '../services/supabaseSignalService';
import { subcategoriasReglamentarias, modelScales } from '../data/signals';
import ModelViewer from '../components/ModelViewer';
import { MdWarning } from 'react-icons/md';
import { FaMoneyBillWave, FaDownload, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { IoShapesOutline } from 'react-icons/io5';

function Catalog() {
    const [signals, setSignals] = useState([]);
    const [selectedSignal, setSelectedSignal] = useState(null);
    const [filter, setFilter] = useState("Todas");
    const [loading, setLoading] = useState(true);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        loadSignals();
    }, []);

    const loadSignals = async () => {
        try {
            const data = await getAllSignals();
            setSignals(data);
            if (data.length > 0) setSelectedSignal(data[0]);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const filteredSignals = filter === "Todas"
        ? signals
        : signals.filter(s => s.subcategoria === filter);

    if (loading) {
        return (
            <div className="h-full flex items-center justify-center bg-slate-900">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400 text-sm">Cargando señales...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-slate-900 overflow-hidden">
            {/* HEADER */}
            <div className="bg-blue-600 px-4 md:px-6 py-3 shadow-lg flex-shrink-0">
                <h1 className="text-lg md:text-2xl font-bold text-white">Catálogo de Señales de Tránsito</h1>
            </div>

            {/* MOBILE LAYOUT */}
            <div className="md:hidden flex-1 flex flex-col overflow-hidden">
                {/* VISOR 3D MÁS PEQUEÑO EN MOBILE */}
                <div className="h-40 bg-slate-800 p-3 flex-shrink-0 relative overflow-hidden border-b border-slate-700">
                    <div style={{ pointerEvents: 'none', width: '100%', height: '100%' }}>
                        <ModelViewer modelPath={selectedSignal?.model_url} scale={modelScales[selectedSignal?.id] || 1.0} />
                    </div>
                </div>

                <div className="bg-slate-800 border-b border-slate-700 flex-shrink-0 relative" style={{ zIndex: 10 }}>
                    <button onClick={() => setShowDetails(!showDetails)} className="w-full px-4 py-3 flex items-center justify-between text-left active:bg-slate-700">
                        <div className="flex-1 min-w-0 pr-2">
                            <h2 className="text-base font-bold text-white truncate">{selectedSignal?.nombre}</h2>
                            <p className="text-xs text-blue-400 font-medium">{selectedSignal?.subcategoria}</p>
                        </div>
                        <div className="flex-shrink-0">
                            {showDetails ? <FaChevronUp className="text-gray-400" /> : <FaChevronDown className="text-gray-400" />}
                        </div>
                    </button>

                    {showDetails && (
                        <div className="px-4 pb-4 space-y-3 border-t border-slate-700">
                            {selectedSignal?.marker_image_url && (
                                <a href={selectedSignal.marker_image_url} download={`marcador-${selectedSignal.nombre}.png`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700">
                                    <FaDownload className="text-xs" />
                                    <span>Descargar Marcador</span>
                                </a>
                            )}

                            <p className="text-xs text-gray-300 leading-relaxed">{selectedSignal?.descripcion}</p>

                            <div className="grid grid-cols-3 gap-2">
                                <div className="bg-slate-700 rounded p-2 border border-slate-600">
                                    <p className="text-[9px] text-gray-400 mb-1">Forma</p>
                                    <p className="text-[10px] font-bold text-white line-clamp-2">{selectedSignal?.forma}</p>
                                </div>
                                <div className="bg-slate-700 rounded p-2 border border-slate-600">
                                    <p className="text-[9px] text-gray-400 mb-1">Multa</p>
                                    <p className="text-[10px] font-bold text-white">{selectedSignal?.multa}</p>
                                </div>
                                <div className="bg-slate-700 rounded p-2 border border-slate-600">
                                    <p className="text-[9px] text-gray-400 mb-1">Ley</p>
                                    <p className="text-[10px] font-bold text-white line-clamp-2">{selectedSignal?.normativa}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="bg-slate-800 border-b border-slate-700 overflow-x-auto flex-shrink-0 relative" style={{ zIndex: 10 }}>
                    <div className="flex gap-2 p-2 min-w-max">
                        {subcategoriasReglamentarias.map((cat) => (
                            <button key={cat} onClick={() => setFilter(cat)} className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${filter === cat ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-700 text-gray-300 border border-slate-600 hover:bg-slate-600'}`}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* LISTA DE SEÑALES - MÁS ESPACIO EN MOBILE */}
                <div className="flex-1 overflow-y-auto p-3 bg-slate-900 relative" style={{ zIndex: 10 }}>
                    <p className="text-xs font-semibold text-gray-400 mb-2">{filteredSignals.length} señales encontradas</p>
                    <div className="grid grid-cols-2 gap-2">
                        {filteredSignals.map((signal) => (
                            <button key={signal.id} onClick={() => { setSelectedSignal(signal); setShowDetails(false); }} className={`p-2.5 rounded-lg transition-all ${selectedSignal?.id === signal.id ? 'bg-blue-600 text-white shadow-lg ring-2 ring-blue-400' : 'bg-slate-800 text-gray-300 shadow-sm border border-slate-700 hover:bg-slate-700'}`}>
                                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-1.5 ${selectedSignal?.id === signal.id ? 'bg-white/20' : 'bg-slate-700'}`}>
                                    <span className="text-xl">🚦</span>
                                </div>
                                <h3 className={`font-bold text-xs mb-0.5 line-clamp-2 leading-tight ${selectedSignal?.id === signal.id ? 'text-white' : 'text-gray-200'}`}>{signal.nombre}</h3>
                                <p className={`text-[10px] ${selectedSignal?.id === signal.id ? 'text-white/80' : 'text-gray-400'}`}>{signal.subcategoria}</p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* DESKTOP LAYOUT - ÁREA PRINCIPAL MÁS PEQUEÑA PARA DAR ESPACIO A LA BARRA */}
            <div className="hidden md:flex overflow-hidden" style={{ height: 'calc(100% - 300px)' }}>
                <div className="w-1/2 p-6 bg-slate-800 border-r border-slate-700">
                    <div className="w-full h-full">
                        <ModelViewer modelPath={selectedSignal?.model_url} scale={modelScales[selectedSignal?.id] || 1.0} />
                    </div>
                </div>

                <div className="w-1/2 bg-slate-900 flex flex-col overflow-hidden">
                    <div className="px-6 pt-4 pb-3 border-b border-slate-700 flex-shrink-0">
                        <h2 className="text-2xl font-bold text-white mb-2">{selectedSignal?.nombre}</h2>
                        {selectedSignal?.marker_image_url && (
                            <a href={selectedSignal.marker_image_url} download={`marcador-${selectedSignal.nombre}.png`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg">
                                <FaDownload />
                                <span>Descargar Marcador</span>
                            </a>
                        )}
                    </div>

                    <div className="flex-1 overflow-y-auto px-6 py-4">
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm text-gray-300 leading-relaxed">{selectedSignal?.descripcion}</p>
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                <div className="bg-slate-800 rounded-lg p-3 border border-green-600">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <IoShapesOutline className="text-green-500 text-base" />
                                        <span className="text-xs font-medium text-gray-400">Forma</span>
                                    </div>
                                    <p className="text-sm font-semibold text-white">{selectedSignal?.forma}</p>
                                </div>

                                <div className="bg-slate-800 rounded-lg p-3 border border-yellow-600">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <MdWarning className="text-yellow-500 text-base" />
                                        <span className="text-xs font-medium text-gray-400">Normativa</span>
                                    </div>
                                    <p className="text-sm font-semibold text-white">{selectedSignal?.normativa}</p>
                                </div>

                                <div className="bg-slate-800 rounded-lg p-3 border border-orange-600">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <FaMoneyBillWave className="text-orange-500 text-base" />
                                        <span className="text-xs font-medium text-gray-400">Multa</span>
                                    </div>
                                    <p className="text-sm font-semibold text-white">{selectedSignal?.multa}</p>
                                </div>
                            </div>

                            {selectedSignal?.examen && (
                                <div className="bg-blue-600/10 rounded-xl p-4 border border-blue-600">
                                    <h3 className="font-bold text-blue-400 text-sm mb-3 flex items-center gap-2">
                                        <span className="text-lg">📚</span>
                                        Para el Examen
                                    </h3>
                                    <div className="space-y-3 text-sm">
                                        <div>
                                            <strong className="text-gray-300">Pregunta frecuente:</strong>
                                            <p className="text-gray-400 mt-1">{selectedSignal.examen.preguntaFrecuente}</p>
                                        </div>
                                        <div>
                                            <strong className="text-green-400">✓ Respuesta correcta:</strong>
                                            <p className="text-gray-400 mt-1">{selectedSignal.examen.respuestaCorrecta}</p>
                                        </div>
                                        {selectedSignal.examen.errorComun && (
                                            <div>
                                                <strong className="text-red-400">✗ Error común:</strong>
                                                <p className="text-gray-400 mt-1">{selectedSignal.examen.errorComun}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* BARRA INFERIOR - MUCHO MÁS GRANDE (250px) */}
            <div className="hidden md:flex bg-slate-800 border-t border-slate-700 flex-shrink-0 flex-col" style={{ height: '250px' }}>
                <div className="px-6 py-3 border-b border-slate-700 flex-shrink-0">
                    <div className="flex gap-2 overflow-x-auto">
                        {subcategoriasReglamentarias.map((cat) => (
                            <button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${filter === cat ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-700 text-gray-300 hover:bg-slate-600 border border-slate-600'}`}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex-1 px-6 py-4 overflow-x-auto overflow-y-hidden">
                    <div className="flex gap-4 h-full items-center">
                        {filteredSignals.map((signal) => (
                            <button key={signal.id} onClick={() => setSelectedSignal(signal)} className={`flex-shrink-0 p-4 rounded-xl transition-all ${selectedSignal?.id === signal.id ? 'bg-blue-600 text-white shadow-2xl ring-4 ring-blue-500/50 scale-105' : 'bg-slate-700 text-gray-300 hover:bg-slate-600 shadow-lg border border-slate-600 hover:scale-105'}`} style={{ width: '160px' }}>
                                <div className={`w-20 h-20 mx-auto rounded-xl flex items-center justify-center mb-3 ${selectedSignal?.id === signal.id ? 'bg-white/20' : 'bg-slate-600'}`}>
                                    <span className="text-4xl">🚦</span>
                                </div>
                                <p className={`text-sm font-bold text-center ${selectedSignal?.id === signal.id ? 'text-white' : 'text-gray-200'}`} style={{ lineHeight: '1.3', minHeight: '36px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {signal.nombre}
                                </p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Catalog;