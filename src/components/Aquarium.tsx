import {type AquariumDimensions} from './AquariumControls';
import React, {useMemo} from 'react';
import * as THREE from 'three';

export default function Aquarium({width, height, depth}: Readonly<AquariumDimensions>) {
    const t = 0.05;
    const hw = width / 2, hh = height / 2, hd = depth / 2;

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
            <mesh receiveShadow>
                <boxGeometry args={[width, t, depth]} />
                <meshStandardMaterial color="#1a2510" roughness={1} />
            </mesh>
            <mesh position={[0, hh, hd + t / 2]} material={glassMaterial}>
                <boxGeometry args={[width, height, t]} />
            </mesh>
            <mesh position={[0, hh, -(hd + t / 2)]} material={glassMaterial}>
                <boxGeometry args={[width, height, t]} />
            </mesh>
            <mesh position={[-(hw + t / 2), hh, 0]} material={glassMaterial}>
                <boxGeometry args={[t, height, depth]} />
            </mesh>
            <mesh position={[hw + t / 2, hh, 0]} material={glassMaterial}>
                <boxGeometry args={[t, height, depth]} />
            </mesh>
        </group>
    );
}
