import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  CircularProgress,
  LinearProgress
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { motion } from 'framer-motion';
import { format, isSameDay } from 'date-fns';

type CalendarValue = Date | Date[] | null;

interface PlanningItem {
  id: string;
  title: string;
  description: string;
  dueDate: Date | null;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
}

const Planning = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [planningItems, setPlanningItems] = useState<PlanningItem[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<PlanningItem | null>(null);
  const [newItem, setNewItem] = useState<PlanningItem>({
    id: '',
    title: '',
    description: '',
    dueDate: null,
    priority: 'medium',
    status: 'pending'
  });

  const handleOpenDialog = (item?: PlanningItem) => {
    if (item) {
      setEditingItem(item);
      setNewItem(item);
    } else {
      setEditingItem(null);
      setNewItem({
        id: '',
        title: '',
        description: '',
        dueDate: selectedDate,
        priority: 'medium',
        status: 'pending'
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingItem(null);
    setNewItem({
      id: '',
      title: '',
      description: '',
      dueDate: null,
      priority: 'medium',
      status: 'pending'
    });
  };

  const handleSaveItem = () => {
    if (newItem.title.trim() === '') return;

    if (editingItem) {
      setPlanningItems(planningItems.map(item => 
        item.id === editingItem.id ? { ...newItem, id: item.id } : item
      ));
    } else {
      setPlanningItems([
        ...planningItems,
        {
          ...newItem,
          id: Date.now().toString()
        }
      ]);
    }
    handleCloseDialog();
  };

  const handleDeleteItem = (id: string) => {
    setPlanningItems(planningItems.filter(item => item.id !== id));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#ef5350';
      case 'medium':
        return '#ffa726';
      case 'low':
        return '#66bb6a';
      default:
        return '#ffa726';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#66bb6a';
      case 'in-progress':
        return '#42a5f5';
      default:
        return '#bdbdbd';
    }
  };

  const selectedDateItems = planningItems.filter(
    item => item.dueDate && isSameDay(item.dueDate, selectedDate)
  );

  const completedTasks = selectedDateItems.filter(item => item.status === 'completed').length;
  const totalTasks = selectedDateItems.length;
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const tileContent = ({ date }: { date: Date }) => {
    const itemsForDate = planningItems.filter(
      item => item.dueDate && isSameDay(item.dueDate, date)
    );
    
    if (itemsForDate.length > 0) {
      return (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          height: '100%',
          position: 'relative' 
        }}>
          <div style={{
            position: 'absolute',
            bottom: 2,
            right: 2,
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#66bb6a'
          }} />
        </div>
      );
    }
    return null;
  };

  const handleDateChange = (value: any) => {
    if (value instanceof Date) {
      setSelectedDate(value);
    }
  };

  return (
    <Box 
      sx={{
        height: '100vh',
        py: 4,
        px: 0,
        overflow: 'hidden',
        mx: 'auto'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            sx={{
              color: '#F2F2F2',
              fontWeight: 300,
              textAlign: 'center',
              mb: 1
            }}
          >
            Planning Dashboard
          </Typography>
        </Box>

        <Box 
          sx={{ 
            display: 'flex',
            gap: 4,
            height: 'calc(100% - 140px)',
            minHeight: 0
          }}
        >
          {/* Day Planner - Full Width */}
          <Box 
            sx={{ 
              flex: 1,
              height: '100%',
              width: '70vw',
              overflowX: 'hidden'
            }}
          >
            <Paper
              sx={{
                p: 4,
                borderRadius: 0,
                bgcolor: 'rgba(13, 13, 13, 0.8)',
                backdropFilter: 'blur(10px)',
                borderBottom: '2px solid rgba(242, 242, 242, 0.1)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ color: '#F2F2F2' }}>
                  {format(selectedDate, 'MMMM d, yyyy')}
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => handleOpenDialog()}
                  sx={{
                    bgcolor: '#66bb6a',
                    color: '#fff',
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    px: 2.5,
                    py: 1,
                    borderRadius: 0,
                    transition: 'all 0.2s ease-in-out',
                    boxShadow: '0 2px 10px rgba(102, 187, 106, 0.4)',
                    '&:hover': {
                      bgcolor: '#43a047',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 15px rgba(102, 187, 106, 0.6)'
                    }
                  }}
                >
                  Add Task
                </Button>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Typography sx={{ color: '#F2F2F2', mr: 2 }}>
                    Daily Progress
                  </Typography>
                  <Typography sx={{ color: '#BFBFBF', fontSize: '0.9rem' }}>
                    {completedTasks} of {totalTasks} tasks completed
                  </Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={completionRate}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#66bb6a'
                    }
                  }}
                />
              </Box>

              <List 
                sx={{ 
                  flexGrow: 1,
                  overflow: 'auto',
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
                {selectedDateItems.length > 0 ? (
                  selectedDateItems.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ListItem
                        sx={{
                          bgcolor: 'rgba(242, 242, 242, 0.05)',
                          mb: 1,
                          borderRadius: 1,
                          transition: 'all 0.2s ease-in-out',
                          '&:hover': {
                            bgcolor: 'rgba(242, 242, 242, 0.08)',
                            transform: 'translateX(4px)'
                          }
                        }}
                        secondaryAction={
                          <Box>
                            <IconButton
                              edge="end"
                              aria-label="edit"
                              onClick={() => handleOpenDialog(item)}
                              sx={{ mr: 1, color: '#F2F2F2' }}
                            >
                              <EditIcon />
                            </IconButton>
                            <IconButton
                              edge="end"
                              aria-label="delete"
                              onClick={() => handleDeleteItem(item.id)}
                              sx={{ color: '#F2F2F2' }}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        }
                      >
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                              <Typography sx={{ color: '#F2F2F2', fontSize: '1.1rem' }}>
                                {item.title}
                              </Typography>
                              <Chip
                                label={item.priority}
                                size="small"
                                sx={{
                                  bgcolor: getPriorityColor(item.priority),
                                  color: '#F2F2F2',
                                  fontSize: '0.75rem'
                                }}
                              />
                              <Chip
                                label={item.status}
                                size="small"
                                sx={{
                                  bgcolor: getStatusColor(item.status),
                                  color: '#F2F2F2',
                                  fontSize: '0.75rem'
                                }}
                              />
                            </Box>
                          }
                          secondary={
                            <Typography sx={{ color: '#BFBFBF' }}>
                              {item.description}
                            </Typography>
                          }
                        />
                      </ListItem>
                    </motion.div>
                  ))
                ) : (
                  <Box 
                    sx={{ 
                      textAlign: 'center', 
                      py: 4,
                      color: '#BFBFBF'
                    }}
                  >
                    <Typography variant="body1">
                      No tasks planned for this day
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1, color: '#9e9e9e' }}>
                      Click the "Add Task" button to create a new task
                    </Typography>
                  </Box>
                )}
              </List>
            </Paper>
          </Box>
        </Box>
      </motion.div>
    </Box>
  );
};

export default Planning; 