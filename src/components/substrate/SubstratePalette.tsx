import {SUBSTRATES, type SubstrateId} from './substrateTypes';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import {Box, ButtonBase, IconButton, Paper, Slider, Tooltip, Typography} from '@mui/material';
import React from 'react';

interface Props {
    selected: SubstrateId | null;
    onSelect: (id: SubstrateId) => void;
    brushRadius: number;
    onBrushChange: (r: number) => void;
    onReset: () => void;
}

export default function SubstratePalette({selected, onSelect, brushRadius, onBrushChange, onReset}: Readonly<Props>) {
    return (
        <Paper
            elevation={4}
            sx={{
                position: 'absolute',
                bottom: 24,
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                px: 3,
                py: 1.5,
                background: 'rgba(10, 20, 15, 0.88)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(60, 140, 90, 0.3)',
                borderRadius: 3,
                whiteSpace: 'nowrap',
            }}
        >
            <Typography variant="caption" sx={{color: '#6a9a7a', letterSpacing: 1.5, mr: 0.5}}>
                SUBSTRATE
            </Typography>

            {SUBSTRATES.map(s => {
                const active = selected === s.id;
                return (
                    <ButtonBase
                        key={s.id}
                        onClick={() => onSelect(s.id)}
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 0.5,
                            px: 1.5,
                            py: 0.75,
                            borderRadius: 2,
                            border: active ? '2px solid #3a8a5a' : '2px solid transparent',
                            transition: 'border-color 0.15s',
                            '&:hover': {borderColor: 'rgba(60,140,90,0.5)'},
                        }}
                    >
                        <Box
                            sx={{
                                width: 28,
                                height: 28,
                                borderRadius: '50%',
                                background: s.color,
                                boxShadow: active ? `0 0 10px ${s.color}88` : 'none',
                                transition: 'box-shadow 0.15s',
                            }}
                        />
                        <Typography variant="caption" sx={{color: active ? '#ffffff' : '#7aaa8a', fontSize: 10}}>
                            {s.label}
                        </Typography>
                    </ButtonBase>
                );
            })}

            <Box sx={{width: 1, height: 44, background: 'rgba(60,140,90,0.25)', mx: 0.5}} />

            <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 90}}>
                <Typography variant="caption" sx={{color: '#6a9a7a', letterSpacing: 1.5, mb: 0.25}}>
                    BRUSH
                </Typography>
                <Slider
                    value={brushRadius}
                    min={0.2}
                    max={1.5}
                    step={0.1}
                    onChange={(_e, v) => onBrushChange(v as number)}
                    sx={{
                        width: 80,
                        color: '#3a8a5a',
                        '& .MuiSlider-thumb': {width: 10, height: 10},
                        '& .MuiSlider-rail': {opacity: 0.3},
                    }}
                />
            </Box>

            <Box sx={{width: 1, height: 44, background: 'rgba(60,140,90,0.25)', mx: 0.5}} />

            <Tooltip title="Clear all substrate" placement="top">
                <IconButton
                    onClick={onReset}
                    size="small"
                    sx={{color: '#6a9a7a', '&:hover': {color: '#e07050'}}}
                >
                    <RestartAltIcon fontSize="small" />
                </IconButton>
            </Tooltip>
        </Paper>
    );
}
