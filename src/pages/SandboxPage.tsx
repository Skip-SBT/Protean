import Aquarium from '../components/Aquarium';
import AquariumControls, {type AquariumDimensions} from '../components/AquariumControls';
import FloorSubstrate, {type FloorSubstrateHandle} from '../components/substrate/FloorSubstrate';
import SubstratePalette from '../components/substrate/SubstratePalette';
import {type SubstrateId} from '../components/substrate/substrateTypes';
import {Grid, OrbitControls} from '@react-three/drei';
import {Canvas} from '@react-three/fiber';
import React, {useRef, useState} from 'react';

const DEFAULT_DIMS: AquariumDimensions = {width: 6, height: 3, depth: 3};

export default function SandboxPage() {
    const [dims, setDims] = useState<AquariumDimensions>(DEFAULT_DIMS);
    const [selectedSubstrate, setSelectedSubstrate] = useState<SubstrateId | null>(null);
    const [brushRadius, setBrushRadius] = useState(0.5);
    const [isPainting, setIsPainting] = useState(false);
    const floorRef = useRef<FloorSubstrateHandle>(null);

    function toggleSubstrate(id: SubstrateId) {
        setSelectedSubstrate(prev => (prev === id ? null : id));
    }

    return (
        <div style={{width: '100vw', height: '100vh', background: '#0d1b2a'}}>
            <Canvas shadows camera={{position: [8, 6, 8], fov: 50}}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 12, 6]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]} />

                <Aquarium {...dims} />
                <FloorSubstrate
                    ref={floorRef}
                    dims={dims}
                    selected={selectedSubstrate}
                    brushRadius={brushRadius}
                    onPaintStart={() => setIsPainting(true)}
                    onPaintEnd={() => setIsPainting(false)}
                />

                <Grid args={[20, 20]} cellColor="#1a3a2a" sectionColor="#2a5a3a" fadeDistance={30} position={[0, -0.01, 0]} />

                <OrbitControls makeDefault enabled={!isPainting} />
            </Canvas>

            <AquariumControls dims={dims} onChange={setDims} />
            <SubstratePalette
                selected={selectedSubstrate}
                onSelect={toggleSubstrate}
                brushRadius={brushRadius}
                onBrushChange={setBrushRadius}
                onReset={() => floorRef.current?.reset()}
            />

            <div
                style={{
                    position: 'absolute',
                    bottom: 100,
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
