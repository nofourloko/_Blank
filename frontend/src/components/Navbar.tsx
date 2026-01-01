import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, SvgIcon, SvgIconProps } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Login, PersonAdd, Dashboard, Logout } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

const HexagonIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <defs>
      <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a5d6a7" />
        <stop offset="100%" stopColor="#66bb6a" />
      </linearGradient>
    </defs>
    <path d="M12 3
           L20 7.5
           L20 16.5
           L12 21
           L4 16.5
           L4 7.5
           Z"
         fill="url(#greenGradient)"
         stroke="#43a047"
         strokeWidth="0.5"
         strokeLinejoin="round"/>
  </SvgIcon>
);

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{
        backgroundColor: 'rgba(13, 13, 13, 0.7)',
        backdropFilter: 'blur(8px)',
        top: 0,
        zIndex: 1100
      }}
    >
      <Toolbar sx={{ py: 1.5, px: { xs: 2, sm: 4 } }}>
        <Box
          component={RouterLink}
          to="/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            textDecoration: 'none',
            flexGrow: 1,
          }}
        >
          <HexagonIcon sx={{ 
            fontSize: 32,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              transform: 'rotate(-10deg) scale(1.1)',
              filter: 'drop-shadow(0 0 8px rgba(102, 187, 106, 0.5))'
            }
          }} />
          <Typography 
            variant="h6" 
            sx={{ 
              color: '#F2F2F2',
              fontWeight: 300,
              letterSpacing: 1.2,
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                color: '#a5d6a7',
                letterSpacing: '1.5px'
              }
            }}
          >
            Blank
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          {isAuthenticated ? (
            <>
              <Button 
                component={RouterLink} 
                to="/panel"
                variant="outlined"
                startIcon={<Dashboard sx={{ 
                  fontSize: 20,
                  transition: 'margin 0.3s ease-in-out'
                }} />}
                sx={{
                  color: '#F2F2F2',
                  borderColor: 'rgba(242, 242, 242, 0.12)',
                  minWidth: '40px',
                  width: '40px',
                  padding: '6px 8px',
                  transition: 'all 0.3s ease-in-out',
                  '& .MuiButton-startIcon': {
                    margin: 0,
                    transition: 'margin 0.3s ease-in-out'
                  },
                  '&:hover': {
                    width: '120px',
                    padding: '6px 16px',
                    borderColor: 'rgba(242, 242, 242, 0.3)',
                    backgroundColor: 'rgba(242, 242, 242, 0.05)',
                    '& .MuiButton-startIcon': {
                      marginRight: '8px'
                    },
                    '& .button-text': {
                      opacity: 1,
                      width: 'auto',
                      marginLeft: '4px'
                    }
                  },
                  '& .button-text': {
                    opacity: 0,
                    width: 0,
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.3s ease-in-out'
                  }
                }}
              >
                <span className="button-text">Panel</span>
              </Button>
              <Button 
                onClick={logout}
                variant="contained"
                startIcon={<Logout sx={{ 
                  fontSize: 20,
                  transition: 'margin 0.3s ease-in-out'
                }} />}
                sx={{
                  bgcolor: '#F2F2F2',
                  color: '#0D0D0D',
                  border: 'none',
                  minWidth: '40px',
                  width: '40px',
                  padding: '6px 8px',
                  transition: 'all 0.3s ease-in-out',
                  '& .MuiButton-startIcon': {
                    margin: 0,
                    transition: 'margin 0.3s ease-in-out'
                  },
                  '&:hover': {
                    width: '120px',
                    padding: '6px 16px',
                    bgcolor: '#BFBFBF',
                    '& .MuiButton-startIcon': {
                      marginRight: '8px'
                    },
                    '& .button-text': {
                      opacity: 1,
                      width: 'auto',
                      marginLeft: '4px'
                    }
                  },
                  '& .button-text': {
                    opacity: 0,
                    width: 0,
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.3s ease-in-out'
                  }
                }}
              >
                <span className="button-text">Logout</span>
              </Button>
            </>
          ) : (
            <>
              <Button 
                component={RouterLink} 
                to="/login"
                variant="outlined"
                startIcon={<Login sx={{ 
                  fontSize: 20,
                  transition: 'margin 0.3s ease-in-out'
                }} />}
                sx={{
                  color: '#F2F2F2',
                  borderColor: 'rgba(242, 242, 242, 0.12)',
                  minWidth: '40px',
                  width: '40px',
                  padding: '6px 8px',
                  transition: 'all 0.3s ease-in-out',
                  '& .MuiButton-startIcon': {
                    margin: 0,
                    transition: 'margin 0.3s ease-in-out'
                  },
                  '&:hover': {
                    width: '120px',
                    padding: '6px 16px',
                    borderColor: 'rgba(242, 242, 242, 0.3)',
                    backgroundColor: 'rgba(242, 242, 242, 0.05)',
                    '& .MuiButton-startIcon': {
                      marginRight: '8px'
                    },
                    '& .button-text': {
                      opacity: 1,
                      width: 'auto',
                      marginLeft: '4px'
                    }
                  },
                  '& .button-text': {
                    opacity: 0,
                    width: 0,
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.3s ease-in-out'
                  }
                }}
              >
                <span className="button-text">Login</span>
              </Button>
              <Button 
                component={RouterLink} 
                to="/register"
                variant="contained"
                startIcon={<PersonAdd sx={{ 
                  fontSize: 20,
                  transition: 'margin 0.3s ease-in-out'
                }} />}
                sx={{
                  bgcolor: '#F2F2F2',
                  color: '#0D0D0D',
                  border: 'none',
                  minWidth: '40px',
                  width: '40px',
                  padding: '6px 8px',
                  transition: 'all 0.3s ease-in-out',
                  '& .MuiButton-startIcon': {
                    margin: 0,
                    transition: 'margin 0.3s ease-in-out'
                  },
                  '&:hover': {
                    width: '140px',
                    padding: '6px 16px',
                    bgcolor: '#BFBFBF',
                    '& .MuiButton-startIcon': {
                      marginRight: '8px'
                    },
                    '& .button-text': {
                      opacity: 1,
                      width: 'auto',
                      marginLeft: '4px'
                    }
                  },
                  '& .button-text': {
                    opacity: 0,
                    width: 0,
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.3s ease-in-out'
                  }
                }}
              >
                <span className="button-text">Register</span>
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar; 