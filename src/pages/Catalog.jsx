import { useState, useEffect } from 'react';
import { getAllSignals } from '../services/supabaseSignalService';
import { subcategoriasReglamentarias } from '../data/signals';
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
            <div className="h-full flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 text-sm">Cargando señales...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-white">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 md:py-3 shadow-lg flex-shrink-0">
                <h1 className="text-lg md:text-2xl font-bold text-white">Catálogo de Señales</h1>
            </div>

            {/* MOBILE: Layout vertical */}
            <div className="flex-1 flex flex-col md:hidden overflow-hidden">
                {/* Visor 3D - CONTENIDO con overflow hidden */}
                <div
                    className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 p-2 flex-shrink-0 relative overflow-hidden isolate"
                    style={{ zIndex: 1 }}
                >
                    <div style={{
                        pointerEvents: 'none',
                        width: '100%',
                        height: '100%',
                        position: 'relative',
                        zIndex: 1,
                        overflow: 'hidden'
                    }}>
                        <ModelViewer modelPath={selectedSignal?.model_url} />
                    </div>
                </div>

                {/* Info señal - POR ENCIMA */}
                <div className="bg-white border-b-2 border-gray-200 flex-shrink-0 relative" style={{ zIndex: 10 }}>
                    <button
                        onClick={() => setShowDetails(!showDetails)}
                        className="w-full px-4 py-3 flex items-center justify-between text-left active:bg-gray-50"
                    >
                        <div className="flex-1 min-w-0 pr-2">
                            <h2 className="text-base font-bold text-gray-800 truncate">{selectedSignal?.nombre}</h2>
                            <p className="text-xs text-blue-600 font-medium">{selectedSignal?.subcategoria}</p>
                        </div>
                        <div className="flex-shrink-0">
                            {showDetails ? (
                                <FaChevronUp className="text-gray-400 text-sm" />
                            ) : (
                                <FaChevronDown className="text-gray-400 text-sm" />
                            )}
                        </div>
                    </button>

                    {showDetails && (
                        <div className="px-4 pb-4 space-y-3 border-t border-gray-100">
                            {selectedSignal?.marker_image_url && (
                                <a
                                    href={selectedSignal.marker_image_url}
                                    download
                                    className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg active:bg-blue-700 text-sm font-semibold shadow-md"
                                >
                                    <FaDownload className="text-xs" />
                                    <span>Descargar Marcador</span>
                                </a>
                            )}

                            <p className="text-xs text-gray-600 leading-relaxed">{selectedSignal?.descripcion}</p>

                            <div className="grid grid-cols-3 gap-2">
                                <InfoBox icon={IoShapesOutline} label="Forma" value={selectedSignal?.forma} small />
                                <InfoBox icon={MdWarning} label="Norma" value={selectedSignal?.normativa?.split('-')[0]?.trim()} small />
                                <InfoBox icon={FaMoneyBillWave} label="Multa" value={selectedSignal?.multa} small />
                            </div>

                            {selectedSignal?.examen && (
                                <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                                    <p className="text-xs font-bold text-blue-900 mb-1">📚 Para el Examen</p>
                                    <p className="text-xs text-gray-600 leading-relaxed">
                                        <strong>P:</strong> {selectedSignal.examen.preguntaFrecuente}
                                    </p>
                                    <p className="text-xs text-green-700 mt-1 leading-relaxed">
                                        <strong>R:</strong> {selectedSignal.examen.respuestaCorrecta}
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Filtros - POR ENCIMA */}
                <div className="bg-gray-50 border-b border-gray-200 overflow-x-auto flex-shrink-0 relative" style={{ zIndex: 10 }}>
                    <div className="flex gap-2 p-2 min-w-max">
                        {subcategoriasReglamentarias.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                                    filter === cat
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'bg-white text-gray-700 border border-gray-200 active:bg-gray-100'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Lista de señales - POR ENCIMA */}
                <div className="flex-1 overflow-y-auto p-3 bg-gray-50 relative" style={{ zIndex: 10 }}>
                    <p className="text-xs font-semibold text-gray-500 mb-2">
                        {filteredSignals.length} señales encontradas
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                        {filteredSignals.map((signal) => (
                            <button
                                key={signal.id}
                                onClick={() => {
                                    setSelectedSignal(signal);
                                    setShowDetails(false);
                                }}
                                className={`p-2.5 rounded-lg text-left active:scale-95 ${
                                    selectedSignal?.id === signal.id
                                        ? 'bg-blue-600 text-white shadow-lg ring-2 ring-blue-400'
                                        : 'bg-white hover:bg-gray-50 shadow-sm border border-gray-200'
                                }`}
                            >
                                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-1.5 ${
                                    selectedSignal?.id === signal.id ? 'bg-white/20' : 'bg-gray-100'
                                }`}>
                                    <span className="text-xl">🚦</span>
                                </div>
                                <h3 className={`font-bold text-xs mb-0.5 line-clamp-2 leading-tight ${
                                    selectedSignal?.id === signal.id ? 'text-white' : 'text-gray-800'
                                }`}>
                                    {signal.nombre}
                                </h3>
                                <p className={`text-[10px] ${
                                    selectedSignal?.id === signal.id ? 'text-white/80' : 'text-gray-500'
                                }`}>
                                    {signal.subcategoria}
                                </p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* DESKTOP: Layout horizontal (70/30) */}
            <div className="hidden md:flex flex-1 overflow-hidden">
                {/* Panel izquierdo - Visor y detalles (70%) */}
                <div className="w-[70%] flex flex-col border-r border-gray-200">
                    {/* Visor 3D */}
                    <div className="h-3/5 bg-gradient-to-br from-gray-50 to-gray-100 p-6">
                        <ModelViewer modelPath={selectedSignal?.model_url} />
                    </div>

                    {/* Detalles */}
                    <div className="flex-1 overflow-y-auto p-6 bg-white">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                                <h2 className="text-2xl font-bold text-gray-800 mb-1">{selectedSignal?.nombre}</h2>
                                <p className="text-sm text-blue-600 font-medium">{selectedSignal?.subcategoria}</p>
                            </div>

                            {selectedSignal?.marker_image_url && (
                                <a
                                    href={selectedSignal.marker_image_url}
                                    download
                                    className="flex items-center space-x-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-base text-sm font-semibold shadow-md hover:shadow-lg"
                                >
                                    <FaDownload />
                                    <span>Descargar</span>
                                </a>
                            )}
                        </div>

                        <p className="text-sm text-gray-600 mb-4 leading-relaxed">{selectedSignal?.descripcion}</p>

                        <div className="grid grid-cols-3 gap-3 mb-4">
                            <InfoBox icon={IoShapesOutline} label="Forma" value={selectedSignal?.forma} />
                            <InfoBox icon={MdWarning} label="Normativa" value={selectedSignal?.normativa} />
                            <InfoBox icon={FaMoneyBillWave} label="Multa" value={selectedSignal?.multa} />
                        </div>

                        {selectedSignal?.examen && (
                            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                                <h3 className="font-bold text-blue-900 text-sm mb-3 flex items-center gap-2">
                                    <span className="text-lg">📚</span>
                                    Para el Examen
                                </h3>
                                <div className="space-y-3 text-sm">
                                    <div>
                                        <strong className="text-gray-700">Pregunta frecuente:</strong>
                                        <p className="text-gray-600 mt-1">{selectedSignal.examen.preguntaFrecuente}</p>
                                    </div>
                                    <div>
                                        <strong className="text-green-700">✓ Respuesta correcta:</strong>
                                        <p className="text-gray-600 mt-1">{selectedSignal.examen.respuestaCorrecta}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Panel derecho - Lista (30%) */}
                <div className="w-[30%] flex flex-col bg-gray-50">
                    <div className="bg-white p-3 border-b border-gray-200 shadow-sm">
                        <p className="text-xs font-semibold text-gray-500 mb-2">Filtrar por:</p>
                        <div className="flex flex-col gap-1.5">
                            {subcategoriasReglamentarias.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setFilter(cat)}
                                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-base text-left ${
                                        filter === cat
                                            ? 'bg-blue-600 text-white shadow-md'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-3">
                        <p className="text-xs font-semibold text-gray-500 mb-2">
                            {filteredSignals.length} señales
                        </p>
                        <div className="space-y-2">
                            {filteredSignals.map((signal) => (
                                <button
                                    key={signal.id}
                                    onClick={() => setSelectedSignal(signal)}
                                    className={`w-full p-3 rounded-lg text-left transition-base flex items-center gap-3 ${
                                        selectedSignal?.id === signal.id
                                            ? 'bg-blue-600 text-white shadow-lg ring-2 ring-blue-400'
                                            : 'bg-white hover:bg-gray-50 hover:shadow-md'
                                    }`}
                                >
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                        selectedSignal?.id === signal.id ? 'bg-white/20' : 'bg-gray-100'
                                    }`}>
                                        <span className="text-xl">🚦</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className={`font-bold text-sm mb-0.5 truncate ${
                                            selectedSignal?.id === signal.id ? 'text-white' : 'text-gray-800'
                                        }`}>
                                            {signal.nombre}
                                        </h3>
                                        <p className={`text-xs truncate ${
                                            selectedSignal?.id === signal.id ? 'text-white/80' : 'text-gray-500'
                                        }`}>
                                            {signal.subcategoria}
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function InfoBox({ icon: Icon, label, value, small }) {
    return (
        <div className={`bg-gray-50 rounded-lg border border-gray-200 ${small ? 'p-1.5' : 'p-3'}`}>
            <div className="flex items-center space-x-1.5 mb-1">
                <Icon className={`text-blue-600 ${small ? 'text-xs' : 'text-base'}`} />
                <span className={`font-medium text-gray-500 ${small ? 'text-[9px]' : 'text-xs'}`}>{label}</span>
            </div>
            <p className={`font-semibold text-gray-800 ${small ? 'text-[10px]' : 'text-sm'} line-clamp-2 leading-tight`}>
                {value}
            </p>
        </div>
    );
}

export default Catalog;