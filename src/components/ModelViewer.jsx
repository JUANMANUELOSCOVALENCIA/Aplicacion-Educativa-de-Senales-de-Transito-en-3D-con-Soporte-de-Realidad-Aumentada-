import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows, Center } from '@react-three/drei';
import { Suspense, useState, useEffect } from 'react';

function Model({ modelPath }) {
    const { scene } = useGLTF(modelPath);
    return (
        <Center>
            <primitive object={scene} />
        </Center>
    );
}

function LoadingBox() {
    return (
        <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#3182ce" wireframe />
        </mesh>
    );
}

function ModelViewer({ modelPath, scale = 1.0 }) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        setIsMobile(window.innerWidth < 768);
    }, []);

    return (
        <div style={{
            width: '100%',
            height: isMobile ? '100%' : '500px',
            borderRadius: '12px',
            overflow: 'hidden',
            background: 'linear-gradient(to bottom, #2d3748, #1a202c)'
        }}>
            <Canvas
                key={modelPath}
                camera={{
                    position: isMobile ? [0, 1 * scale, 2.5 * scale] : [0, 1.5 * scale, 4 * scale],
                    fov: isMobile ? 50 : 45,
                    near: 0.1,
                    far: 1000
                }}
                gl={{ antialias: true }}
            >
                <Suspense fallback={<LoadingBox />}>
                    <ambientLight intensity={0.6} />
                    <directionalLight
                        position={[5, 5, 5]}
                        intensity={1.2}
                        castShadow
                    />
                    <directionalLight
                        position={[-5, 3, -5]}
                        intensity={0.5}
                    />
                    <pointLight position={[0, 3, 0]} intensity={0.5} />

                    <group scale={[scale, scale, scale]}>
                        <Model modelPath={modelPath} />
                    </group>

                    <ContactShadows
                        position={[0, -1, 0]}
                        opacity={0.5}
                        scale={15}
                        blur={2.5}
                        far={4}
                    />

                    <Environment preset="city" />

                    <OrbitControls
                        makeDefault
                        enableZoom={true}
                        enableRotate={!isMobile}
                        enablePan={false}
                        minDistance={1.5}
                        maxDistance={8}
                        minPolarAngle={Math.PI / 4}
                        maxPolarAngle={Math.PI / 1.5}
                        autoRotate={true}
                        autoRotateSpeed={3}
                        enableDamping={true}
                        dampingFactor={0.05}
                        target={[0, 0, 0]}
                    />
                </Suspense>
            </Canvas>
        </div>
    );
}

export default ModelViewer;