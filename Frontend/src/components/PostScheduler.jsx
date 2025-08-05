import React, { useState } from 'react';
import axios from 'axios';
import { DateTimePicker } from '@mui/x-date-pickers';
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  CircularProgress,
  Alert
} from '@mui/material';

const PostScheduler = () => {
  const [formData, setFormData] = useState({
    platform: 'twitter',
    content: '',
    scheduledTime: new Date()
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({
    message: '',
    severity: 'success'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDateTimeChange = (newValue) => {
    setFormData(prev => ({
      ...prev,
      scheduledTime: newValue
    }));
  };

  const validateForm = () => {
    if (!formData.content.trim()) {
      setStatus({
        message: 'Content cannot be empty',
        severity: 'error'
      });
      return false;
    }

    if (formData.scheduledTime < new Date()) {
      setStatus({
        message: 'Scheduled time must be in the future',
        severity: 'error'
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setStatus({ message: '', severity: 'success' });

    try {
      await axios.post('/api/schedule', {
        platform: formData.platform,
        content: formData.content,
        scheduledTime: formData.scheduledTime.toISOString()
      });

      setStatus({
        message: 'Post scheduled successfully!',
        severity: 'success'
      });

      setFormData(prev => ({
        platform: prev.platform,
        content: '',
        scheduledTime: new Date()
      }));

    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      setStatus({
        message: `Error scheduling post: ${errorMessage}`,
        severity: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-2xl p-6 mt-10">
      <Typography variant="h5" className="text-gray-800 mb-4">
        Schedule New Post
      </Typography>

      {status.message && (
        <Alert severity={status.severity} className="mb-4">
          {status.message}
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <FormControl fullWidth>
          <InputLabel id="platform-label">Platform</InputLabel>
          <Select
            labelId="platform-label"
            id="platform"
            name="platform"
            value={formData.platform}
            label="Platform"
            onChange={handleChange}
          >
            <MenuItem value="twitter">Twitter</MenuItem>
            <MenuItem value="instagram">Instagram</MenuItem>
            <MenuItem value="facebook">Facebook</MenuItem>
          </Select>
        </FormControl>

        <TextField
          id="content"
          name="content"
          label="Post Content"
          multiline
          rows={4}
          value={formData.content}
          onChange={handleChange}
          required
          fullWidth
        />

        <DateTimePicker
          label="Scheduled Time"
          value={formData.scheduledTime}
          onChange={handleDateTimeChange}
          minDateTime={new Date()}
          renderInput={(params) => <TextField {...params} fullWidth />}
        />

        <div className="flex justify-end">
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isSubmitting}
            startIcon={isSubmitting ? <CircularProgress size={20} /> : null}
          >
            {isSubmitting ? 'Scheduling...' : 'Schedule Post'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PostScheduler;
