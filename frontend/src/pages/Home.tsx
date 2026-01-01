import React, { useEffect, useRef } from 'react';
import {
  Box,
  Button,
  Container,
  Typography,
  Paper,
  Avatar,
  Rating,
  Stack,
  Chip,
  useTheme
} from '@mui/material';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import SecurityIcon from '@mui/icons-material/Security';
import { useNavigate } from 'react-router-dom';

const features = [
  {
    icon: <CheckCircleIcon sx={{ fontSize: 40 }} />,
    title: 'Smart Daily Planner',
    description: 'Organize your day with an intelligent, adaptive planning system'
  },
  {
    icon: <TrackChangesIcon  sx={{ fontSize: 40 }} />,
    title: 'Goal Tracking',
    description: 'Set, track, and achieve your goals with visual progress tracking'
  },
  {
    icon: <AccessTimeIcon sx={{ fontSize: 40 }} />,
    title: 'Time Blocking',
    description: 'Optimize your schedule with efficient time blocking and reminders'
  }
];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'Tech Corp',
      content: 'This tool has completely transformed how I manage my daily tasks. The interface is intuitive and the features are exactly what I needed.',
      avatar: 'SJ'
    },
    {
      name: 'Michael Chen',
      role: 'Entrepreneur',
      company: 'StartUp Inc',
      content: 'Finally, a planning tool that actually helps me stay focused and productive. The daily overview is a game-changer.',
      avatar: 'MC'
    }
  ];

