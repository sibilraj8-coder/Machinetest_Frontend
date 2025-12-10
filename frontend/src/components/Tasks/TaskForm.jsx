import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  MenuItem,
  Grid,
} from '@mui/material';
import dayjs from 'dayjs';
import { LocalizationProvider, DateTimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

const schema = yup.object({
  title: yup.string().required('Title is required'),
  description: yup.string(),
  status: yup.string().default('pending'),
  priority: yup.string().default('medium'),
});

const TaskForm = ({ onSubmit, onCancel, initialData }) => {
  const [dueDate, setDueDate] = useState(initialData?.due_date ? dayjs(initialData.due_date) : null);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialData || {
      title: '',
      description: '',
      status: 'pending',
      priority: 'medium',
    },
  });

  const handleFormSubmit = (data) => {
    const formattedData = {
      ...data,
      due_date: dueDate ? dueDate.toISOString() : null,
    };
    onSubmit(formattedData);
  };

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        {initialData ? 'Edit Task' : 'Create New Task'}
      </Typography>
      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Title *"
              {...register('title')}
              error={!!errors.title}
              helperText={errors.title?.message}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              {...register('description')}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              select
              label="Status"
              {...register('status')}
              defaultValue="pending"
            >
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="in_progress">In Progress</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              select
              label="Priority"
              {...register('priority')}
              defaultValue="medium"
            >
              <MenuItem value="low">Low</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="high">High</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateTimePicker
                label="Due Date"
                value={dueDate}
                onChange={setDueDate}
                renderInput={(params) => <TextField fullWidth {...params} />}
              />
            </LocalizationProvider>
          </Grid>
        </Grid>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
          {onCancel && (
            <Button onClick={onCancel} variant="outlined">
              Cancel
            </Button>
          )}
          <Button type="submit" variant="contained">
            {initialData ? 'Update Task' : 'Create Task'}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default TaskForm;