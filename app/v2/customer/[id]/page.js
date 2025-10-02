"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import ResponsiveAppBar from "@/app/v2/components/ResponsiveAppBar";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Alert,
  CircularProgress,
  Chip,
  Grid,
  Divider,
  Avatar,
  Modal
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  CalendarMonth as CalendarIcon,
  Tag as TagIcon,
  Interests as InterestsIcon
} from "@mui/icons-material";
import CustomerForm from "@/app/v2/components/forms/CustomerForm";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  maxHeight: '90vh',
  overflow: 'auto'
};

export default function CustomerDetail() {
  const params = useParams();
  const router = useRouter();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editModalOpen, setEditModalOpen] = useState(false);

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

  useEffect(() => {
    fetchCustomer();
  }, [params.id]);

  async function fetchCustomer() {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_BASE}/api/customer/${params.id}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Customer not found');
        }
        throw new Error('Failed to fetch customer details');
      }
      
      const data = await response.json();
      setCustomer(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const handleEdit = () => {
    setEditModalOpen(true);
  };

  const handleEditSubmit = async (data) => {
    try {
      const response = await fetch(`${API_BASE}/api/customer/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update customer');
      }

      setSuccess('Customer updated successfully');
      setEditModalOpen(false);
      await fetchCustomer();
    } catch (err) {
      throw new Error(err.message);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${customer.name}? This action cannot be undone.`)) {
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/api/customer/${params.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete customer');
      }

      router.push('/v2/customer');
    } catch (err) {
      setError(err.message);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateAge = (dateOfBirth) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  if (loading) {
    return (
      <main>
        <ResponsiveAppBar />
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <CircularProgress />
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <ResponsiveAppBar />
        <Box sx={{ p: 3 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => router.back()}
            sx={{ mb: 2 }}
          >
            Back to Customers
          </Button>
          <Alert severity="error">{error}</Alert>
        </Box>
      </main>
    );
  }

  if (!customer) {
    return (
      <main>
        <ResponsiveAppBar />
        <Box sx={{ p: 3 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => router.back()}
            sx={{ mb: 2 }}
          >
            Back to Customers
          </Button>
          <Alert severity="info">Customer not found</Alert>
        </Box>
      </main>
    );
  }

  return (
    <main>
      <ResponsiveAppBar />
      <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => router.back()}
        >
          Back to Customers
        </Button>
        <Box>
          <Button
            startIcon={<EditIcon />}
            variant="outlined"
            onClick={handleEdit}
            sx={{ mr: 1 }}
          >
            Edit
          </Button>
          <Button
            startIcon={<DeleteIcon />}
            variant="outlined"
            color="error"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </Box>
      </Box>

      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      {/* Customer Details Card */}
      <Card elevation={3}>
        <CardContent sx={{ p: 4 }}>
          {/* Header with Avatar */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar sx={{ width: 80, height: 80, mr: 3, bgcolor: 'primary.main' }}>
              <PersonIcon sx={{ fontSize: 40 }} />
            </Avatar>
            <Box>
              <Typography variant="h4" component="h1" gutterBottom>
                {customer.name}
              </Typography>
              <Chip 
                icon={<TagIcon />} 
                label={`Member #${customer.memberNumber}`} 
                color="primary" 
                variant="outlined" 
              />
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Details Grid */}
          <Grid container spacing={3}>
            {/* Date of Birth */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CalendarIcon sx={{ mr: 2, color: 'primary.main' }} />
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Date of Birth
                  </Typography>
                  <Typography variant="body1">
                    {formatDate(customer.dateOfBirth)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Age: {calculateAge(customer.dateOfBirth)} years old
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Interests */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <InterestsIcon sx={{ mr: 2, color: 'primary.main' }} />
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Interests
                  </Typography>
                  <Chip 
                    label={customer.interests.charAt(0).toUpperCase() + customer.interests.slice(1)} 
                    color="secondary" 
                    size="small"
                  />
                </Box>
              </Box>
            </Grid>

            {/* Member Since */}
            <Grid item xs={12} md={6}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Member Since
                </Typography>
                <Typography variant="body1">
                  {formatDate(customer.createdAt || customer.dateOfBirth)}
                </Typography>
              </Box>
            </Grid>

            {/* Last Updated */}
            <Grid item xs={12} md={6}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Last Updated
                </Typography>
                <Typography variant="body1">
                  {formatDate(customer.updatedAt || customer.createdAt || customer.dateOfBirth)}
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Additional Information Section */}
          <Divider sx={{ my: 3 }} />
          <Typography variant="h6" gutterBottom>
            Customer Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">
                Customer ID
              </Typography>
              <Typography variant="body1" sx={{ fontFamily: 'monospace' }}>
                {customer._id}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">
                Member Number
              </Typography>
              <Typography variant="body1">
                {customer.memberNumber}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Edit Customer Modal */}
      <Modal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        aria-labelledby="edit-customer-modal"
      >
        <Box sx={style}>
          <CustomerForm
            onSubmit={handleEditSubmit}
            initialData={customer}
            onCancel={() => setEditModalOpen(false)}
          />
        </Box>
      </Modal>
      </Box>
    </main>
  );
}