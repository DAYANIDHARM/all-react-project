import { Box, Typography } from '@mui/material'
import React from 'react'

const Footer = () => {
    return (
        <div>
            <Box sx={{ bgcolor: 'rgb(32, 35, 41)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '81px 0px' }}>
                <Box>
                    <Box>
                        <Typography variant='p' sx={{ color: 'rgb(158, 158, 158)' }}>
                            <ul style={{ display: 'flex', gap: '20px', listStyle: 'none', textTransform: 'uppercase' }}>
                                <li>characters: 826</li>
                                <li>locations: 126</li>
                                <li>episodes: 51</li></ul>
                        </Typography>
                    </Box>
                    <Box sx={{display: 'flex', justifyContent: 'center'}}>
                        <Typography variant='p' sx={{ color: 'rgb(158, 158, 158)',textAlign: 'center',textTransform: 'uppercase' }}>
                        server status
                        </Typography>
                        <Typography variant='div' sx={{height: '0.5rem',width: '0.5rem',margin: '7px ',borderRadius: '50%',background: 'rgb(85, 204, 68)',textAlign: 'center' }}></Typography>
                        </Box>
                    <Box sx={{display: 'flex', justifyContent: 'center', marginTop: '15px'}}>
                        <Typography variant='p' sx={{color: 'rgb(158, 158, 158)',textAlign: 'center'}}>❮❯ by Axel Fuhrmann 2025</Typography>
                    </Box>
                </Box>
            </Box>
        </div>
    )
}

export default Footer
