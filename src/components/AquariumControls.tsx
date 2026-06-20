import {Box, Paper, Slider, Typography} from '@mui/material';
import React from 'react';

export interface AquariumDimensions {
    width: number;
    height: number;
    depth: number;
}

interface Props {
    dims: AquariumDimensions;
    onChange: (next: AquariumDimensions) => void;
}

interface SliderRowProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    onChange: () => void;
}

function SliderRow({label, value, min, max, step, onChange}: Readonly<SliderRowProps>) {
    return (
        <Box sx={{mb: 2}}>
            <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 0.5}}>
                <Typography variant="caption" sx={{color: '#a0c8b0', letterSpacing: 1, textTransform: 'uppercase'}}>
                    {label}
                </Typography>
                <Typography variant="caption" sx={{color: '#ffffff', fontFamily: 'monospace'}}>
                    {value.toFixed(1)}
                </Typography>
            </Box>
            <Slider
                value={value}
                min={min}
                max={max}
                step={step}
                onChange={(_e, v) => onChange(v as number)}
                sx={{
                    color: '#3a8a5a',
                    '& .MuiSlider-thumb': {
                        width: 12,
                        height: 12,
                    },
                    '& .MuiSlider-rail': {
                        opacity: 0.3,
                    },
                }}
            />
        </Box>
    );
}

export default function AquariumControls({dims, onChange}: Readonly<Props>) {
    const set = (key: keyof AquariumDimensions) => (value: number) => onChange({...dims, [key]: value});

    return (
        <Paper
            elevation={4}
            sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                width: 240,
                p: 2.5,
                background: 'rgba(10, 20, 15, 0.85)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(60, 140, 90, 0.3)',
                borderRadius: 2,
            }}
        >
            <Typography variant="overline" sx={{color: '#3a8a5a', letterSpacing: 2, display: 'block', mb: 2, fontWeight: 700}}>
                Tank Dimensions
            </Typography>

            <SliderRow label="Width" value={dims.width} min={2} max={12} step={0.5} onChange={set('width')} />
            <SliderRow label="Height" value={dims.height} min={1} max={6} step={0.5} onChange={set('height')} />
            <SliderRow label="Depth" value={dims.depth} min={1} max={6} step={0.5} onChange={set('depth')} />

            {/* Live volume readout — useful for real tank sizing */}
            <Box sx={{mt: 1, pt: 1.5, borderTop: '1px solid rgba(60,140,90,0.2)'}}>
                <Typography variant="caption" sx={{color: '#6a9a7a'}}>
                    Volume ≈ <span style={{color: '#ffffff'}}>{(dims.width * dims.height * dims.depth * 28.317).toFixed(0)} L</span>
                </Typography>
            </Box>
        </Paper>
    );
}
