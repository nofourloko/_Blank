import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { motion } from 'framer-motion';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { format } from 'date-fns';

interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: Date;
  mood?: string;
}

const Journal = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [newEntry, setNewEntry] = useState<JournalEntry>({
    id: '',
    title: '',
    content: '',
    date: new Date()
  });

  const handleOpenDialog = (entry?: JournalEntry) => {
    if (entry) {
      setSelectedEntry(entry);
      setNewEntry(entry);
    } else {
      setSelectedEntry(null);
      setNewEntry({
        id: '',
        title: '',
        content: '',
        date: new Date()
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedEntry(null);
    setNewEntry({
      id: '',
      title: '',
      content: '',
      date: new Date()
    });
  };

  const handleSaveEntry = () => {
    if (newEntry.title.trim() === '') return;

    if (selectedEntry) {
      setEntries(entries.map(entry =>
        entry.id === selectedEntry.id ? { ...newEntry, id: entry.id } : entry
      ));
    } else {
      setEntries([
        ...entries,
        {
          ...newEntry,
          id: Date.now().toString()
        }
      ]);
    }
    handleCloseDialog();
  };

  const handleDeleteEntry = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  return (
    <Box
      sx={{
        height: '100vh',
        py: 4,
        px: { xs: 2, sm: 4 },
        mx: 'auto',
        maxWidth: 'xl'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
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
            Journal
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
            Capture your thoughts, reflections, and daily experiences
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            gap: 4,
            height: 'calc(100vh - 250px)'
          }}
        >
          {/* Entries List - Left Side */}
          <Paper
            sx={{
              flex: '0 0 300px',
              p: 2,
              borderRadius: 0,
              bgcolor: 'rgba(13, 13, 13, 0.8)',
              backdropFilter: 'blur(10px)',
              borderBottom: '2px solid rgba(242, 242, 242, 0.1)',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ color: '#F2F2F2' }}>
                Entries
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
                  px: 2,
                  borderRadius: 0,
                  '&:hover': {
                    bgcolor: '#43a047'
                  }
                }}
              >
                New Entry
              </Button>
            </Box>

            <List
              sx={{
                flex: 1,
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
              {entries.map((entry) => (
                <React.Fragment key={entry.id}>
                  <ListItem
                    sx={{
                      bgcolor: 'rgba(242, 242, 242, 0.05)',
                      mb: 1,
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
                          onClick={() => handleOpenDialog(entry)}
                          sx={{ color: '#F2F2F2', mr: 1 }}
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          edge="end"
                          aria-label="delete"
                          onClick={() => handleDeleteEntry(entry.id)}
                          sx={{ color: '#F2F2F2' }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    }
                  >
                    <ListItemText
                      primary={
                        <Typography sx={{ color: '#F2F2F2', fontWeight: 500 }}>
                          {entry.title}
                        </Typography>
                      }
                      secondary={
                        <Typography sx={{ color: '#BFBFBF', fontSize: '0.8rem' }}>
                          {format(entry.date, 'MMMM d, yyyy')}
                        </Typography>
                      }
                    />
                  </ListItem>
                  <Divider sx={{ borderColor: 'rgba(242, 242, 242, 0.1)' }} />
                </React.Fragment>
              ))}
              {entries.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 4, color: '#BFBFBF' }}>
                  <Typography variant="body1">
                    No journal entries yet
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1, color: '#9e9e9e' }}>
                    Click "New Entry" to start writing
                  </Typography>
                </Box>
              )}
            </List>
          </Paper>

          {/* Entry Content - Right Side */}
          <Paper
            sx={{
              flex: 1,
              p: 3,
              borderRadius: 0,
              bgcolor: 'rgba(13, 13, 13, 0.8)',
              backdropFilter: 'blur(10px)',
              borderBottom: '2px solid rgba(242, 242, 242, 0.1)',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {selectedEntry ? (
              <>
                <Typography variant="h5" sx={{ color: '#F2F2F2', mb: 2 }}>
                  {selectedEntry.title}
                </Typography>
                <Typography variant="body1" sx={{ color: '#BFBFBF', whiteSpace: 'pre-wrap' }}>
                  {selectedEntry.content}
                </Typography>
              </>
            ) : (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  color: '#BFBFBF'
                }}
              >
                <Typography variant="h6">
                  Select an entry or create a new one
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, color: '#9e9e9e' }}>
                  Your journal entries will appear here
                </Typography>
              </Box>
            )}
          </Paper>
        </Box>

        {/* Entry Dialog */}
        <Dialog
          open={openDialog}
          onClose={handleCloseDialog}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              bgcolor: 'rgba(13, 13, 13, 0.95)',
              backdropFilter: 'blur(10px)',
              borderRadius: 0
            }
          }}
        >
          <DialogTitle sx={{ color: '#F2F2F2' }}>
            {selectedEntry ? 'Edit Entry' : 'New Entry'}
          </DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              label="Title"
              value={newEntry.title}
              onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
              sx={{ mb: 2, mt: 2 }}
            />
            <TextField
              fullWidth
              label="Content"
              multiline
              rows={12}
              value={newEntry.content}
              onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
            />
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button
              onClick={handleCloseDialog}
              sx={{
                color: '#F2F2F2',
                '&:hover': { bgcolor: 'rgba(242, 242, 242, 0.08)' }
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveEntry}
              variant="contained"
              sx={{
                bgcolor: '#66bb6a',
                color: '#fff',
                '&:hover': { bgcolor: '#43a047' }
              }}
            >
              {selectedEntry ? 'Save Changes' : 'Create Entry'}
            </Button>
          </DialogActions>
        </Dialog>
      </motion.div>
    </Box>
  );
};

export default Journal; 