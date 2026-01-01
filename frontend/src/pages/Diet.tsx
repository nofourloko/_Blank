import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Button,
  Chip,
  Stack,
  IconButton,
} from '@mui/material';
import { motion } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

interface UserProfile {
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // in cm
  weight: number; // in kg
  goal: 'lose' | 'maintain' | 'gain';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  dietaryPreferences: string[];
  allergies: string[];
  // Body measurements in inches
  neckCircumference?: number;
  waistCircumference?: number;
  hipCircumference?: number;
}

const Diet = () => {
  const [profile, setProfile] = useState<UserProfile>({
    age: 25,
    gender: 'male',
    height: 170,
    weight: 70,
    goal: 'maintain',
    activityLevel: 'moderate',
    dietaryPreferences: [],
    allergies: [],
  });

  const [newPreference, setNewPreference] = useState('');
  const [newAllergy, setNewAllergy] = useState('');

  const handleProfileChange = (field: keyof UserProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const addDietaryPreference = () => {
    if (newPreference.trim()) {
      setProfile(prev => ({
        ...prev,
        dietaryPreferences: [...prev.dietaryPreferences, newPreference.trim()]
      }));
      setNewPreference('');
    }
  };

  const removeDietaryPreference = (index: number) => {
    setProfile(prev => ({
      ...prev,
      dietaryPreferences: prev.dietaryPreferences.filter((_, i) => i !== index)
    }));
  };

  const addAllergy = () => {
    if (newAllergy.trim()) {
      setProfile(prev => ({
        ...prev,
        allergies: [...prev.allergies, newAllergy.trim()]
      }));
      setNewAllergy('');
    }
  };

  const removeAllergy = (index: number) => {
    setProfile(prev => ({
      ...prev,
      allergies: prev.allergies.filter((_, i) => i !== index)
    }));
  };

  const calculateTDEE = () => {
    // Basic BMR calculation using Mifflin-St Jeor Equation
    let bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age;
    bmr = profile.gender === 'male' ? bmr + 5 : bmr - 161;

    // Activity multiplier
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };

    const tdee = Math.round(bmr * activityMultipliers[profile.activityLevel]);

    // Adjust based on goal
    const goalAdjustments = {
      lose: -500, // Create a 500 calorie deficit
      maintain: 0,
      gain: 500 // Create a 500 calorie surplus
    };

    return tdee + goalAdjustments[profile.goal];
  };

  const calculateBodyFat = () => {
    if (!profile.neckCircumference || !profile.waistCircumference || !profile.height) {
      return null;
    }

    const heightInInches = profile.height / 2.54; // Convert cm to inches

    if (profile.gender === 'male') {
      const bodyFat = 86.010 * Math.log10(profile.waistCircumference - profile.neckCircumference) - 
                     70.041 * Math.log10(heightInInches) + 36.76;
      return Math.round(bodyFat * 10) / 10; // Round to 1 decimal place
    } else if (profile.gender === 'female' && profile.hipCircumference) {
      const bodyFat = 163.205 * Math.log10(profile.waistCircumference + profile.hipCircumference - profile.neckCircumference) - 
                     97.684 * Math.log10(heightInInches) - 78.387;
      return Math.round(bodyFat * 10) / 10; // Round to 1 decimal place
    }

    return null;
  };

  const getBodyFatCategory = (bodyFat: number | null) => {
    if (bodyFat === null) return '';

    if (profile.gender === 'male') {
      if (bodyFat < 2) return 'Not Healthy (Too Low)';
      if (bodyFat <= 5) return 'Essential Fat';
      if (bodyFat <= 13) return 'Athletic';
      if (bodyFat <= 17) return 'Fitness';
      if (bodyFat <= 24) return 'Average';
      return 'Above Average';
    } else {
      if (bodyFat < 10) return 'Not Healthy (Too Low)';
      if (bodyFat <= 13) return 'Essential Fat';
      if (bodyFat <= 20) return 'Athletic';
      if (bodyFat <= 24) return 'Fitness';
      if (bodyFat <= 31) return 'Average';
      return 'Above Average';
    }
  };

  return (
    <Container 
      maxWidth="md" 
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 100px)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ width: '100%' }}
      >
        <Box 
          sx={{ 
            mb: 4,
            maxWidth: '800px',
            mx: 'auto'
          }}
        >
          <Typography
            variant="h3"
            sx={{
              color: '#F2F2F2',
              fontWeight: 300,
              textAlign: 'center',
              mb: 1
            }}
          >
            Nutrition Dashboard
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: '#BFBFBF',
              textAlign: 'center',
              mb: 4
            }}
          >
            Personalize your nutrition plan and track your progress
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: '800px', mx: 'auto' }}>
          {/* Profile Section */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 0,
              bgcolor: 'rgba(13, 13, 13, 0.8)',
              backdropFilter: 'blur(10px)',
              borderBottom: '2px solid rgba(102, 187, 106, 0.3)',
            }}
          >
            <Typography variant="h6" sx={{ color: '#F2F2F2', mb: 3 }}>
              Basic Information
            </Typography>
            
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
                <TextField
                  fullWidth
                  label="Age"
                  type="number"
                  value={profile.age}
                  onChange={(e) => handleProfileChange('age', Number(e.target.value))}
                />
              </Box>
              <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
                <FormControl fullWidth>
                  <InputLabel>Gender</InputLabel>
                  <Select
                    value={profile.gender}
                    label="Gender"
                    onChange={(e) => handleProfileChange('gender', e.target.value)}
                  >
                    <MenuItem value="male">Male</MenuItem>
                    <MenuItem value="female">Female</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
                <TextField
                  fullWidth
                  label="Height (cm)"
                  type="number"
                  value={profile.height}
                  onChange={(e) => handleProfileChange('height', Number(e.target.value))}
                />
              </Box>
              <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
                <TextField
                  fullWidth
                  label="Weight (kg)"
                  type="number"
                  value={profile.weight}
                  onChange={(e) => handleProfileChange('weight', Number(e.target.value))}
                />
              </Box>
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="h6" sx={{ color: '#F2F2F2', mb: 2 }}>
                Goals & Activity Level
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
                  <FormControl fullWidth>
                    <InputLabel>Goal</InputLabel>
                    <Select
                      value={profile.goal}
                      label="Goal"
                      onChange={(e) => handleProfileChange('goal', e.target.value)}
                    >
                      <MenuItem value="lose">Lose Weight</MenuItem>
                      <MenuItem value="maintain">Maintain Weight</MenuItem>
                      <MenuItem value="gain">Gain Weight</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
                <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
                  <FormControl fullWidth>
                    <InputLabel>Activity Level</InputLabel>
                    <Select
                      value={profile.activityLevel}
                      label="Activity Level"
                      onChange={(e) => handleProfileChange('activityLevel', e.target.value)}
                    >
                      <MenuItem value="sedentary">Sedentary (Office Job)</MenuItem>
                      <MenuItem value="light">Light Exercise (1-2 days/week)</MenuItem>
                      <MenuItem value="moderate">Moderate Exercise (3-5 days/week)</MenuItem>
                      <MenuItem value="active">Active (6-7 days/week)</MenuItem>
                      <MenuItem value="very_active">Very Active (Athletic/Physical Job)</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Box>
            </Box>
          </Paper>

          {/* Preferences and Restrictions */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 0,
              bgcolor: 'rgba(13, 13, 13, 0.8)',
              backdropFilter: 'blur(10px)',
              borderBottom: '2px solid rgba(102, 187, 106, 0.3)',
            }}
          >
            <Typography variant="h6" sx={{ color: '#F2F2F2', mb: 2 }}>
              Dietary Preferences
            </Typography>
            <Box sx={{ mb: 2, display: 'flex', gap: 1 }}>
              <TextField
                fullWidth
                label="Add Dietary Preference"
                value={newPreference}
                onChange={(e) => setNewPreference(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addDietaryPreference()}
              />
              <Button
                variant="contained"
                onClick={addDietaryPreference}
                sx={{
                  bgcolor: '#66bb6a',
                  '&:hover': { bgcolor: '#43a047' }
                }}
              >
                <AddIcon />
              </Button>
            </Box>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {profile.dietaryPreferences.map((pref, index) => (
                <Chip
                  key={index}
                  label={pref}
                  onDelete={() => removeDietaryPreference(index)}
                  sx={{
                    bgcolor: 'rgba(102, 187, 106, 0.2)',
                    color: '#F2F2F2',
                    m: 0.5
                  }}
                />
              ))}
            </Stack>
          </Paper>

          {/* Body Fat Calculator */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 0,
              bgcolor: 'rgba(13, 13, 13, 0.8)',
              backdropFilter: 'blur(10px)',
              borderBottom: '2px solid rgba(102, 187, 106, 0.3)',
            }}
          >
            <Typography variant="h6" sx={{ color: '#F2F2F2', mb: 3 }}>
              Military Body Fat Calculator
            </Typography>
            
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Box sx={{ flex: profile.gender === 'female' ? '1 1 200px' : '1 1 300px', minWidth: 0 }}>
                <TextField
                  fullWidth
                  label="Neck Circumference (inches)"
                  type="number"
                  value={profile.neckCircumference || ''}
                  onChange={(e) => handleProfileChange('neckCircumference', Number(e.target.value))}
                />
              </Box>
              <Box sx={{ flex: profile.gender === 'female' ? '1 1 200px' : '1 1 300px', minWidth: 0 }}>
                <TextField
                  fullWidth
                  label="Waist Circumference (inches)"
                  type="number"
                  value={profile.waistCircumference || ''}
                  onChange={(e) => handleProfileChange('waistCircumference', Number(e.target.value))}
                />
              </Box>
              {profile.gender === 'female' && (
                <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
                  <TextField
                    fullWidth
                    label="Hip Circumference (inches)"
                    type="number"
                    value={profile.hipCircumference || ''}
                    onChange={(e) => handleProfileChange('hipCircumference', Number(e.target.value))}
                  />
                </Box>
              )}
            </Box>

            <Box sx={{ mt: 3, textAlign: 'center' }}>
              {calculateBodyFat() !== null ? (
                <>
                  <Typography variant="h4" sx={{ color: '#66bb6a', fontWeight: 300, mb: 1 }}>
                    {calculateBodyFat()}% Body Fat
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#F2F2F2' }}>
                    Category: {getBodyFatCategory(calculateBodyFat())}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#BFBFBF', mt: 2 }}>
                    Based on U.S. Military Body Fat Calculation Method
                  </Typography>
                </>
              ) : (
                <Typography variant="body1" sx={{ color: '#BFBFBF' }}>
                  Enter your measurements to calculate body fat percentage
                </Typography>
              )}
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="body2" sx={{ color: '#BFBFBF', mb: 1 }}>
                📏 Measurement Guide:
              </Typography>
              <Typography variant="body2" sx={{ color: '#BFBFBF', ml: 2 }}>
                • Neck: Measure around the neck at the larynx (Adam's apple)
              </Typography>
              <Typography variant="body2" sx={{ color: '#BFBFBF', ml: 2 }}>
                • Waist: {profile.gender === 'male' ? 
                  'Measure at the navel level' : 
                  'Measure at the narrowest point'}
              </Typography>
              {profile.gender === 'female' && (
                <Typography variant="body2" sx={{ color: '#BFBFBF', ml: 2 }}>
                  • Hips: Measure at the widest part of the buttocks
                </Typography>
              )}
            </Box>
          </Paper>

          {/* Daily Calorie Target */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 0,
              bgcolor: 'rgba(13, 13, 13, 0.8)',
              backdropFilter: 'blur(10px)',
              borderBottom: '2px solid rgba(102, 187, 106, 0.3)',
              width: '100%',
              textAlign: 'center'
              
            }}
          >
            <Typography variant="h6" sx={{ color: '#F2F2F2', mb: 3 , textAlign: 'start'}}>
              Daily Calorie Target
            </Typography>
            <Typography variant="h2" sx={{ color: '#66bb6a', fontWeight: 300, mb: 2 }}>
              {calculateTDEE()} kcal
            </Typography>
            <Typography variant="body1" sx={{ color: '#BFBFBF', mt: 1 }}>
              Based on your profile and activity level
            </Typography>
          </Paper>
          <Paper
            sx={{
              p: 3,
              borderRadius: 0,
              bgcolor: 'rgba(13, 13, 13, 0.8)',
              backdropFilter: 'blur(10px)',
              borderBottom: '2px solid rgba(102, 187, 106, 0.3)',
              width: '100%',
              textAlign: 'center'
              
            }}
            >
            <Button size='large' variant="contained" sx={{ bgcolor: '#66bb6a', '&:hover': { bgcolor: '#43a047' } }}>
              Start your diet
            </Button>
          </Paper>
        </Box>
      </motion.div>
    </Container>
  );
};

export default Diet; 