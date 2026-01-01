import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Link, 
  Alert,
  IconButton,
  FormControlLabel,
  Checkbox,
  InputAdornment,
  CircularProgress,
  Collapse,
  SvgIcon,
  SvgIconProps
} from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import GoogleIcon from '@mui/icons-material/Google';

export const HexagonIcon = (props: SvgIconProps) => (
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

const Login = () => {
  const { login, error: authError } = useAuth();
  const location = useLocation();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  // Auto-focus email field on mount
  useEffect(() => {
    const emailInput = document.querySelector('input[name="email"]') as HTMLInputElement;
    if (emailInput) {
      emailInput.focus();
    }
  }, []);

  // Handle auth error updates
  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  const validateForm = () => {
    const errors: typeof fieldErrors = {};
    
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear field-specific error when user starts typing
    if (fieldErrors[name as keyof typeof fieldErrors]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
    // Clear general error when user makes any change
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await login(formData);
      if (rememberMe) {
        localStorage.setItem('rememberedEmail', formData.email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }
    } catch (err) {
      console.error('Login failed:', err);
      setError('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // Implement Google OAuth login
    console.log('Google login not implemented yet');
  };

  return (
    <Container 
      maxWidth="xs"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 3,
        py: 4
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ width: '100%' }}
      >
        {/* Logo and Welcome Text */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <HexagonIcon sx={{ 
            fontSize: 80,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              transform: 'rotate(-10deg) scale(1.1)',
              filter: 'drop-shadow(0 0 8px rgba(102, 187, 106, 0.5))'
            }
          }} />
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Typography
              variant="h4"
              sx={{
                color: '#F2F2F2',
                fontWeight: 300,
                mt: 2,
                letterSpacing: '0.05em'
              }}
            >
              Welcome back
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                mt: 1
              }}
            >
              Sign in to continue to your account
            </Typography>
          </motion.div>
        </Box>

        {/* Main Form */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            backgroundColor: 'rgba(13, 13, 13, 0.8)',
            backdropFilter: 'blur(10px)',
            padding: 4,
            borderRadius: 2,
            border: '1px solid rgba(242, 242, 242, 0.1)',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 3
          }}
        >
          <AnimatePresence>
            {(error || Object.keys(fieldErrors).length > 0) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Alert 
                  severity="error" 
                  sx={{ 
                    bgcolor: 'rgba(211, 47, 47, 0.1)',
                    '& .MuiAlert-message': {
                      color: '#ff6b6b'
                    }
                  }}
                >
                  {error || Object.values(fieldErrors)[0]}
                </Alert>
              </motion.div>
            )}
          </AnimatePresence>

          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={!!fieldErrors.email}
            helperText={fieldErrors.email}
            variant="outlined"
            required
            autoComplete="email"
            autoFocus
            sx={{
              '& .MuiOutlinedInput-root': {
                color: '#F2F2F2',
                '& fieldset': {
                  borderColor: 'rgba(242, 242, 242, 0.2)',
                },
                '&:hover fieldset': {
                  borderColor: 'rgba(242, 242, 242, 0.3)',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#66bb6a',
                },
              },
              '& .MuiInputLabel-root': {
                color: '#737373',
                '&.Mui-focused': {
                  color: '#66bb6a',
                },
              },
              '& .MuiFormHelperText-root': {
                color: '#ff6b6b',
              }
            }}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            error={!!fieldErrors.password}
            helperText={fieldErrors.password}
            variant="outlined"
            required
            autoComplete="current-password"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    sx={{ color: 'rgba(242, 242, 242, 0.5)' }}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                color: '#F2F2F2',
                '& fieldset': {
                  borderColor: 'rgba(242, 242, 242, 0.2)',
                },
                '&:hover fieldset': {
                  borderColor: 'rgba(242, 242, 242, 0.3)',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#66bb6a',
                },
              },
              '& .MuiInputLabel-root': {
                color: '#737373',
                '&.Mui-focused': {
                  color: '#66bb6a',
                },
              },
              '& .MuiFormHelperText-root': {
                color: '#ff6b6b',
              }
            }}
          />

          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1
          }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  sx={{
                    color: 'rgba(242, 242, 242, 0.5)',
                    '&.Mui-checked': {
                      color: '#66bb6a',
                    },
                  }}
                />
              }
              label={
                <Typography variant="body2" sx={{ color: 'rgba(242, 242, 242, 0.7)' }}>
                  Remember me
                </Typography>
              }
            />
            <Link
              component={RouterLink}
              to="/forgot-password"
              sx={{
                color: '#66bb6a',
                textDecoration: 'none',
                fontSize: '0.875rem',
                transition: 'color 0.2s',
                '&:hover': {
                  color: '#43a047',
                },
              }}
            >
              Forgot password?
            </Link>
          </Box>

          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={isLoading}
            sx={{
              mt: 2,
              bgcolor: '#66bb6a',
              color: '#fff',
              textTransform: 'none',
              fontSize: '1rem',
              fontWeight: 500,
              padding: '0.8rem',
              '&:hover': {
                bgcolor: '#43a047',
              },
              '&:disabled': {
                bgcolor: 'rgba(102, 187, 106, 0.5)',
              }
            }}
          >
            {isLoading ? (
              <CircularProgress size={24} sx={{ color: '#fff' }} />
            ) : (
              'Sign in'
            )}
          </Button>

          <Box sx={{ position: 'relative', my: 2 }}>
            <Box sx={{ 
              position: 'absolute', 
              top: '50%', 
              width: '100%', 
              borderBottom: '1px solid rgba(242, 242, 242, 0.1)' 
            }} />
            <Typography
              variant="body2"
              component="span"
              sx={{
                color: 'rgba(242, 242, 242, 0.5)',
                bgcolor: 'rgba(13, 13, 13, 0.8)',
                px: 2,
                position: 'relative',
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            >
              or
            </Typography>
          </Box>

          <Button
            fullWidth
            variant="outlined"
            onClick={handleGoogleLogin}
            startIcon={<GoogleIcon />}
            sx={{
              color: '#F2F2F2',
              borderColor: 'rgba(242, 242, 242, 0.2)',
              textTransform: 'none',
              fontSize: '1rem',
              '&:hover': {
                borderColor: 'rgba(242, 242, 242, 0.3)',
                bgcolor: 'rgba(242, 242, 242, 0.05)',
              },
            }}
          >
            Continue with Google
          </Button>

          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(242, 242, 242, 0.5)',
              }}
            >
              Don't have an account?{' '}
              <Link
                component={RouterLink}
                to="/register"
                sx={{
                  color: '#66bb6a',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  '&:hover': {
                    color: '#43a047',
                  },
                }}
              >
                Sign up
              </Link>
            </Typography>
          </Box>
        </Box>
      </motion.div>
    </Container>
  );
};

export default Login; 