import {type AquariumDimensions} from '../AquariumControls';
import {DORMANT_Y, POOL_SIZE, type SubstrateConfig} from './substrateTypes';
import {useFrame} from '@react-three/fiber';
import {InstancedRigidBodies, type RapierRigidBody} from '@react-three/rapier';
import React, {forwardRef, useImperativeHandle, useMemo, useRef} from 'react';

export interface SubstratePoolHandle {
    spawn: (x: number, spawnY: number, z: number, brushRadius: number, count: number) => void;
    reset: () => void;
}

interface Props {
    config: SubstrateConfig;
    dims: AquariumDimensions;
}

const SubstratePool = forwardRef<SubstratePoolHandle, Props>(function SubstratePool({config, dims}, ref) {
    const rigidBodies = useRef<RapierRigidBody[]>(null);
    const nextIndex = useRef(0);
    const freeList = useRef<number[]>([]);
    const activeIndices = useRef(new Set<number>());

    const initialInstances = useMemo(
        () =>
            Array.from({length: POOL_SIZE}, (_, i) => ({
                key: `${config.id}-${i}`,
                position: [0, DORMANT_Y, 0] as [number, number, number],
            })),
        [config.id],
    );

    function allocate(): number | null {
        if (freeList.current.length > 0) return freeList.current.pop()!;
        if (nextIndex.current < POOL_SIZE) return nextIndex.current++;
        return null;
    }

    function parkParticle(i: number) {
        const rb = rigidBodies.current![i];
        rb.setGravityScale(0, false);
        rb.setLinvel({x: 0, y: 0, z: 0}, false);
        rb.setAngvel({x: 0, y: 0, z: 0}, false);
        rb.setTranslation({x: 0, y: DORMANT_Y, z: 0}, false);
        rb.sleep();
    }

    // Every frame: check if any active particle has left the tank and recycle it
    useFrame(() => {
        if (!rigidBodies.current || activeIndices.current.size === 0) return;
        const hw = dims.width / 2 + 0.1;
        const hd = dims.depth / 2 + 0.1;
        const toRecycle: number[] = [];
        for (const i of activeIndices.current) {
            const {x, y, z} = rigidBodies.current[i].translation();
            if (y < -0.3 || Math.abs(x) > hw || Math.abs(z) > hd) {
                toRecycle.push(i);
            }
        }
        for (const i of toRecycle) {
            parkParticle(i);
            activeIndices.current.delete(i);
            freeList.current.push(i);
        }
    });

    useImperativeHandle(ref, () => ({
        spawn(x, spawnY, z, brushRadius, count) {
            if (!rigidBodies.current) return;
            for (let n = 0; n < count; n++) {
                const i = allocate();
                if (i === null) return;
                activeIndices.current.add(i);
                const angle = Math.random() * Math.PI * 2;
                const r = Math.random() * brushRadius;
                const rb = rigidBodies.current[i];
                rb.setGravityScale(1, false);
                rb.setTranslation(
                    {x: x + Math.cos(angle) * r, y: spawnY + Math.random() * 0.2, z: z + Math.sin(angle) * r},
                    true,
                );
                rb.setLinvel({x: 0, y: 0, z: 0}, true);
                rb.setAngvel({x: 0, y: 0, z: 0}, true);
            }
        },
        reset() {
            if (!rigidBodies.current) return;
            for (const i of activeIndices.current) parkParticle(i);
            activeIndices.current.clear();
            nextIndex.current = 0;
            freeList.current = [];
        },
    }));

    return (
        <InstancedRigidBodies
            ref={rigidBodies}
            instances={initialInstances}
            colliders="ball"
            gravityScale={0}
            ccd={true}
            linearDamping={1.2}
            angularDamping={1.5}
            restitution={0}
            friction={0.8}
        >
            <instancedMesh args={[undefined, undefined, POOL_SIZE]} castShadow>
                <sphereGeometry args={[config.particleRadius, 6, 4]} />
                <meshStandardMaterial color={config.color} roughness={config.roughness} metalness={config.metalness} />
            </instancedMesh>
        </InstancedRigidBodies>
    );
});

export default SubstratePool;
