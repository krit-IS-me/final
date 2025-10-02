"use client";
import { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Typography,
  Alert
} from '@mui/material';

export default function CustomerForm({ onSubmit, initialData = null, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    dateOfBirth: '',
    memberNumber: '',
    interests: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const interestOptions = [
    'movies', 'football', 'gym', 'gaming'
  ];

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        dateOfBirth: initialData.dateOfBirth ? 
          new Date(initialData.dateOfBirth).toISOString().split('T')[0] : '',
        memberNumber: initialData.memberNumber || '',
        interests: initialData.interests || ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!formData.name || !formData.dateOfBirth || !formData.memberNumber || !formData.interests) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    try {
      const submitData = {
        ...formData,
        memberNumber: parseInt(formData.memberNumber)
      };
      
      if (initialData) {
        submitData._id = initialData._id;
      }

      await onSubmit(submitData);
      
      // Reset form if creating new customer
      if (!initialData) {
        setFormData({
          name: '',
          dateOfBirth: '',
          memberNumber: '',
          interests: ''
        });
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 3, maxWidth: 600 }}>
      <Typography variant="h6" gutterBottom>
        {initialData ? 'Update Customer' : 'Add New Customer'}
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <TextField
        fullWidth
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        margin="normal"
        required
      />

      <TextField
        fullWidth
        label="Date of Birth"
        name="dateOfBirth"
        type="date"
        value={formData.dateOfBirth}
        onChange={handleChange}
        margin="normal"
        required
        InputLabelProps={{
          shrink: true,
        }}
      />

      <TextField
        fullWidth
        label="Member Number"
        name="memberNumber"
        type="number"
        value={formData.memberNumber}
        onChange={handleChange}
        margin="normal"
        required
      />

      <FormControl fullWidth margin="normal" required>
        <InputLabel>Interests</InputLabel>
        <Select
          name="interests"
          value={formData.interests}
          onChange={handleChange}
          label="Interests"
        >
          {interestOptions.map((interest) => (
            <MenuItem key={interest} value={interest}>
              {interest.charAt(0).toUpperCase() + interest.slice(1)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={loading}
        >
          {loading ? 'Saving...' : (initialData ? 'Update' : 'Add Customer')}
        </Button>
        
        {onCancel && (
          <Button
            type="button"
            variant="outlined"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </Button>
        )}
      </Box>
    </Box>
  );
}