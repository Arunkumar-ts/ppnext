import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControlLabel,
  Switch,
  Box,
  Typography,
  Alert,
  CircularProgress,
  IconButton,
  InputAdornment,
  Stack,
  Autocomplete,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Phone,
  Lock,
  LocationOn,
  Close,
  Badge,
} from "@/style/icons";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
  UserRegistrationFormData,
  UserRole,
  Branch,
  UserRegistration,
} from "../../types";
import { userRegistrationService } from "../../services/userRegistrationService";
import Swal from "sweetalert2";

interface UserRegistrationFormProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  editUser?: UserRegistration | null;
  mode: "create" | "edit";
  roles: UserRole[];
  branches: Branch[];
}

const getValidationSchema = (mode: "create" | "edit") => {
  return Yup.object({
    username: Yup.string()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username must not exceed 20 characters")
      .matches(
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers, and underscores"
      )
      .required("Username is required"),
    fullName: Yup.string()
      .min(2, "Full name must be at least 2 characters")
      .max(50, "Full name must not exceed 50 characters")
      .required("Full name is required"),
    email: Yup.string()
      .email("Please enter a valid email address")
      .required("Email is required"),
    mobileNumber: Yup.string()
      .matches(
        /^[0-9]{10,15}$/,
        "Please enter a valid mobile number (10-15 digits)"
      )
      .required("Mobile number is required"),
    password:
      mode === "create"
        ? Yup.string()
            .min(8, "Password must be at least 8 characters")
            .matches(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
              "Password must contain at least one uppercase letter, one lowercase letter, and one number"
            )
            .required("Password is required")
        : Yup.string().test(
            "password-edit",
            "Password must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, and one number",
            function (value) {
              if (!value || value.length === 0) {
                return true;
              }
              if (value.length < 8) {
                return this.createError({
                  message: "Password must be at least 8 characters",
                });
              }
              if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
                return this.createError({
                  message:
                    "Password must contain at least one uppercase letter, one lowercase letter, and one number",
                });
              }
              return true;
            }
          ),
    confirmPassword:
      mode === "create"
        ? Yup.string()
            .oneOf([Yup.ref("password")], "Passwords must match")
            .required("Please confirm your password")
        : Yup.string().test(
            "passwords-match",
            "Passwords must match",
            function (value) {
              const password = this.parent.password;
              if (!password || password.length === 0) {
                return true;
              }
              if (!value) {
                return this.createError({
                  message: "Please confirm your password",
                });
              }
              return value === password;
            }
          ),
    roleId: Yup.string().required("Role is required"),
    branchId: Yup.string().required("Branch is required"),
    isActive: Yup.boolean(),
  });
};

