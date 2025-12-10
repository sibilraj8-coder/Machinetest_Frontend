import { useState } from 'react';
import {
  ListItem,
  ListItemText,
  IconButton,
  Box,
  Chip,
  Collapse,
  TextField,
  Button,
  Menu,
  MenuItem,
} from '@mui/material';
import { Typography } from '@mui/material';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import dayjs from 'dayjs';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');
  const [editStatus, setEditStatus] = useState(task.status);
  const [anchorEl, setAnchorEl] = useState(null);

  const statusColors = {
    pending: 'warning',
    in_progress: 'info',
    completed: 'success',
  };

  const statusLabels = {
    pending: 'Pending',
    in_progress: 'In Progress',
    completed: 'Completed',
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleComplete = () => {
    onUpdate(task.id, { status: 'completed' });
    handleMenuClose();
  };

  const handleStartProgress = () => {
    onUpdate(task.id, { status: 'in_progress' });
    handleMenuClose();
  };

  const handleSaveEdit = () => {
    onUpdate(task.id, {
      title: editTitle,
      description: editDescription,
      status: editStatus,
    });
    setEditing(false);
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditStatus(task.status);
    setEditing(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    return dayjs(dateString).format('MMM D, YYYY h:mm A');
  };

  return (
    <>
      <ListItem
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          mb: 1,
          backgroundColor: 'background.paper',
        }}
        secondaryAction={
          <Box>
            <IconButton onClick={handleMenuClick}>
              <MoreVertIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
              <MenuItem onClick={() => setEditing(true)}>
                <EditIcon fontSize="small" sx={{ mr: 1 }} /> Edit
              </MenuItem>
              {task.status !== 'completed' && (
                <MenuItem onClick={handleComplete}>
                  <CheckCircleIcon fontSize="small" sx={{ mr: 1 }} /> Mark Complete
                </MenuItem>
              )}
              {task.status === 'pending' && (
                <MenuItem onClick={handleStartProgress}>
                  <CheckCircleIcon fontSize="small" sx={{ mr: 1 }} /> Start Progress
                </MenuItem>
              )}
              <MenuItem onClick={() => onDelete(task.id)} sx={{ color: 'error.main' }}>
                <DeleteIcon fontSize="small" sx={{ mr: 1 }} /> Delete
              </MenuItem>
            </Menu>
          </Box>
        }
      >
        <ListItemText
          primary={
            editing ? (
              <TextField
                fullWidth
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                size="small"
                sx={{ mb: 1 }}
              />
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="subtitle1">{task.title}</Typography>
                <Chip
                  label={statusLabels[task.status]}
                  size="small"
                  color={statusColors[task.status]}
                />
              </Box>
            )
          }
          secondary={
            <Box>
              {editing ? (
                <>
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    size="small"
                    sx={{ mb: 1 }}
                    placeholder="Description"
                  />
                  <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                    <Button size="small" variant="contained" onClick={handleSaveEdit}>
                      Save
                    </Button>
                    <Button size="small" onClick={handleCancelEdit}>
                      Cancel
                    </Button>
                  </Box>
                </>
              ) : (
                <>
                  <Typography variant="body2" color="text.secondary">
                    {task.description || 'No description'}
                  </Typography>
                  <Typography variant="caption" display="block" color="text.secondary">
                    Created: {formatDate(task.created_at)}
                    {task.due_date && ` • Due: ${formatDate(task.due_date)}`}
                  </Typography>
                </>
              )}
            </Box>
          }
        />
      </ListItem>
    </>
  );
};

export default TaskItem;