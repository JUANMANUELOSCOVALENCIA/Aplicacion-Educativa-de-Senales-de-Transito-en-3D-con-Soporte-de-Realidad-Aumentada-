
function About() {
    return (
        <div className="about-container">
            <h1>Acerca del Proyecto</h1>

            <div className="about-content">
                <section>
                    <h2>Objetivo</h2>
                    <p>
                        Aplicación educativa para aprender señales de tránsito bolivianas
                        y prepararse para el examen de licencia de conducir.
                    </p>
                </section>

                <section>
                    <h2>Tecnologías</h2>
                    <ul>
                        <li>React 18</li>
                        <li>Three.js + React Three Fiber (Visor 3D)</li>
                        <li>A-Frame + AR.js (Realidad Aumentada)</li>
                    </ul>
                </section>

                <section>
                    <h2>Cómo Usar</h2>
                    <ol>
                        <li><strong>Catálogo:</strong> Estudia las señales en tu computadora</li>
                        <li><strong>Modo AR:</strong> Practica con marcadores impresos en tu celular</li>
                    </ol>
                </section>
            </div>
        </div>
    );
}

export default About;