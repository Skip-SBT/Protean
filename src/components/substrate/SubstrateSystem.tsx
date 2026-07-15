import SubstratePool, {type SubstratePoolHandle} from './SubstratePool';
import {SUBSTRATES, type SubstrateId} from './substrateTypes';
import {type AquariumDimensions} from '../AquariumControls';
import {type ThreeEvent} from '@react-three/fiber';
import React, {forwardRef, useEffect, useImperativeHandle, useRef, useState} from 'react';
import * as THREE from 'three';

export interface SubstrateSystemHandle {
    reset: () => void;
}

interface Props {
    dims: AquariumDimensions;
    selected: SubstrateId | null;
    brushRadius: number;
    onPaintStart: () => void;
    onPaintEnd: () => void;
}

const SubstrateSystem = forwardRef<SubstrateSystemHandle, Props>(function SubstrateSystem(
    {dims, selected, brushRadius, onPaintStart, onPaintEnd},
    ref,
) {
    const pools = useRef(new Map<SubstrateId, SubstratePoolHandle>());
    const isPainting = useRef(false);
    const indicatorRef = useRef<THREE.Group>(null);

    const [mountedPools, setMountedPools] = useState<Set<SubstrateId>>(new Set());

    const selectedConfig = SUBSTRATES.find(s => s.id === selected);
    const spawnY = dims.height + 0.5;
    const particlesPerEvent = Math.max(1, Math.round(brushRadius * 3));

    // Mount the pool for a substrate the moment it is selected — NOT inside
    // onPointerDown. Doing it inside a pointer handler triggered a React
    // re-render mid-gesture that broke R3F's pointer capture, so onPointerUp
    // never fired and isPainting stayed true permanently.
    useEffect(() => {
        if (selected && !mountedPools.has(selected)) {
            setMountedPools(prev => new Set([...prev, selected]));
        }
    }, [selected]); // eslint-disable-line react-hooks/exhaustive-deps

    // Safety valve: if the pointer is released anywhere outside the floor plane
    // (e.g. user drags off the canvas), reset paint state so OrbitControls
    // re-enables and isPainting.current can't stay true indefinitely.
    useEffect(() => {
        function handleGlobalUp() {
            if (isPainting.current) {
                isPainting.current = false;
                onPaintEnd();
            }
        }
        window.addEventListener('pointerup', handleGlobalUp);
        return () => window.removeEventListener('pointerup', handleGlobalUp);
    }, [onPaintEnd]);

    useImperativeHandle(ref, () => ({
        reset() {
            for (const pool of pools.current.values()) pool.reset();
        },
    }));

    function pour(e: ThreeEvent<PointerEvent>) {
        e.stopPropagation();
        pools.current.get(selected!)?.spawn(e.point.x, spawnY, e.point.z, brushRadius, particlesPerEvent);
    }

    function onDown(e: ThreeEvent<PointerEvent>) {
        if (!selected) return;
        e.stopPropagation();
        isPainting.current = true;
        onPaintStart();
        pour(e);
    }

    function onMove(e: ThreeEvent<PointerEvent>) {
        if (indicatorRef.current) {
            indicatorRef.current.position.set(e.point.x, 0.03, e.point.z);
            indicatorRef.current.visible = true;
        }
        if (isPainting.current) pour(e);
    }

    function onUp() {
        isPainting.current = false;
        onPaintEnd();
    }

    function onLeave() {
        if (indicatorRef.current) indicatorRef.current.visible = false;
        onUp();
    }

    return (
        <>
            {SUBSTRATES.filter(s => mountedPools.has(s.id)).map(config => (
                <SubstratePool
                    key={config.id}
                    ref={el => { if (el) pools.current.set(config.id, el); }}
                    config={config}
                    dims={dims}
                />
            ))}

            {selected && selectedConfig && (
                <>
                    <mesh
                        position={[0, 0.02, 0]}
                        rotation={[-Math.PI / 2, 0, 0]}
                        visible={false}
                        onPointerDown={onDown}
                        onPointerMove={onMove}
                        onPointerUp={onUp}
                        onPointerLeave={onLeave}
                    >
                        <planeGeometry args={[dims.width, dims.depth]} />
                    </mesh>

                    <group
                        ref={el => {
                            (indicatorRef as React.MutableRefObject<THREE.Group | null>).current = el;
                            if (el) el.visible = false;
                        }}
                        scale={[brushRadius, 1, brushRadius]}
                    >
                        <mesh rotation={[-Math.PI / 2, 0, 0]}>
                            <ringGeometry args={[0.88, 1.0, 48]} />
                            <meshBasicMaterial color={selectedConfig.color} transparent opacity={0.9} side={THREE.DoubleSide} depthWrite={false} />
                        </mesh>
                        <mesh rotation={[-Math.PI / 2, 0, 0]}>
                            <circleGeometry args={[0.88, 48]} />
                            <meshBasicMaterial color={selectedConfig.color} transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} />
                        </mesh>
                    </group>
                </>
            )}
        </>
    );
});

export default SubstrateSystem;
