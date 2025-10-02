"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CustomerForm from "@/app/v2/components/forms/CustomerForm";
import ResponsiveAppBar from "@/app/v2/components/ResponsiveAppBar";
import {
  DataGrid,
  GridToolbar,
  GridActionsCellItem
} from "@mui/x-data-grid";
import {
  Modal,
  Box,
  IconButton,
  Button,
  Typography,
  Alert,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
  InputAdornment
} from "@mui/material";
import {
  AddBox as AddBoxIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  Search as SearchIcon
} from "@mui/icons-material";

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

export default function CustomerManagement() {
  const router = useRouter();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Modal states
  const [open, setOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  
  // Delete confirmation dialog
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  
  // Search
  const [searchTerm, setSearchTerm] = useState('');

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

  const columns = [
    { 
      field: "memberNumber", 
      headerName: "Member #", 
      width: 120,
      type: 'number'
    },
    { 
      field: "name", 
      headerName: "Customer Name", 
      width: 200 
    },
    { 
      field: "dateOfBirth", 
      headerName: "Date of Birth", 
      width: 150,
      valueFormatter: (params) => {
        return new Date(params.value).toLocaleDateString();
      }
    },
    { 
      field: "interests", 
      headerName: "Interests", 
      width: 150 
    },
    {
      field: "createdAt",
      headerName: "Joined",
      width: 150,
      valueFormatter: (params) => {
        return new Date(params.value).toLocaleDateString();
      }
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 150,
      cellClassName: 'actions',
      getActions: (params) => {
        return [
          <GridActionsCellItem
            key="view"
            icon={<VisibilityIcon />}
            label="View"
            onClick={() => handleViewCustomer(params.row)}
          />,
          <GridActionsCellItem
            key="edit"
            icon={<EditIcon />}
            label="Edit"
            onClick={() => handleEditCustomer(params.row)}
          />,
          <GridActionsCellItem
            key="delete"
            icon={<DeleteIcon />}
            label="Delete"
            onClick={() => handleDeleteClick(params.row)}
          />,
        ];
      },
    },
  ];

  async function fetchCustomers() {
    setLoading(true);
    setError('');
    try {
      const url = searchTerm 
        ? `${API_BASE}/api/customer?s=${encodeURIComponent(searchTerm)}`
        : `${API_BASE}/api/customer`;
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch customers');
      }
      
      const data = await response.json();
      const customersWithId = data.map((customer) => ({
        ...customer,
        id: customer._id,
      }));
      setCustomers(customersWithId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCustomers();
  }, [searchTerm]);

  const handleOpen = () => {
    setEditingCustomer(null);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingCustomer(null);
  };

  const handleViewCustomer = (customer) => {
    router.push(`/v2/customer/${customer._id}`);
  };

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setOpen(true);
  };

  const handleDeleteClick = (customer) => {
    setCustomerToDelete(customer);
    setDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    if (!customerToDelete) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/customer/${customerToDelete._id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete customer');
      }
      
      setSuccess('Customer deleted successfully');
      await fetchCustomers();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setDeleteDialog(false);
      setCustomerToDelete(null);
    }
  };

  const handleCustomerFormSubmit = async (data) => {
    setLoading(true);
    setError('');
    
    try {
      const isEditing = !!editingCustomer;
      const url = isEditing 
        ? `${API_BASE}/api/customer/${editingCustomer._id}`
        : `${API_BASE}/api/customer`;
      
      const method = isEditing ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Failed to ${isEditing ? 'update' : 'create'} customer`);
      }

      setSuccess(`Customer ${isEditing ? 'updated' : 'created'} successfully`);
      handleClose();
      await fetchCustomers();
    } catch (err) {
      throw new Error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <main>
      <ResponsiveAppBar />
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1">
            Customer Management
          </Typography>
          <IconButton
            color="primary"
            onClick={handleOpen}
            size="large"
          >
            <AddBoxIcon fontSize="large" />
          </IconButton>
        </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      {/* Search */}
      <TextField
        fullWidth
        label="Search customers by name or interests"
        value={searchTerm}
        onChange={handleSearchChange}
        margin="normal"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 2 }}
      />

      {/* DataGrid */}
      <Box sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={customers}
          columns={columns}
          loading={loading}
          slots={{ toolbar: GridToolbar }}
          slotProps={{
            toolbar: {
              showQuickFilter: true,
            },
          }}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 25]}
          checkboxSelection
          disableRowSelectionOnClick
        />
      </Box>

      {/* Add/Edit Customer Modal */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="customer-modal-title"
      >
        <Box sx={style}>
          <CustomerForm
            onSubmit={handleCustomerFormSubmit}
            initialData={editingCustomer}
            onCancel={handleClose}
          />
        </Box>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete customer "{customerToDelete?.name}"? 
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      </Box>
    </main>
  );
}