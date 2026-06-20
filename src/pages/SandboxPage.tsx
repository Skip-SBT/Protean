import AquariumControls, {AquariumDimensions} from '../components/AquariumControls';
import {Grid, OrbitControls} from '@react-three/drei';
import {Canvas} from '@react-three/fiber';
import React, {useMemo, useState} from 'react';
import * as THREE from 'three';

function Aquarium({width, height, depth}: Readonly<AquariumDimensions>) {
    const t = 0.05; // glass thickness

    const glassMaterial = useMemo(
        () =>
            new THREE.MeshPhysicalMaterial({
                color: '#a8dde9',
                transparent: true,
                opacity: 0.15,
                roughness: 0,
                metalness: 0.05,
                side: THREE.DoubleSide,
                depthWrite: false,
            }),
        [],
    );

    return (
        <group>
            {/* Floor */}
            <mesh position={[0, 0, 0]} receiveShadow>
                <boxGeometry args={[width, t, depth]} />
                <meshStandardMaterial color="#1a2510" roughness={1} />
            </mesh>

            {/* Front wall */}
            <mesh position={[0, height / 2, depth / 2 + t / 2]} material={glassMaterial}>
                <boxGeometry args={[width, height, t]} />
            </mesh>

            {/* Back wall */}
            <mesh position={[0, height / 2, -(depth / 2 + t / 2)]} material={glassMaterial}>
                <boxGeometry args={[width, height, t]} />
            </mesh>

            {/* Left wall */}
            <mesh position={[-(width / 2 + t / 2), height / 2, 0]} material={glassMaterial}>
                <boxGeometry args={[t, height, depth]} />
            </mesh>

            {/* Right wall */}
            <mesh position={[width / 2 + t / 2, height / 2, 0]} material={glassMaterial}>
                <boxGeometry args={[t, height, depth]} />
            </mesh>
        </group>
    );
}


const DEFAULT_DIMS: AquariumDimensions = {width: 6, height: 3, depth: 3};

export default function SandboxPage() {
    const [dims, setDims] = useState<AquariumDimensions>(DEFAULT_DIMS);

    return (
        <div style={{width: '100vw', height: '100vh', background: '#0d1b2a'}}>
            <Canvas shadows camera={{position: [8, 6, 8], fov: 50}}>
                <ambientLight intensity={0.5} />
                <directionalLight
                    position={[10, 12, 6]}
                    intensity={1.5}
                    castShadow
                    shadow-mapSize={[2048, 2048]}
                />

                <Aquarium {...dims} />

                <Grid
                    args={[20, 20]}
                    cellColor="#1a3a2a"
                    sectionColor="#2a5a3a"
                    fadeDistance={30}
                    position={[0, -0.01, 0]}
                />

                <OrbitControls makeDefault maxPolarAngle={Math.PI / 2.05} />
            </Canvas>

            {/* The controls panel sits outside Canvas — it's plain HTML/MUI */}
            <AquariumControls dims={dims} onChange={setDims} />

            <div
                style={{
                    position: 'absolute',
                    bottom: 16,
                    left: 16,
                    color: '#4a7a5a',
                    fontFamily: 'monospace',
                    fontSize: 12,
                    pointerEvents: 'none',
                    lineHeight: 1.8,
                }}
            >
                <div>Left-drag — rotate</div>
                <div>Right-drag — pan</div>
                <div>Scroll — zoom</div>
            </div>
        </div>
    );
}
