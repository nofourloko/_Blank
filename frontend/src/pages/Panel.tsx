import React, { useState } from 'react';
import { Box, Typography, Paper, Container, Divider, Button, TextField, InputAdornment } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SearchIcon from '@mui/icons-material/Search';
import { HexagonIcon } from './Login';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { format } from 'date-fns';

const Panel = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [searchQuery, setSearchQuery] = useState('');

  const IconDivider = () => (
    <Divider
      orientation="vertical"
      sx={{
        height: '2rem',
        borderColor: 'rgba(102, 187, 106, 0.3)',
        mx: 2
      }}
    />
  );

  const EnhancedIcon = ({ children }: { children: React.ReactNode }) => (
    <Box
      sx={{
        fontSize: '2rem',
        filter: 'drop-shadow(0 0 8px rgba(102, 187, 106, 0.3))',
        animation: 'pulse 2s infinite',
        '@keyframes pulse': {
          '0%': {
            filter: 'drop-shadow(0 0 8px rgba(102, 187, 106, 0.3))'
          },
          '50%': {
            filter: 'drop-shadow(0 0 12px rgba(102, 187, 106, 0.4))'
          },
          '100%': {
            filter: 'drop-shadow(0 0 8px rgba(102, 187, 106, 0.3))'
          }
        }
      }}
    >
      {children}
    </Box>
  );

  const cardData = [
    {
      icon: '🥗',
      title: 'Diet',
      description: 'Track your diet and nutrition goals.',
      path: '/diets',
      buttonText: 'View diet plan',
      buttonColor: '#424242'
    },
    {
      icon: '📅',
      title: 'Planning Hub',
      description: 'Organize your tasks, set goals, and plan your projects effectively.',
      path: '/planning',
      buttonText: 'Go to Planning',
      buttonColor: '#424242'
    },
    {
      icon: '📔',
      title: 'Journal',
      description: 'Keep track of your thoughts, ideas, and daily reflections.',
      path: '/journal',
      buttonText: 'Open Journal',
      buttonColor: '#424242'
    }
  ];

  const handleDateChange = (value: any) => {
    if (value instanceof Date) {
      setSelectedDate(value);
    }
  };

  const filteredCards = cardData.filter(card => 
    card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ height: '100vh' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ height: '100%' }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            sx={{
              color: '#F2F2F2',
              fontWeight: 300,
              textAlign: 'center',
              mb: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1
            }}
          >
            <HexagonIcon sx={{ width: '4rem', height: '4rem' }} />
            <IconDivider />
            Welcome back {user?.username}!
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: '#BFBFBF',
              textAlign: 'center',
              mb: 4,
              fontWeight: 300
            }}
          >
            This is your personal dashboard where you can manage your tasks and projects.
          </Typography>
        </Box>

        {/* Split Content Area */}
        <Box
          sx={{
            display: 'flex',
            gap: 4,
            height: 'calc(100% - 200px)'
          }}
        >
          {/* Main Content - 3/4 width */}
          <Box
            sx={{
              flex: '0 0 75%',
              display: 'flex',
              flexDirection: 'column',
              gap: 3
            }}
          >
            {/* Search Bar */}
            <Paper
              sx={{
                p: 2,
                borderRadius: 0,
                bgcolor: 'rgba(13, 13, 13, 0.8)',
                backdropFilter: 'blur(10px)',
 
              }}
            >
              <TextField
                fullWidth
                variant="standard"
                placeholder="Search cards..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: 'rgba(102, 187, 106, 0.8)' }} />
                    </InputAdornment>
                  ),
                  sx: {
                    color: '#F2F2F2',
                    '&:before': {
                      borderBottomColor: 'rgba(102, 187, 106, 0.3)'
                    },
                    '&:after': {
                      borderBottomColor: '#66bb6a'
                    },
                    '&:hover:not(.Mui-disabled):before': {
                      borderBottomColor: 'rgba(102, 187, 106, 0.5)'
                    }
                  }
                }}
                sx={{
                  '& .MuiInputBase-input::placeholder': {
                    color: 'rgba(242, 242, 242, 0.5)',
                    opacity: 1
                  }
                }}
              />
            </Paper>

            {/* Cards Grid */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
                gap: 3,
                flex: 1,
                overflowY: 'auto',
                '&::-webkit-scrollbar': {
                  width: '8px',
                },
                '&::-webkit-scrollbar-track': {
                  background: 'rgba(255, 255, 255, 0.05)',
                },
                '&::-webkit-scrollbar-thumb': {
                  background: 'rgba(102, 187, 106, 0.5)',
                  borderRadius: '4px',
                },
                '&::-webkit-scrollbar-thumb:hover': {
                  background: 'rgba(102, 187, 106, 0.7)',
                }
              }}
            >
              {filteredCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Paper
                    sx={{
                      p: 3,
                      borderRadius: 0,
                      bgcolor: 'rgba(13, 13, 13, 0.8)',
                      backdropFilter: 'blur(10px)',
                      borderBottom: '2px solid rgba(102, 187, 106, 0.3)',
                      transition: 'all 0.2s ease-in-out',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 4px 20px rgba(102, 187, 106, 0.2)'
                      }
                    }}
                  >
                    <Typography
                      variant="h5"
                      sx={{
                        color: '#F2F2F2',
                        mb: 2,
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      <EnhancedIcon>{card.icon}</EnhancedIcon>
                      <IconDivider />
                      {card.title}
                    </Typography>
                    
                    <Divider 
                      sx={{ 
                        mb: 2,
                        borderColor: 'rgba(102, 187, 106, 0.2)',
                        '&::before, &::after': {
                          borderColor: 'rgba(102, 187, 106, 0.2)',
                        }
                      }}
                    />

                    <Typography 
                      sx={{ 
                        color: '#BFBFBF', 
                        mb: 3, 
                        minHeight: '48px',
                        fontSize: '0.95rem',
                        lineHeight: 1.5
                      }}
                    >
                      {card.description}
                    </Typography>

                    <Button
                      variant="contained"
                      endIcon={<ArrowForwardIcon />}
                      onClick={() => navigate(card.path)}
                      sx={{
                        bgcolor: card.buttonColor,
                        color: '#fff',
                        textTransform: 'none',
                        fontSize: '0.95rem',
                        px: 2.5,
                        py: 1,
                        borderRadius: 0,
                        transition: 'all 0.2s ease-in-out',
                        boxShadow: `0 2px 10px ${card.buttonColor}40`,
                        '&:hover': {
                          bgcolor: card.buttonColor,
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 15px rgba(102, 187, 106, 0.4)',
                          borderLeft: '3px solid #66bb6a'
                        }
                      }}
                    >
                      {card.buttonText}
                    </Button>
                  </Paper>
                </motion.div>
              ))}
            </Box>
          </Box>

          {/* Calendar Panel - 1/4 width */}
          <Box 
            sx={{ 
              flex: '0 0 25%',
              height: '100%'
            }}
          >
            <Paper
              sx={{
                p: 2,
                borderRadius: 0,
                backgroundColor: 'transparent',
                backdropFilter: 'blur(5px)',
                borderBottom: '2px solid rgba(242, 242, 242, 0.1)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                '& .react-calendar': {
                  width: '100%',
                  height: 'auto',
                  background: 'none',
                  border: 'none',
                  color: '#F2F2F2',
                  lineHeight: '1.125em',
                  '& button': {
                    color: '#F2F2F2',
                    background: 'none',
                    border: 'none',
                    padding: '8px',
                    '&:hover': {
                      background: 'rgba(102, 187, 106, 0.1)'
                    },
                    '&:disabled': {
                      color: 'rgba(255, 255, 255, 0.3)'
                    }
                  },
                  '& .react-calendar__month-view__days__day--neighboringMonth': {
                    '&:not(.react-calendar__month-view__days__day--next)': {
                      color: 'rgba(255, 255, 255, 0.2)'
                    },
                    '&.react-calendar__month-view__days__day--next': {
                      visibility: 'hidden'
                    }
                  },
                  '& .react-calendar__navigation': {
                    height: '44px',
                    marginBottom: '1em',
                    '& button': {
                      minWidth: '44px',
                      background: 'none',
                      '&:disabled': {
                        background: 'none'
                      },
                      '&:enabled:hover, &:enabled:focus': {
                        background: 'rgba(102, 187, 106, 0.1)'
                      }
                    }
                  },
                  '& .react-calendar__month-view__weekdays': {
                    color: '#66bb6a',
                    textAlign: 'center',
                    textTransform: 'uppercase',
                    fontWeight: 'bold',
                    fontSize: '0.45em',
                    abbr: {
                      textDecoration: 'none'
                    }
                  },
                  '& .react-calendar__tile': {
                    maxWidth: '100%',
                    textAlign: 'center',
                    padding: '1em 0.5em',
                    background: 'none',
                    fontSize: '1rem',
                
                    '&:enabled:hover, &:enabled:focus': {
                      background: 'rgba(102, 187, 106, 0.1)',
                      borderRadius: '10%'
                    },
                    '&--now': {
                      background: 'rgba(102, 187, 106, 0.2)',
                      borderRadius: '10%'
                    },
                    '&--active': {
                      background: '#66bb6a',
                      borderRadius: '10%',
                      color: 'white',
                      '&:enabled:hover, &:enabled:focus': {
                        background: '#43a047',
                        borderRadius: '10%'
                      }
                    }
                  },
                  '& .react-calendar__month-view__days__day': {
                    fontSize: '1rem',
                    fontWeight: 500
                  },
                  '& .react-calendar__navigation button': {
                    fontSize: '1rem',
                    fontWeight: 500
                  }
                }
              }}
            >
              <Box sx={{ mb: 2 }}>
                <Typography variant="h6" sx={{ color: '#F2F2F2', mb: 1 }}>
                  Calendar
                </Typography>
                <Typography variant="body2" sx={{ color: '#BFBFBF' }}>
                  {format(selectedDate, 'MMMM d, yyyy')}
                </Typography>
              </Box>
              <Calendar
                onChange={handleDateChange}
                value={selectedDate}
              />
            </Paper>
          </Box>
        </Box>
      </motion.div>
    </Container>
  );
};

export default Panel; 