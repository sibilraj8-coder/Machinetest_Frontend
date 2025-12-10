import { useState, useEffect } from 'react';
import { Container, Grid, Typography, Box, Button, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import TaskList from '../components/Tasks/TaskList';
import TaskForm from '../components/Tasks/TaskForm';
import TaskStats from '../components/Tasks/TaskStats';
import Loading from '../components/Common/Loading';
import Error from '../components/Common/Error';
import { taskService } from '../services/tasks';
import { toast } from 'react-hot-toast';
import AddIcon from '@mui/icons-material/Add';
import LogoutIcon from '@mui/icons-material/Logout';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [stats, setStats] = useState(null);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (error) {
      setError('Failed to load tasks. Please try again.');
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await taskService.getStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await taskService.createTask(taskData);
      setTasks([newTask, ...tasks]);
      setShowForm(false);
      toast.success('Task created successfully');
      fetchStats();
    } catch (error) {
      toast.error('Failed to create task');
    }
  };

  const handleUpdateTask = async (id, updates) => {
    try {
      const updatedTask = await taskService.updateTask(id, updates);
      setTasks(tasks.map(task => task.id === id ? updatedTask : task));
      toast.success('Task updated successfully');
      fetchStats();
    } catch (error) {
      toast.error('Failed to update task');
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(id);
        setTasks(tasks.filter(task => task.id !== id));
        toast.success('Task deleted successfully');
        fetchStats();
      } catch (error) {
        toast.error('Failed to delete task');
      }
    }
  };

  const handleMarkCompleted = async (id) => {
    try {
      await taskService.markAsCompleted(id);
      const updatedTasks = tasks.map(task => 
        task.id === id ? { ...task, status: 'completed' } : task
      );
      setTasks(updatedTasks);
      toast.success('Task marked as completed');
      fetchStats();
    } catch (error) {
      toast.error('Failed to mark task as completed');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.success('Logged out successfully');
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Welcome, {user?.username || 'User'}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your tasks and stay productive
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : 'Add Task'}
          </Button>
          <Button
            variant="outlined"
            color="error"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Box>

      {/* Stats Section */}
      {stats && <TaskStats stats={stats} />}

      {/* Task Form */}
      {showForm && (
        <Box sx={{ mb: 4 }}>
          <TaskForm 
            onSubmit={handleCreateTask} 
            onCancel={() => setShowForm(false)} 
          />
        </Box>
      )}

      {/* Tasks List */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          {error ? (
            <Error message={error} onRetry={fetchTasks} />
          ) : loading ? (
            <Loading message="Loading tasks..." />
          ) : tasks.length === 0 ? (
            <Alert severity="info">
              No tasks found. Click "Add Task" to create your first task!
            </Alert>
          ) : (
            <TaskList
              tasks={tasks}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
              onMarkCompleted={handleMarkCompleted}
            />
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;