const UserRegistrationForm: React.FC<UserRegistrationFormProps> = ({
  open,
  onClose,
  onSuccess,
  editUser,
  mode,
  roles,
  branches,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const initialValues: UserRegistrationFormData = {
    username: editUser?.username || "",
    fullName: editUser?.fullName || "",
    email: editUser?.email || "",
    mobileNumber: editUser?.mobileNumber || "",
    password: "",
    confirmPassword: "",
    roleId: editUser?.roleId || "",
    branchId: editUser?.branchId || "",
    isActive: editUser?.isActive ?? true,
  };

  const handleSubmit = async (values: UserRegistrationFormData) => {
    try {
      setLoading(true);
      if (mode === "create") {
        const response = await userRegistrationService.createUser(values);
        if (!response.success) {
          setError(response.message);
        } else {
          onSuccess();
          onClose();
        }
      } else if (editUser?.id) {
        const response = await userRegistrationService.updateUser(
          editUser.id,
          values
        );
        if (!response.success) {
          setError(response.message);
        } else {
          onSuccess();
          onClose();
        }
      }
    } catch (error: any) {
      console.error("Error saving user:", error);
      await Swal.fire({
        title: "Error",
        text: error.message,
        icon: "warning",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        },
      }}
    >
      <DialogTitle
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pb: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Person sx={{ fontSize: 30 }} />
          <Box>
            <Typography variant="h6" component="div" fontWeight="bold">
              {mode === "create" ? "Add New User" : "Edit User"}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              {mode === "create"
                ? "Create a new user"
                : `Modify user: ${editUser?.fullName}`}
            </Typography>
          </Box>
        </Box>
        <IconButton
          onClick={onClose}
          disabled={loading}
          sx={{ color: "white" }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <Formik
        initialValues={initialValues}
        validationSchema={getValidationSchema(mode)}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          setFieldValue,
          dirty,
        }) => (
          <Form>
            <DialogContent
              dividers
              sx={{
                maxHeight: "60vh",
                overflowY: "auto",
                scrollBehavior: "smooth",
              }}
            >
              {error && (
                <Alert
                  severity="error"
                  sx={{ mb: 2 }}
                  onClose={() => setError(null)}
                >
                  {error}
                </Alert>
              )}
              {loading || roles.length === 0 || branches.length === 0 ? (
                <Box
                  display="flex"
                  justifyContent="center"
                  alignItems="center"
                  minHeight="200px"
                  flexDirection="column"
                >
                  <CircularProgress size={24} color="primary" />
                  <Typography sx={{ m: 2 }}>Loading form data...</Typography>
                </Box>
              ) : (
                <Stack spacing={3}>
                  {/* Personal Information Section */}
                  <Box>
                    <Typography
                      variant="subtitle1"
                      color="primary"
                      sx={{ mb: 2, fontWeight: 600 }}
                    >
                      Personal Information
                    </Typography>

                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                        gap: 2,
                      }}
                    >
                      <TextField
                        fullWidth
                        name="username"
                        label="Username"
                        value={values.username}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.username && !!errors.username}
                        helperText={touched.username && errors.username}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Person color="action" />
                            </InputAdornment>
                          ),
                        }}
                        autoComplete="off"
                        disabled={mode === "edit"} // Username cannot be changed in edit mode
                      />

                      <TextField
                        fullWidth
                        name="fullName"
                        label="Full Name"
                        value={values.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.fullName && !!errors.fullName}
                        helperText={touched.fullName && errors.fullName}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Person color="action" />
                            </InputAdornment>
                          ),
                        }}
                        autoComplete="off"
                      />

                      <TextField
                        fullWidth
                        name="email"
                        label="Email Address"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.email && !!errors.email}
                        helperText={touched.email && errors.email}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Email color="action" />
                            </InputAdornment>
                          ),
                        }}
                        autoComplete="off"
                      />

                      <TextField
                        fullWidth
                        name="mobileNumber"
                        label="Mobile Number"
                        value={values.mobileNumber}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.mobileNumber && !!errors.mobileNumber}
                        helperText={touched.mobileNumber && errors.mobileNumber}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Phone color="action" />
                            </InputAdornment>
                          ),
                        }}
                        autoComplete="off"
                      />
                    </Box>
                  </Box>

                  {/* Password Section - Only show for create mode */}
                  {mode === "create" && (
                    <Box>
                      <Typography
                        variant="subtitle1"
                        color="primary"
                        sx={{ mb: 2, fontWeight: 600 }}
                      >
                        Password Configuration
                      </Typography>

                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                          gap: 2,
                        }}
                      >
                        <TextField
                          fullWidth
                          name="password"
                          label="Password"
                          type={showPassword ? "text" : "password"}
                          value={values.password}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.password && !!errors.password}
                          helperText={touched.password && errors.password}
                          autoComplete="off"
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Lock color="action" />
                              </InputAdornment>
                            ),
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  onClick={() => setShowPassword(!showPassword)}
                                  edge="end"
                                >
                                  {showPassword ? (
                                    <VisibilityOff />
                                  ) : (
                                    <Visibility />
                                  )}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />

                        <TextField
                          fullWidth
                          name="confirmPassword"
                          label="Confirm Password"
                          type={showConfirmPassword ? "text" : "password"}
                          value={values.confirmPassword}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          autoComplete="off"
                          error={
                            touched.confirmPassword && !!errors.confirmPassword
                          }
                          helperText={
                            touched.confirmPassword && errors.confirmPassword
                          }
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Lock color="action" />
                              </InputAdornment>
                            ),
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                  }
                                  edge="end"
                                >
                                  {showConfirmPassword ? (
                                    <VisibilityOff />
                                  ) : (
                                    <Visibility />
                                  )}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Box>
                    </Box>
                  )}

                  {/* Organization Section */}
                  <Box>
                    <Typography
                      variant="subtitle1"
                      color="primary"
                      sx={{ mb: 2, fontWeight: 600 }}
                    >
                      Organization Details
                    </Typography>

                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
                        gap: 2,
                      }}
                    >
                      <Autocomplete
                        fullWidth
                        disableClearable
                        options={roles}
                        getOptionLabel={(option) => option.name || ""}
                        value={
                          roles.find((r) => r.id === values.roleId) || undefined
                        }
                        onChange={(_, newValue) =>
                          setFieldValue("roleId", newValue ? newValue.id : "")
                        }
                        ListboxProps={{
                          style: {
                            overflowY: "auto",
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                          },
                          sx: {
                            "&::-webkit-scrollbar": {
                              display: "none",
                            },
                          },
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Role *"
                            error={touched.roleId && Boolean(errors.roleId)}
                            helperText={touched.roleId && errors.roleId}
                            InputProps={{
                              ...params.InputProps,
                              startAdornment: (
                                <InputAdornment position="start">
                                  <Badge color="action" fontSize="small" />
                                </InputAdornment>
                              ),
                            }}
                          />
                        )}
                      />
                      <Autocomplete
                        fullWidth
                        disableClearable
                        options={branches}
                        getOptionLabel={(option) => option.name || ""}
                        value={
                          branches.find((r) => r.id === values.branchId) || undefined
                        }
                        onChange={(_, newValue) =>
                          setFieldValue("branchId", newValue ? newValue.id : "")
                        }
                        ListboxProps={{
                          style: {
                            overflowY: "auto",
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                          },
                          sx: {
                            "&::-webkit-scrollbar": {
                              display: "none",
                            },
                          },
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Branch"
                            error={touched.branchId && Boolean(errors.branchId)}
                            helperText={touched.branchId && errors.branchId}
                            InputProps={{
                              ...params.InputProps,
                              startAdornment: (
                                <InputAdornment position="start">
                                  <LocationOn color="action" fontSize="small" />
                                </InputAdornment>
                              ),
                            }}
                          />
                        )}
                      />
                      {/* Status Field */}
                    </Box>
                  </Box>

                  {/* Status Section */}
                  <Box>
                    <Typography
                      variant="subtitle1"
                      color="primary"
                      sx={{ mb: 2, fontWeight: 600 }}
                    >
                      Status Configuration
                    </Typography>

                    <FormControlLabel
                      control={
                        <Switch
                          name="isActive"
                          checked={values.isActive}
                          onChange={handleChange}
                          color="primary"
                        />
                      }
                      label={
                        <Box display="flex" flexDirection="column">
                          <Typography variant="body2">
                            {values.isActive ? "Active" : "Inactive"}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {values.isActive
                              ? "User can log in and access the system"
                              : "User cannot log in to the system"}
                          </Typography>
                        </Box>
                      }
                    />
                  </Box>

                  {/* Information Alert */}
                  {mode === "edit" && (
                    <Alert severity="info">
                      Password fields are hidden in edit mode. Use the "Reset
                      Password" option from the user list to change the
                      password.
                    </Alert>
                  )}
                </Stack>
              )}
            </DialogContent>

            <DialogActions sx={{ p: 3, gap: 1 }}>
              <Button
                onClick={onClose}
                color="inherit"
                variant="outlined"
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                startIcon={loading && <CircularProgress size={16} />}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  minWidth: 100,
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
                  },
                  opacity: mode === "edit" && !dirty ? 0.7 : 1,
                }}
              >
                {loading
                  ? mode === "create"
                    ? "Creating..."
                    : "Updating..."
                  : mode === "create"
                  ? "Create User"
                  : "Update User"}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default UserRegistrationForm;
