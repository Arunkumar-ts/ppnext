import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
  Divider,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Warning as WarningIcon,
  Delete as DeleteIcon,
  Cancel as CancelIcon
} from "@/style/icons";

interface CommonDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  title: string;
  entityName: string;
  entityDetails?: Record<string, any>;
  isDeleting?: boolean;
}

const CommonDeleteDialog: React.FC<CommonDeleteDialogProps> = ({
  open,
  onClose,
  onConfirm,
  title,
  entityName,
  entityDetails,
  isDeleting = false,
}) => {
  const handleConfirm = async () => {
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={!isDeleting ? onClose : undefined}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        },
      }}
    >
      <DialogTitle sx={{ pb: 2 }}>
        <Box display="flex" alignItems="center" gap={2}>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              bgcolor: 'error.light',
              color: 'error.contrastText',
            }}
          >
            <WarningIcon fontSize="medium" />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={600} color="text.primary">
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              This action cannot be undone
            </Typography>
          </Box>
        </Box>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ py: 3 }}>
        <Alert severity="warning" sx={{ mb: 3 }}>
          <Typography variant="body2">
            Are you sure you want to delete this {entityName.toLowerCase()}? This action is permanent and cannot be reversed.
          </Typography>
        </Alert>

        {entityDetails && (
          <Box
            sx={{
              bgcolor: 'grey.50',
              borderRadius: 2,
              p: 2,
              border: '1px solid',
              borderColor: 'grey.200',
            }}
          >
            <Typography variant="subtitle2" fontWeight={600} color="text.primary" mb={1}>
              {entityName} Details:
            </Typography>
            {Object.entries(entityDetails).map(([key, value]) => {
              // Safely render value - convert objects to strings
              const displayValue = typeof value === 'object' && value !== null 
                ? JSON.stringify(value) 
                : String(value || 'N/A');
              
              return (
                <Box
                  key={key}
                  display="flex"
                  justifyContent="space-between"
                  mb={0.5}
                >
                  <Typography variant="body2" color="text.secondary">
                    {key}:
                  </Typography>
                  <Typography
                    variant="body2"
                    fontWeight={500}
                    color="text.primary"
                    textAlign="right"
                  >
                    {displayValue}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        )}
      </DialogContent>

      <Divider />

      <DialogActions sx={{ p: 3, gap: 2 }}>
        <Button
          onClick={onClose}
          disabled={isDeleting}
          startIcon={<CancelIcon />}
          sx={{
            minWidth: 140,
            borderRadius: 3,
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '15px',
            padding: '12px 24px',
            border: '2px solid',
            borderColor: 'grey.300',
            bgcolor: 'background.paper',
            color: 'text.secondary',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              borderColor: 'grey.400',
              bgcolor: 'grey.50',
              color: 'text.primary',
              transform: 'translateY(-2px)',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
            },
            '&:active': {
              transform: 'translateY(0px)',
            },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          color="error"
          disabled={isDeleting}
          startIcon={isDeleting ? <CircularProgress size={18} color="inherit" /> : <DeleteIcon />}
          sx={{
            minWidth: 140,
            borderRadius: 3,
            textTransform: 'none',
            fontWeight: 700,
            fontSize: '15px',
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
            boxShadow: '0 6px 20px rgba(220, 38, 38, 0.4)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
              transition: 'left 0.5s',
            },
            '&:hover': {
              background: 'linear-gradient(135deg, #b91c1c 0%, #991b1b 100%)',
              transform: 'translateY(-3px)',
              boxShadow: '0 10px 30px rgba(220, 38, 38, 0.5)',
              '&::before': {
                left: '100%',
              },
            },
            '&:active': {
              transform: 'translateY(-1px)',
              boxShadow: '0 6px 16px rgba(220, 38, 38, 0.4)',
            },
            '&:disabled': {
              background: 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)',
              transform: 'none',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            },
          }}
        >
          {isDeleting ? 'Deleting...' : `Delete ${entityName}`}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CommonDeleteDialog;