const Home = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  
  // Refs for scroll sections
  const heroRef = useRef(null);
  const problemRef = useRef(null);
  const featuresRef = useRef(null);
  const testimonialsRef = useRef(null);
  const trustRef = useRef(null);
  const ctaRef = useRef(null);

  // Scroll progress for parallax effects
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Parallax transformations
  const heroY = useTransform(smoothProgress, [0, 0.2], [0, -50]);
  const problemY = useTransform(smoothProgress, [0.1, 0.3], [50, -50]);
  const featuresY = useTransform(smoothProgress, [0.2, 0.4], [50, -50]);
  const testimonialsY = useTransform(smoothProgress, [0.5, 0.7], [50, -50]);
  const trustY = useTransform(smoothProgress, [0.7, 0.9], [50, -50]);
  const ctaY = useTransform(smoothProgress, [0.8, 1], [50, 0]);

  // Opacity transformations
  const heroOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0.5]);
  const problemOpacity = useTransform(smoothProgress, [0.1, 0.3], [0.5, 1]);
  const featuresOpacity = useTransform(smoothProgress, [0.2, 0.4], [0.5, 1]);
  const testimonialsOpacity = useTransform(smoothProgress, [0.5, 0.7], [0.5, 1]);
  const trustOpacity = useTransform(smoothProgress, [0.7, 0.9], [0.5, 1]);
  const ctaOpacity = useTransform(smoothProgress, [0.8, 1], [0.5, 1]);

  const heroVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const problemVariants = {
    hidden: {
      opacity: 0,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99],
        staggerChildren: 0.2,
        delayChildren: 0.8 // Delay to start after hero section
      }
    }
  };

  const problemItemVariants = {
    hidden: {
      opacity: 0,
      x: -20
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  return (
    <Box sx={{ color: 'text.primary', minHeight: '100vh', overflow: 'hidden' }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <motion.div
          ref={heroRef}
          initial="hidden"
          animate="visible"
          variants={heroVariants}
          style={{ 
            y: heroY,
            opacity: heroOpacity,
          }}
        >
          <Box sx={{ pt: 12, pb: 8, textAlign: 'center' }}>
            <motion.div variants={itemVariants}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontWeight: 400,
                  mb: 2,
                  background: 'linear-gradient(45deg, #a5d6a7 30%, #66bb6a 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Your Daily Focus Tool for Stress-Free Productivity
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '1.25rem', md: '1.5rem' },
                  fontWeight: 300,
                  mb: 4,
                  color: 'text.secondary'
                }}
              >
                Plan, track, and win your day — all in one dashboard.
              </Typography>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/planning')}
                sx={{
                  px: 6,
                  py: 2,
                  fontSize: '1.25rem',
                  borderRadius: 2,
                  background: 'linear-gradient(45deg, #66bb6a 30%, #43a047 90%)',
                  boxShadow: '0 3px 5px 2px rgba(102, 187, 106, .3)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #43a047 30%, #2e7d32 90%)'
                  }
                }}
              >
                Try It in 30 Seconds
              </Button>
            </motion.div>
          </Box>
        </motion.div>

        {/* Problem-Solution Section */}
        <motion.div
          ref={problemRef}
          initial="hidden"
          animate="visible"
          variants={problemVariants}
          style={{ 
            y: problemY,
            opacity: problemOpacity,
          }}
        >
          <Box sx={{ py: 8 }}>
            <motion.div variants={problemItemVariants}>
              <Typography
                variant="h3"
                sx={{
                  textAlign: 'center',
                  mb: 2,
                  fontSize: { xs: '1.75rem', md: '2.25rem' }
                }}
              >
                Tired of juggling tasks, notes, and calendars across 5 apps?
              </Typography>
            </motion.div>
            
            <motion.div 
              variants={problemItemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Typography
                variant="h4"
                sx={{
                  textAlign: 'center',
                  color: 'text.secondary',
                  mb: 6,
                  fontSize: { xs: '1.25rem', md: '1.5rem' }
                }}
              >
                Meet your all-in-one productivity dashboard that brings clarity to your day.
              </Typography>
            </motion.div>
          </Box>
        </motion.div>

        {/* Features Section */}
        <motion.div
          ref={featuresRef}
          style={{ 
            y: featuresY,
            opacity: featuresOpacity,
          }}
        >
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, mb: 8 }}>
            {features.map((feature, index) => (
              <Box 
                key={index}
                sx={{ 
                  flex: { xs: '1 1 100%', md: '1 1 calc(33.333% - 32px)' },
                  minWidth: 0 
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  style={{ width: '100%', height: '100%' }}
                >
                  <Paper
                    sx={{
                      p: 4,
                      height: '100%',
                      bgcolor: 'rgba(13, 13, 13, 0.8)',
                      backdropFilter: 'blur(10px)',
                      borderBottom: '2px solid rgba(102, 187, 106, 0.3)',
                      transition: 'transform 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)'
                      }
                    }}
                  >
                    <Box sx={{ color: '#66bb6a', mb: 2 }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" sx={{ mb: 2 }}>
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary">
                      {feature.description}
                    </Typography>
                  </Paper>
                </motion.div>
              </Box>
            ))}
          </Box>
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          ref={testimonialsRef}
          style={{ 
            y: testimonialsY,
            opacity: testimonialsOpacity,
          }}
        >
          <Box sx={{ py: 8 }}>
            <Typography
              variant="h3"
              sx={{
                textAlign: 'center',
                mb: 6,
                fontSize: { xs: '1.75rem', md: '2.25rem' }
              }}
            >
              Loved by Productive People
            </Typography>
            <Box 
              sx={{ 
                display: 'flex',
                flexWrap: 'wrap',
                gap: 4
              }}
            >
              {testimonials.map((testimonial, index) => (
                <Box 
                  key={index}
                  sx={{
                    flex: { xs: '1 1 100%', md: '1 1 calc(50% - 16px)' },
                    minWidth: 0
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.3 }}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <Paper
                      sx={{
                        p: 4,
                        height: '100%',
                        bgcolor: 'rgba(13, 13, 13, 0.8)',
                        backdropFilter: 'blur(10px)',
                        borderBottom: '2px solid rgba(102, 187, 106, 0.3)'
                      }}
                    >
                      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                        <Avatar sx={{ bgcolor: '#66bb6a' }}>
                          {testimonial.avatar}
                        </Avatar>
                        <Box>
                          <Typography variant="h6">
                            {testimonial.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {testimonial.role} at {testimonial.company}
                          </Typography>
                        </Box>
                      </Stack>
                      <Typography sx={{ mb: 2 }}>
                        "{testimonial.content}"
                      </Typography>
                      <Rating value={5} readOnly sx={{ color: '#66bb6a' }} />
                    </Paper>
                  </motion.div>
                </Box>
              ))}
            </Box>
          </Box>
        </motion.div>

        {/* Trust Section */}
        <motion.div
          ref={trustRef}
          style={{ 
            y: trustY,
            opacity: trustOpacity,
          }}
        >
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <Stack
              direction="row"
              spacing={2}
              justifyContent="center"
              alignItems="center"
              sx={{ mb: 4 }}
            >
              <SecurityIcon sx={{ color: '#66bb6a' }} />
              <Typography variant="h6">
                End-to-end encryption
              </Typography>
            </Stack>
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              flexWrap="wrap"
              sx={{ mb: 6 }}
            >
              <Chip label="No credit card required" />
              <Chip label="14-day free trial" />
              <Chip label="Cancel anytime" />
            </Stack>
          </Box>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          ref={ctaRef}
          style={{ 
            y: ctaY,
            opacity: ctaOpacity,
          }}
        >
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <Typography
              variant="h3"
              sx={{
                mb: 3,
                fontSize: { xs: '1.75rem', md: '2.25rem' }
              }}
            >
              Ready to take back control of your day?
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/planning')}
              sx={{
                px: 6,
                py: 2,
                fontSize: '1.25rem',
                borderRadius: 2,
                background: 'linear-gradient(45deg, #66bb6a 30%, #43a047 90%)',
                boxShadow: '0 3px 5px 2px rgba(102, 187, 106, .3)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #43a047 30%, #2e7d32 90%)'
                }
              }}
            >
              Get Started Free
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Home;

// Add this to your global CSS or create a new style tag in index.html
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes patternFloat {
    0% {
      transform: translate(0, 0) scale(1);
    }
    25% {
      transform: translate(-1%, 1%) scale(1.05);
    }
    50% {
      transform: translate(1%, -1%) scale(1.1);
    }
    75% {
      transform: translate(1%, 1%) scale(1.05);
    }
    100% {
      transform: translate(0, 0) scale(1);
    }
  }

  @keyframes pulseGradient {
    0% {
      opacity: 0.3;
    }
    50% {
      opacity: 0.4;
    }
    100% {
      opacity: 0.3;
    }
  }

  body {
    margin: 0;
    padding: 0;
    overflow: hidden;
  }
`;
document.head.appendChild(styleSheet); 