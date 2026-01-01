import React from 'react'
import { Box } from '@mui/material'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import marblePattern from '../assets/marble-pattern.svg?url'
import { ThemeProvider, CssBaseline, GlobalStyles } from '@mui/material'
import { createTheme } from '@mui/material/styles'
import { theme } from '../theme'
import { AuthProvider } from '../contexts/AuthContext'

const darkTheme = createTheme({
  ...theme,
  palette: {
    ...theme.palette,
    mode: 'dark',
    background: {
      default: '#000000',
      paper: '#121212',
    },
  },
})

const Layout: React.FC = () => {
  return (
    <AuthProvider>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            '*': {
              margin: 0,
              padding: 0,
              boxSizing: 'border-box',
            },
            'html, body': {
              backgroundColor: '#000000',
              color: '#ffffff',
              minHeight: '100vh',
              overflow: 'auto',
            },
            '#root': {
              backgroundColor: '#000000',
              minHeight: '100vh',
              display: 'flex',
              flexDirection: 'column',
            },
            '@keyframes patternFloat': {
              '0%': {
                transform: 'translate(0, 0) scale(1)',
              },
              '25%': {
                transform: 'translate(-1%, 1%) scale(1.05)',
              },
              '50%': {
                transform: 'translate(1%, -1%) scale(1.1)',
              },
              '75%': {
                transform: 'translate(1%, 1%) scale(1.05)',
              },
              '100%': {
                transform: 'translate(0, 0) scale(1)',
              },
            },
            '@keyframes pulseGradient': {
              '0%': {
                opacity: 0.3,
              },
              '50%': {
                opacity: 0.4,
              },
              '100%': {
                opacity: 0.3,
              },
            },
          }}
        />
        <Box 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            minHeight: '100vh',
            width: '100%',
            bgcolor: '#0D0D0D',
            color: '#ffffff',
            overflow: 'auto',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `url("${marblePattern}")`,
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              opacity: 0.95,
              animation: 'patternFloat 20s ease-in-out infinite',
              filter: 'blur(0px)',
              transition: 'all 0.3s ease-in-out',
              zIndex: 0
            },
            '&::after': {
              content: '""',
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0) 0%, #000000 100%)',
              opacity: 0.3,
              animation: 'pulseGradient 8s ease-in-out infinite',
              zIndex: 0
            }
          }}
        >
          <Navbar />
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minHeight: 'calc(100vh - 64px)',
              overflow: 'auto',
              py: 4,
              position: 'relative',
              zIndex: 1
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </ThemeProvider>
    </AuthProvider>
  )
}

export default Layout