export type SubstrateId = 'sand' | 'gravel' | 'granite-mix';

export interface SubstrateConfig {
    id: SubstrateId;
    label: string;
    color: string;
    particleRadius: number;
    roughness: number;
    metalness: number;
}

export const SUBSTRATES: SubstrateConfig[] = [
    {id: 'sand',         label: 'Sand',           color: '#c8b878', particleRadius: 0.03,  roughness: 1,    metalness: 0},
    {id: 'gravel',       label: 'Gravel',          color: '#7a6e5e', particleRadius: 0.07,  roughness: 0.9,  metalness: 0},
    {id: 'granite-mix',  label: 'Mixed Granite',   color: '#5a5a6e', particleRadius: 0.055, roughness: 0.85, metalness: 0.1},
];

export const POOL_SIZE = 1500;  // particles pre-allocated per substrate type
export const DORMANT_Y = -100; // inactive particles parked far below the world
