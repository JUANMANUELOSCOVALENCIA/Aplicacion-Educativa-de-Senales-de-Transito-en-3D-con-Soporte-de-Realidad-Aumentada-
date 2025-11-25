import { useState } from 'react';
import { addSignal } from '../services/supabaseSignalService';
import { signals } from '../data/signals';

function MigrateToSupabase() {
    const [migrating, setMigrating] = useState(false);
    const [progress, setProgress] = useState([]);
    const [completed, setCompleted] = useState(false);
    const [error, setError] = useState(null);

    const addLog = (message) => {
        setProgress(prev => [...prev, message]);
        console.log(message);
    };

    const migrateData = async () => {
        setMigrating(true);
        setProgress([]);
        setError(null);

        try {
            addLog('🚀 Iniciando migración a Supabase...');
            addLog(`📊 Total de señales: ${signals.length}\n`);

            for (let i = 0; i < signals.length; i++) {
                const signal = signals[i];

                addLog(`[${i + 1}/${signals.length}] Procesando: ${signal.nombre}`);

                // Preparar datos
                const signalData = {
                    nombre: signal.nombre,
                    categoria: signal.categoria,
                    subcategoria: signal.subcategoria,
                    descripcion: signal.descripcion,
                    model_url: signal.modelPath,
                    marker_image_url: signal.markerImagePath,
                    normativa: signal.normativa,
                    multa: signal.multa,
                    color: signal.color,
                    forma: signal.forma,
                    colores: signal.colores,
                    examen: signal.examen
                };

                // Guardar en Supabase
                await addSignal(signalData);
                addLog(`   ✅ Guardado exitosamente\n`);
            }

            addLog('═══════════════════════════════');
            addLog('🎉 ¡Migración completada!');
            addLog(`✅ Total migrado: ${signals.length} señales`);
            addLog('═══════════════════════════════');

            setCompleted(true);

        } catch (err) {
            addLog(`\n❌ ERROR: ${err.message}`);
            setError(err.message);
            console.error('Error completo:', err);
        } finally {
            setMigrating(false);
        }
    };

    return (
        <div style={{
            maxWidth: '800px',
            margin: '2rem auto',
            padding: '2rem',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
            <h2>📊 Migrar Datos a Supabase</h2>

            <div style={{
                background: '#E3F2FD',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem',
                borderLeft: '4px solid #2196F3'
            }}>
                <strong>ℹ️ Este paso migra los DATOS a PostgreSQL:</strong>
                <ul style={{ marginTop: '0.5rem', marginBottom: 0, paddingLeft: '1.5rem', fontSize: '0.9rem' }}>
                    <li>Nombres, descripciones, normativas, multas</li>
                    <li>Rutas a archivos (model_url, marker_image_url)</li>
                    <li>Información de examen</li>
                </ul>
            </div>

            {!completed && !migrating && (
                <button
                    onClick={migrateData}
                    style={{
                        padding: '14px 28px',
                        background: '#3182ce',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '16px',
                        cursor: 'pointer',
                        width: '100%',
                        marginBottom: '1rem',
                        fontWeight: '600',
                        transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#2c5aa0'}
                    onMouseOut={(e) => e.target.style.background = '#3182ce'}
                >
                    🚀 Iniciar Migración de Datos
                </button>
            )}

            {migrating && (
                <div style={{
                    padding: '1rem',
                    background: '#FFF9C4',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    textAlign: 'center',
                    border: '1px solid #FBC02D'
                }}>
                    <strong>⏳ Migrando datos...</strong>
                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>
                        Por favor espera, no cierres esta página
                    </p>
                </div>
            )}

            <div style={{
                maxHeight: '400px',
                overflow: 'auto',
                padding: '1rem',
                background: '#1a202c',
                color: '#e2e8f0',
                borderRadius: '8px',
                fontFamily: 'Consolas, Monaco, monospace',
                fontSize: '13px',
                lineHeight: '1.6'
            }}>
                {progress.length > 0 ? (
                    progress.map((line, i) => (
                        <div key={i} style={{ marginBottom: '2px' }}>{line}</div>
                    ))
                ) : (
                    <div style={{ color: '#718096', fontStyle: 'italic' }}>
                        Esperando inicio de migración...
                    </div>
                )}
            </div>

            {completed && (
                <div style={{
                    marginTop: '1rem',
                    padding: '1.5rem',
                    background: '#D1FAE5',
                    borderRadius: '8px',
                    border: '1px solid #34D399'
                }}>
                    <h3 style={{ margin: '0 0 1rem 0', color: '#065F46' }}>
                        ✅ ¡Migración Exitosa!
                    </h3>
                    <p style={{ margin: '0 0 1rem 0', color: '#047857' }}>
                        Todos los datos fueron guardados en Supabase PostgreSQL.
                    </p>
                    <div style={{
                        background: 'white',
                        padding: '1rem',
                        borderRadius: '6px',
                        border: '1px solid #A7F3D0'
                    }}>
                        <strong style={{ color: '#065F46' }}>📋 Siguiente paso:</strong>
                        <p style={{ margin: '0.5rem 0', color: '#065F46', fontSize: '0.9rem' }}>
                            Ve a Supabase Console → Storage y sube manualmente:
                        </p>
                        <ol style={{ paddingLeft: '1.5rem', margin: '0.5rem 0', color: '#065F46' }}>
                            <li>Archivos <code>.glb</code> → bucket <strong>models</strong></li>
                            <li>Archivos <code>.png</code> → bucket <strong>marker-images</strong></li>
                        </ol>
                    </div>
                </div>
            )}

            {error && (
                <div style={{
                    marginTop: '1rem',
                    padding: '1rem',
                    background: '#FEE2E2',
                    borderRadius: '8px',
                    color: '#991B1B',
                    border: '1px solid #FCA5A5'
                }}>
                    <strong>❌ Error en la migración:</strong>
                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>{error}</p>
                </div>
            )}
        </div>
    );
}

export default MigrateToSupabase;