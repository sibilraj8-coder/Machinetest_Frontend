import { useState } from 'react';
import {
  List,
  Paper,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Chip,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import TaskItem from './TaskItem';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';

const TaskList = ({ tasks, loading, onUpdate, onDelete }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [anchorEl, setAnchorEl] = useState(null);
  const [sortAnchorEl, setSortAnchorEl] = useState(null);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={3}>
        <CircularProgress />
      </Box>
    );
  }

  if (tasks.length === 0) {
    return (
      <Alert severity="info" sx={{ mt: 2 }}>
        No tasks found. Create your first task!
      </Alert>
    );
  }

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'completed') return task.status === 'completed';
    if (filter === 'pending') return task.status === 'pending';
    if (filter === 'in_progress') return task.status === 'in_progress';
    return true;
  });

  // Sort tasks
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.created_at) - new Date(a.created_at);
    }
    if (sortBy === 'oldest') {
      return new Date(a.created_at) - new Date(b.created_at);
    }
    if (sortBy === 'due_date') {
      if (!a.due_date) return 1;
      if (!b.due_date) return -1;
      return new Date(a.due_date) - new Date(b.due_date);
    }
    return 0;
  });

  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleFilterClose = (value) => {
    if (value) setFilter(value);
    setAnchorEl(null);
  };

  const handleSortClick = (event) => {
    setSortAnchorEl(event.currentTarget);
  };

  const handleSortClose = (value) => {
    if (value) setSortBy(value);
    setSortAnchorEl(null);
  };

  return (
    <Paper elevation={2} sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">
          Tasks ({sortedTasks.length})
          <Chip
            label={filter === 'all' ? 'All' : filter}
            size="small"
            sx={{ ml: 2 }}
            color="primary"
          />
        </Typography>
        <Box>
          <IconButton onClick={handleSortClick} title="Sort">
            <SortIcon />
          </IconButton>
          <Menu anchorEl={sortAnchorEl} open={Boolean(sortAnchorEl)} onClose={() => handleSortClose()}>
            <MenuItem onClick={() => handleSortClose('newest')}>Newest First</MenuItem>
            <MenuItem onClick={() => handleSortClose('oldest')}>Oldest First</MenuItem>
            <MenuItem onClick={() => handleSortClose('due_date')}>Due Date</MenuItem>
          </Menu>

          <IconButton onClick={handleFilterClick} title="Filter">
            <FilterListIcon />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => handleFilterClose()}>
            <MenuItem onClick={() => handleFilterClose('all')}>All Tasks</MenuItem>
            <MenuItem onClick={() => handleFilterClose('pending')}>Pending</MenuItem>
            <MenuItem onClick={() => handleFilterClose('in_progress')}>In Progress</MenuItem>
            <MenuItem onClick={() => handleFilterClose('completed')}>Completed</MenuItem>
          </Menu>
        </Box>
      </Box>

      <List>
        {sortedTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </List>
    </Paper>
  );
};

export default TaskList;