import { Link as RouterLink } from 'react-router-dom';
import { Container, Typography, Button, Box, Grid, Paper } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import ChecklistIcon from '@mui/icons-material/Checklist';
import LoginIcon from '@mui/icons-material/Login';
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Container maxWidth="lg">
      <Box sx={{ textAlign: 'center', mt: 8, mb: 12 }}>
        <ChecklistIcon sx={{ fontSize: 80, color: 'primary.main', mb: 3 }} />
        <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
          To-Do List Manager
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
          Organize your tasks, boost your productivity, and get things done with our simple and efficient task manager.
        </Typography>
        
        {!isAuthenticated() ? (
          <Box sx={{ mt: 4 }}>
            <Button
              component={RouterLink}
              to="/login"
              variant="contained"
              size="large"
              startIcon={<LoginIcon />}
              sx={{ mr: 2, mb: { xs: 2, sm: 0 } }}
            >
              Login
            </Button>
            <Button
              component={RouterLink}
              to="/signup"
              variant="outlined"
              size="large"
              startIcon={<AppRegistrationIcon />}
            >
              Sign Up
            </Button>
          </Box>
        ) : (
          <Button
            component={RouterLink}
            to="/dashboard"
            variant="contained"
            size="large"
            sx={{ mt: 2 }}
          >
            Go to Dashboard
          </Button>
        )}
      </Box>

      <Grid container spacing={4} sx={{ mt: 4 }}>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              📝 Create Tasks
            </Typography>
            <Typography>
              Easily create new tasks with titles, descriptions, and due dates.
              Organize your work and personal life efficiently.
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              ✅ Track Progress
            </Typography>
            <Typography>
              Update task status from pending to in-progress to completed.
              Visualize your progress with intuitive status indicators.
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              🔒 Secure Access
            </Typography>
            <Typography>
              Your data is protected with JWT authentication and secure API calls.
              Your tasks are private and accessible only to you.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Home;